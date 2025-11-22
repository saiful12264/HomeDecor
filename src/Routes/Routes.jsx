import { createBrowserRouter } from "react-router";
import MainLayout from "../Layout/MainLayout";
import Home from "../Pages/Home";
import ErrorPage from "../Pages/ErrorPage";
import Products from "../Pages/Products";
import ProductDetails from "../Pages/ProductDetails";
import Wishlist from "../Pages/Wishlist";


export const router = createBrowserRouter([
  {
    path:'/',
    Component:MainLayout,
    errorElement:<ErrorPage></ErrorPage>,  
    hydrateFallbackElement:<p>Loading...</p>,
    children:[
    {
      index:true,
      loader:()=>fetch("data.json"),
      
      Component:Home,
     
    },
    {
        path:"/products",
        Component:Products,
      //  loader:fetch('data.json'),
    },
    {
        path:"/product/:id",
        Component:ProductDetails
    },
    {
        path:'/wishlist',
        Component:Wishlist
    },
   
]
  }
])