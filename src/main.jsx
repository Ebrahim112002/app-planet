import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

import {
  RouterProvider,
} from "react-router";

import React from "react";
import { router } from './Routes/Routes.jsx';
import Authprovider from './Provider/Authprovider.jsx';
import { HelmetProvider } from 'react-helmet-async';



createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HelmetProvider>
       <Authprovider>
      <RouterProvider router={router} />
    </Authprovider>
    </HelmetProvider>
   
    
  </StrictMode>,
)
