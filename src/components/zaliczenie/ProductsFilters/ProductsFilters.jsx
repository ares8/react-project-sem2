import "../commonStyles.css";
import { ProductsContext } from "../../../context/productsContext";
import { useContext } from "react";

const ProductsFilters = () => {
  const { data, handleChange, resetData, categories } = useContext(ProductsContext);

  return <div className="Wrapper">
    <p><strong>Products Filters:&nbsp;</strong></p>
    <form>
      <label>
        by name{" "}
        <input
          name="name"
          type="text"
          placeholder="name"
          value={data.name}
          onChange={handleChange}
        />
      </label>{" "}
      <label>
        by category{" "}
        <select
          name="category"
          value={data.category}
          onChange={handleChange}
        >
          <option key="All" value="All">
            All
          </option>
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </label>{"  "}
      <label>
        food only
        <input
          name="isFood"
          checked={data.isFood}
          type="checkbox"
          onChange={handleChange}
        />
      </label>{"  "}
      <button type="button" onClick={resetData}>
        Reset
      </button>
    </form>
  </div>;
};

export default ProductsFilters;
