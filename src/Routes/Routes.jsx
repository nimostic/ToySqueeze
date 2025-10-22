import { createBrowserRouter } from "react-router";
import Mainlayout from "../MainLayout/Mainlayout";
import Home from "../Pages/Home";
import Toydetails from "../Pages/Toydetails";

 const router = createBrowserRouter([
  {
    path: "/",
    Component:Mainlayout,
    children:[{
      index: true,
      Component:Home,
      loader:() =>fetch("/pupularToys.json")
    },
    {
      path:"/toy-details/:id",
      Component:Toydetails,
      loader:() =>fetch("/toys.json"),
    }
  ]
  },
]);

export default router