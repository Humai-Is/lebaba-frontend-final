import React from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useLoginUserMutation, useLogoutUserMutation } from '../../redux/features/auth/authApi'
import { useDispatch } from 'react-redux'
import { logout } from '../../redux/features/auth/authSlice'

const navItems = [
    {path: '/dashboard', label: 'მართვის პანელი'},
    {path: '/dashboard/orders', label: 'შეკვეთა'},
    {path: '/dashboard/payments', label: 'გადახდები'},
    {path: '/dashboard/profile', label: 'პროფილი'},
    {path: '/dashboard/reviews', label: 'შეფასებები'},
]

const UserDashboard = () => {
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
        navigate('/')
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

export default UserDashboard