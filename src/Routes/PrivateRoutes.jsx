import React, { use } from 'react';
import { AuthContext } from '../Contexts/AuthContext';
import { Navigate } from 'react-router';

const PrivateRoutes = ({children}) => {
    const {user, userLoding} = use(AuthContext);
    if(userLoding){
        return <h1>Loading.............</h1>
    }
    if(!user){
         return <Navigate to="/login"></Navigate>
    }
    return children;
};

export default PrivateRoutes;