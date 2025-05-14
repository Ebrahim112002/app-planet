import {
  createBrowserRouter,
} from "react-router-dom"; // Use 'react-router-dom' not 'react-router'

import React from "react";
import Root from "../Root/Root";
import Home from "../Home/Home";
import Appdetails from "../Appdetails/Appdetails";
import Myprofile from "../Profile/Myprofile";
import AboutUs from "../About/AboutUs";
import Register from "../Users/Register";
import Login from "../Users/Login";
import Privateroute from "../Provider/Privateroute";
import Error from "../Error/Error";
import Loading from "../Provider/Loading";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
    errorElement:<Error></Error>,
    children: [
      {
        index: true,
        loader: () => fetch("/public/allData.json"),
        hydrateFallbackElement:<Loading></Loading>,
        element: <Home />
      },
      {
        path: "about",
        element: <AboutUs />
      },
      {
        path: "appdetails/:id",
        loader: () => fetch("/public/allData.json"),
        hydrateFallbackElement:<Loading></Loading>,
        element: (
          <Privateroute>
            <Appdetails />
          </Privateroute>
        )
      },
      {
        path: "profile",
        element: <Myprofile />
      },
      {
        path: "register",
        element: <Register />
      },
      {
        path: "login",
        element: <Login></Login>
      }
    ]
  }
]);
