import { createContext, useCallback, useMemo, useState } from "react";
import useForm from "../hooks/useForm";
import axios from "axios";

const ProductsContext = createContext();

const ProductsProvider = ({ children }) => {
  const [productsList, setProductsList] = useState([]);
  const [shoppingList, setShoppingList] = useState([]);
  const [shoppingStatus, setShoppingStatus] = useState({
    loading: 0,
    deleting: 0
  });
  const { data, handleChange, resetData } = useForm({
    name: "",
    category: "All",
    isFood: false
  });

  const filteredProducts = useMemo(() => {
    return productsList.filter((el) => {
      const matchesName = el.name
        .toLowerCase()
        .trim()
        .startsWith(data.name.toLowerCase());

      const matchesCategory =
        data.category === "All" || el.category.toLowerCase().trim() === data.category;

      const matchesFood = !data.isFood || el.isFood;

      return matchesName && matchesCategory && matchesFood;
    });
  }, [productsList, data]);

  const categories = useMemo(() => [
    ...new Set(productsList.map((el) => el.category.toLowerCase().trim()))
  ], [productsList]);

  const loadShoppingList = useCallback(async (url) => {
    setShoppingStatus((prev) => ({
      ...prev,
      loading: prev.loading + 1
    }));

    try {
      const shopping = await axios.get(url);
      setShoppingList(shopping.data);
    } catch (error) {
      console.error(error);
    } finally {
      setShoppingStatus((prev) => ({
        ...prev,
        loading: prev.loading - 1
      }));
    }
  }, []);

  return (
    <ProductsContext.Provider
      value={{
        data,
        handleChange,
        resetData,
        setProductsList,
        shoppingList,
        setShoppingList,
        loadShoppingList,
        shoppingStatus,
        setShoppingStatus,
        filteredProducts,
        categories
      }}
    >
      {children}
    </ProductsContext.Provider>
  );
};

export { ProductsContext, ProductsProvider };
