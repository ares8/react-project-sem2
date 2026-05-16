import { useState } from "react";

function useForm(initialData) {
  const [data, setData] = useState(initialData);

  const handleChange = (e) => {
    const { name, type, value, checked } = e.target;

    setData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value
    }));
  };

  const resetData = () => {
    setData(initialData);
  };

  return {
    data,
    handleChange,
    resetData
  };
}

export default useForm;
