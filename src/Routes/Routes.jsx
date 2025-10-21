import { createBrowserRouter } from "react-router";
import Mainlayout from "../MainLayout/Mainlayout";
import Home from "../Pages/Home";

 const router = createBrowserRouter([
  {
    path: "/",
    Component:Mainlayout,
    children:[{
      index: true,
      Component:Home,
      loader: () => fetch("/toys.json")
    }]
  },
]);

export default router