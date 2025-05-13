import React from 'react';
import Banner from '../Hero/Banner';
import Catagories from '../Apps/Catagories';
import Advantege from '../Advantage/Advantege';
import { Helmet } from 'react-helmet-async';

const Home = () => {
    return (
        <div>
            <Helmet>
                <title>App-planet || Home</title>
            </Helmet>
            <Banner></Banner>
            <Catagories></Catagories>
            <Advantege></Advantege>
        </div>
    );
};

export default Home;