import "./App.css";
import Paragraph from "./components/Paragraph/Paragraph";
import { Outlet } from "react-router-dom";
import AppWrapper from "./components/AppWrapper/AppWrapper";
import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import Content from "./components/Content/Content";
import { ProductsProvider } from "./context/productsContext";

function App() {
  return (
    <AppWrapper>
      <ProductsProvider>
        <Header />
        <Content>
          <Outlet />
        </Content>
      </ProductsProvider>
      <Footer>
        <Paragraph paragraphText="Graded assignment – semester 2" />
      </Footer>
    </AppWrapper>
  );
}

export default App;
