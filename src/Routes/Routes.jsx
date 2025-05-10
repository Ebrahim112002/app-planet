import {
    createBrowserRouter,
    
  } from "react-router";
  
  import React from "react";
import Root from "../Root/Root";
import Home from "../Home/Home";

 export const router = createBrowserRouter([
    {
      path: "/",
      Component:Root,
      children:[
        {
          index:true,
          path:"/",
          loader:()=>fetch("/public/productivity.json"),
          Component:Home
        },

      ]
    },
  ]);