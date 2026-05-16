import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./index.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import DashboardContent from "./components/DashboardContent/DashboardContent.jsx";
import Login from "./components/Login/Login.jsx";
import Register from "./components/Register/Register.jsx";
import NotFound from "./components/NotFound/NotFound.jsx";
import { requireAuth, redirectToDashboard, redirectIfAuthenticated } from "./loaders/auth";

const router = createBrowserRouter([
  {
    path: "/",
    loader: redirectToDashboard
  },
  {
    path: "/dashboard",
    element: <App />,
    loader: requireAuth,
    children: [
      {
        path: "",
        element: <DashboardContent />
      }
    ]
  },
  {
    path: "/signIn",
    loader: redirectIfAuthenticated,
    element: <Login />
  },
  {
    path: "/register",
    loader: redirectIfAuthenticated,
    element: <Register />
  },
  {
    path: "*",
    element: <NotFound />
  }
]);

ReactDOM.createRoot(document.getElementById("root")).render(
  <>
    <RouterProvider router={router} />
  </>
);
