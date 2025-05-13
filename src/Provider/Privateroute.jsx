import React, { use} from 'react';
import { AuthContext } from './Authprovider';
import { Navigate, useLocation } from 'react-router-dom'; // Also make sure you're importing from 'react-router-dom'
import Loading from './Loading';

const Privateroute = ({ children }) => {
    const { user,loading } = use(AuthContext);
const location = useLocation();

    if(loading){
        return <Loading></Loading>
    }
    if (user && user?.email) {
        return children;
    }

    return <Navigate state={location.pathname} to="/login"></Navigate>;
};

export default Privateroute;
