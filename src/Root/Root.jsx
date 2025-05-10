import React from 'react';
import Navbar from '../Componenents/Header/Navbar';
import { Outlet } from 'react-router';
import Footer from '../Componenents/Footer/Footer';

const Root = () => {
    return (
        <div>
            <Navbar></Navbar>
            <Outlet></Outlet>
            <Footer></Footer>
        </div>
    );
};

export default Root;