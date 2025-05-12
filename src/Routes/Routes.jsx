import {
    createBrowserRouter,
    
  } from "react-router";
  
  import React from "react";
import Root from "../Root/Root";
import Home from "../Home/Home";
import Appdetails from "../Appdetails/Appdetails";
import Myprofile from "../Profile/Myprofile";
import AboutUs from "../About/AboutUs";
import Register from "../Users/Register";
import Login from "../Users/Login";

 export const router = createBrowserRouter([
    {
      path: "/",
      Component:Root,
      children:[
        {
          index:true,
          path:"/",
          loader:()=>fetch("/public/allData.json"),
          Component:Home
        },
        {
          path:"about",
          Component:AboutUs
        },
        {
          path:"appdetails/:id",
          loader:()=>fetch("/public/allData.json"),
          Component:Appdetails
        },
        {
          path:"profile",
          Component:Myprofile
        },
        {
          path:"register",
          Component: Register
        },
        {
          path:"login",
          Component:Login
        }

      ]
    },
  ]);