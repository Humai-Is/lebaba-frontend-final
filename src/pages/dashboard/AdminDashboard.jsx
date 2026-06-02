import React from 'react'
import { useLogoutUserMutation } from '../../redux/features/auth/authApi';
import { useDispatch } from 'react-redux';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { logout } from '../../redux/features/auth/authSlice';

const navItems = [
    {path: '/dashboard/admin', label: 'მართვის პანელი'},
    {path: '/dashboard/add-product', label: 'პროდუქტის დამატება'},
    {path: '/dashboard/manage-products', label: 'პროდუქტების მართვა'},
    {path: '/dashboard/users', label: 'მომხმარებლები'},
    {path: '/dashboard/manage-orders', label: 'შეკვეთების მართვა'},
]
const AdminDashboard = () => {
    const [logoutUser] = useLogoutUserMutation();
        const dispatch = useDispatch();
        const navigate = useNavigate()
    
        const handleLogout = async () => {
            try {
                await logoutUser().unwrap();
                dispatch(logout())
                alert('წარმატებით გამოხვედით სისტემიდან');
            } catch (error) {
               console.error("Failed to log out", error)
            }
           
        }
  return (
    <div className='space-y-5 bg:white p-8 md:h-screen flex flex-col justify-between'>
        <div>
            <div className='nav__logo'>
                <Link to="/">Lebaba<span>.</span></Link>
                <p className='text-xs italic'>მომხმარებლის პანელი</p>
            </div>
            <hr className='mt-5'/>
            <ul className='space-y-5 pt-5'>
                {
                    navItems.map((item) => (
                        <li key={item.path}>
                            <NavLink
                            className={
                                ({isActive}) => isActive ? "text-blue-600 font-bold" : 'text-black'}
                                end 
                            to={item.path}
                            >
                                {item.label}
                            </NavLink>
                        </li>
                    ))
                }
            </ul>
        </div>

        <div className='mb-3'>
            <hr className='mb-3'/>
            <button 
            onClick={handleLogout}
            className='text-white bg-red-600 font-medium px-5 py-1 rounded-sm'>გასვლა</button>
        </div>
    </div>
  )
}

export default AdminDashboard