import React from 'react'
import { useSelector } from 'react-redux'
import { Navigate, useLocation } from 'react-router-dom'

const PrivateRoute = ({children, role}) => {
    const {user} = useSelector((state) => state.auth)
    const location = useLocation();
    if(!user) {
        alert('სისტემაში შესვლა აუცილებელია!')
        return <Navigate to="/login" state={{from: location}} replace/>
    }

    if(role && user.role !== role) {
        alert('ამ გვერდზე წვდომის უფლება არ გაქვთ!')
        return <Navigate to="/login" state={{from: location}} replace/>
    } 


  return children;
}

export default PrivateRoute