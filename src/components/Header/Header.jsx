import { useNavigate } from "react-router-dom";
import Paragraph from "../Paragraph/Paragraph";
import "./Header.css";
import axios from "axios";
import { API } from "../../constants/api";

const Header = () => {
  const navigate = useNavigate();

  const userName = JSON.parse(localStorage.getItem("user"))?.username;

  const logOut = async () => {
    try {
      await axios.delete(API.shoppingList);
      localStorage.removeItem("user");
      navigate("/signIn");
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="header">
      <Paragraph paragraphText={`Signed in as: ${userName}`} />
      <button onClick={logOut}>Sign out</button>
    </div>
  );
};

export default Header;
