import { createBrowserRouter } from "react-router";
import Mainlayout from "../MainLayout/Mainlayout";
import Home from "../Pages/Home";
import Toydetails from "../Pages/Toydetails";
import AuthLayout from "../MainLayout/AuthLayout";
import Login from "../Pages/Login";
import Register from "../Pages/Register";
import ErrorPage from "../Pages/ErrorPage";
import MyProfile from "../Pages/MyProfile";
import ProductCategory from "../Components/ProductCategory";
import PrivateRoute from "../Provider.jsx/PrivateRoute";
import ToyDetails from "../Pages/Toydetails";
import AllProducts from "../Pages/AllProducts";
import About from "../Pages/About";

const router = createBrowserRouter([
  {
    path: "/",
    Component: Mainlayout,
    children: [
      {
        index: true,
        Component: Home,
        loader: () => fetch("/pupularToys.json"),
      },

      {
        path: "/category/:id",
        Component: ProductCategory,
      },
      {
        path: "/about-us",
        Component: About,
      },
      {
        path: "/toy-details/:id",
        element: (
          <PrivateRoute>
            <ToyDetails></ToyDetails>
          </PrivateRoute>
        ),
        loader: () => fetch("/toys.json"),
      },
    ],
  },
  {
    path: "/auth",
    Component: AuthLayout,
    children: [
      {
        path: "/auth/login",
        Component: Login,
      },
      {
        path: "/auth/register",
        Component: Register,
      },
      {
        path: "/auth/profile",
        Component: MyProfile,
      },
    ],
  },

  {
    path: "/all-products/",
    Component: AllProducts,
    loader: () => fetch("/toys.json"),
  },
  {
    path: "*",
    Component: ErrorPage,
  },
]);

export default router;
