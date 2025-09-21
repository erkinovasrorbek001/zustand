import { createBrowserRouter } from "react-router-dom";
import Layout from "../components/Layout";
import Cards from "../pages/Card";
import Favourite from "../pages/Favourite";
import Home from "../pages/Home";

export const Routers = createBrowserRouter([
  {
    path: "/",               
    element: <Layout />,       
    children: [
      {
        index: true,          
        element: <Home />,
      },
      {
        path: "card",         
        element: <Cards />,
      },
      {
        path: "favorite",    
        element: <Favourite />,
      },
    ],
  },
]);
