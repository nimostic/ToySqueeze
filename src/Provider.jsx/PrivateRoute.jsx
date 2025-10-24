import React, { use } from 'react';
import { ToyContext } from './AuthProvider';
import Floading from '../Components/Floading';
import { Navigate, useLocation } from 'react-router';

const PrivateRoute = ({children}) => {
    const {user,loading} = use(ToyContext)
    const location = useLocation()
    console.log(location);
    if(loading) {
        return <Floading></Floading>
    }
    if(user && user.email){
        return children
    }
    return <Navigate state={location.pathname} to="/auth/login"></Navigate>
};

export default PrivateRoute;