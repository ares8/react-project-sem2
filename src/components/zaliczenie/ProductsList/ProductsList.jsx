import "../commonStyles.css";
import { useContext } from "react";
import axios from "axios";
import { ProductsContext } from "../../../context/productsContext";
import { LinearProgress } from "@mui/material";
import { useState } from "react";
import { API } from "../../../constants/api";

const ProductsList = () => {
  const { setProductsList, filteredProducts, loadShoppingList } = useContext(ProductsContext);
  const [status, setStatus] = useState({
    loading: false,
    sendingCount: 0
  });

  const loadProductsList = async (url) => {
    setStatus((prev) => ({ ...prev, loading: true }));
    try {
      const products = await axios.get(url);
      setProductsList(products.data);
    } catch (error) {
      console.error(error);
    } finally {
      setStatus((prev) => ({ ...prev, loading: false }));
    }
  };

  const addProduct = async (url, product) => {
    setStatus((prev) => ({
      ...prev,
      sendingCount: prev.sendingCount + 1
    }));

    try {
      await axios.post(url, product);
      loadShoppingList(url);
    } catch (error) {
      console.error(error);
    } finally {
      setStatus((prev) => ({
        ...prev,
        sendingCount: prev.sendingCount - 1,
      }));
    }
  };

  return (
    <div className="App">
      <header className="AppHeader">
        <p>Products list</p>
        <p>
          <button onClick={() => loadProductsList(API.productsList)}>
            Load
          </button>
        </p>

        {status.loading ? (
          <p className="info">
            <LinearProgress />
            Loading products
          </p>
        ) : (
          <ul>
            {filteredProducts.map((product) => (
              <li key={product.id} onClick={() => addProduct(API.shoppingList, product)}>
                {product.name}
              </li>
            ))}
          </ul>
        )}

        {status.sendingCount > 0 && (
          <p className="info">
            <LinearProgress />
            Adding product
          </p>
        )}
      </header>
    </div>
  );
};

export default ProductsList;
