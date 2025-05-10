import React from 'react';
import Productivity from './Productivity/Productivity';
import Education from './Education/Education';
import Gaming from './Gaming/Gaming';
import HealthJson from './Health/HealthJson';

const Catagories = () => {
    return (
        <div className='my-10 w-[90%] mx-auto'>
            <h1 className='text-center text-4xl font-bold'>Explore Our Apps</h1>
            <Productivity></Productivity>
            <Education></Education>
            <Gaming></Gaming>
            <HealthJson></HealthJson>
        </div>
    );
};

export default Catagories;