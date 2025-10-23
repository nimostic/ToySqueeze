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
        path: "/toy-details/:id",
        Component: Toydetails,
        loader: () => fetch("/toys.json"),
      },
      {
        path: "/category/:id",
        Component:ProductCategory
      }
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
    path: "*",
    Component: ErrorPage,
  },
]);

export default router;
