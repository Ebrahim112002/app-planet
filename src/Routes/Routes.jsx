import {
    createBrowserRouter,
    
  } from "react-router";
  
  import React from "react";
import Root from "../Root/Root";
import Home from "../Home/Home";
import Appdetails from "../Appdetails/Appdetails";
import Myprofile from "../Profile/Myprofile";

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
          path:"appdetails/:id",
          loader:()=>fetch("/public/allData.json"),
          Component:Appdetails
        },
        {
          path:"profile",
          Component:Myprofile
        }

      ]
    },
  ]);