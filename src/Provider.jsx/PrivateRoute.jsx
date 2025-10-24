import React, { useContext } from 'react';
import { ToyContext } from './AuthProvider';
import Floading from '../Components/Floading';
import { Navigate, useLocation } from 'react-router';

const PrivateRoute = ({children}) => {
    const {user,authLoading} = useContext(ToyContext)
    const location = useLocation()
    // console.log(authLoading);
    if(authLoading) {
        return <Floading/>
    }
    if(user && user.email){
        return children
    }
    return <Navigate state={location.pathname} to="/auth/login"></Navigate>
};

export default PrivateRoute;