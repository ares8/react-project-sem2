import "../commonStyles.css";
import { ProductsContext } from "../../../context/productsContext";
import { useContext, useEffect } from "react";
import axios from "axios";
import { LinearProgress } from "@mui/material";
import { API } from "../../../constants/api";

const ShopingList = () => {
  const { shoppingList, setShoppingList, shoppingStatus, setShoppingStatus, loadShoppingList } = useContext(ProductsContext);

  useEffect(() => {
    loadShoppingList(API.shoppingList)
  }, [loadShoppingList]);

  const deleteProduct = async (url) => {
    setShoppingStatus((prev) => ({
      ...prev,
      deleting: prev.deleting + 1
    }));

    try {
      const response = await axios.delete(url);
      const deletedProduct = response.data;
      setShoppingList((prev) => prev.filter((product) => product.id !== deletedProduct.id));
    } catch (error) {
      console.error(error);
    } finally {
      setShoppingStatus((prev) => ({
        ...prev,
        deleting: prev.deleting - 1
      }));
    }

  };

  return (
    <div className="App">
      <header className="AppHeader">
        <p>Shoping List</p>
        <ul>
          {shoppingList.map((product) => (
            <li key={product.id} onClick={() => deleteProduct(`${API.shoppingList}/${product.id}`)}>
              {product.name}
            </li>
          ))}
        </ul>
        {shoppingStatus.loading > 0 &&
          <p className="info">
            <LinearProgress />
            Loading shopping list
          </p>
        }

        {shoppingStatus.deleting > 0 &&
          <p className="info">
            <LinearProgress />
            Deleting product
          </p>
        }
      </header>
    </div>
  );
};
export default ShopingList;
