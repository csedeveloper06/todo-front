import { createBrowserRouter, RouterProvider } from "react-router-dom";
import App from "../App";
import Register from "../Pages/Register";
import Login from "../Pages/Login";

const routes = createBrowserRouter([
  {
    path: "/",
    element: <App></App>,
  },
  {
    path: "/register",
    element: <Register></Register>,
  },
  {
    path: "/login",
    element: <Login></Login>,
  },
]);

export default routes;
