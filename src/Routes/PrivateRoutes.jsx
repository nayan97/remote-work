import React, { use } from 'react';
import { AuthContext } from '../Contexts/AuthContext';
import { Navigate } from 'react-router';
import Spiner from '../components/Spiner/Spiner';

const PrivateRoutes = ({children}) => {
    const {user, userLoding} = use(AuthContext);
    if(userLoding){
        return <Spiner></Spiner>
    }
    if(!user){
         return <Navigate to="/login"></Navigate>
    }
    return children;
};

export default PrivateRoutes;