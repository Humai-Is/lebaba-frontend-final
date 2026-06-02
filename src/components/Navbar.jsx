import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import CartModal from '../pages/shop/CartModal';

import avatarImg from "../assets/avatar.png"
import { useLogoutUserMutation } from '../redux/features/auth/authApi';
import { logout } from '../redux/features/auth/authSlice';

const Navbar = () => {

    const products = useSelector((state) => state.cart.products);
    const [isCartOpen, setisCartOpen] = useState(false);
    const handleCartToggle = () => {
        setisCartOpen(!isCartOpen)
    }

    //show user if logged in
    const dispatch = useDispatch();
    const {user} = useSelector((state) => state.auth);
    const [logoutUser] = useLogoutUserMutation();
    const navigate = useNavigate()
    
    // dropdown menus
    const [isDropDownOpen, setIsDropDownOpen] = useState(false);
    const handDropDownToggle = () => {
        setIsDropDownOpen(!isDropDownOpen)
    }


    // admin dropdown menus
    const adminDropDownMenus = [
        {label: "მართვის პანელი", path: "/dashboard/admin"},
        {label: "ნივთების მართვა", path: "/dashboard/manage-products"},
        {label: "ყველა შეკვეთა", path: "/dashboard/manage-orders"},
        {label: "პროდუქტის დამატება", path: "/dashboard/add-product"},
    ]

    // user dropdown menus
     const userDropDownMenus = [
        {label: "მართვის პანელი", path: "/dashboard"},
        {label: "პროფილი", path: "/dashboard/profile"},
        {label: "გადახდები", path: "/dashboard/payments"},
        {label: "შეკვეთები", path: "/dashboard/orders"},
    ]

    const dropdownMenus = user?.role === 'admin' ? [...adminDropDownMenus] : [...
    userDropDownMenus]

    const handleLogout = async () => {
        try {
            await logoutUser().unwrap();
            dispatch(logout())
            navigate('/')
        } catch (error) {
            console.error("გასვლა ვერ მოხერხდა", error)
        }
    }

  return (
    <header className='fixed-nav-bar w-nav'>
        <nav className='max-w-screen-3xl mx-auto px-4 flex justify-between items-center'>
            <ul className='nav__links'>
                <li className='link'><Link to="/">მთავარი</Link></li>
                <li className='link'><Link to="/shop">მაღაზია</Link></li>
                <li className='link'><Link to="/">გვერდები</Link></li>
                <li className='link'><Link to="/contact">კონტაქტი</Link></li>
            </ul>

            {/*logo*/}
            <div className='nav__logo'>
                <Link to="/">Lebaba <span>.</span></Link>
            </div>

            {/*nav icons*/}
            <div className='nav__icons relative'>
                <span>
                    <Link to="/search">
                    <i className="ri-search-line"></i>
                    </Link>
                </span>
                <span>
                    <button onClick={handleCartToggle}  className='relative group'>
                        <i className="ri-shopping-bag-line text-2xl group-hover:text-red-500"></i>
                        <sup className='absolute -top-2 -right-2 text-xs px-1.5 text-white rounded-full bg-red-500'>
                        {products.length}
                        </sup>
                    </button>
                </span>
                <span>
                    {
                       user && user ? (<>
                       <img 
                       onClick={handDropDownToggle}
                       src={user?.profileImage || avatarImg} alt=""  className='size-6
                       rounded-full cursor-pointer'/>

                       {
                        isDropDownOpen && (
                            <div className='absolute right-0 mt-3 p-4 w-48 bg-white border
                            border-gray-200 rounded-lg shadow-lg z-50'>
                                <ul className='font-medium space-y-4 p-2'>
                                    {dropdownMenus.map((menu, index) => (
                                        <li key={index}>
                                            <Link 
                                            onClick={() => setIsDropDownOpen(false)}
                                            className='dropdown-items' to={menu.path}>{menu.label}</Link>
                                        </li>
                                    ))}
                                    <li><Link onClick={handleLogout} 
                                    className='dropdown-items'>გამოსვლა</Link></li>
                                </ul>
                            </div>
                        )
                       }

                       </>) : (<Link to="login">
                        <i className="ri-user-line"></i>
                    </Link>)
                    }
                    
                </span>
            </div>
        </nav>
    
    {
        isCartOpen && <CartModal products={products} isOpen={isCartOpen} onClose=
        {handleCartToggle}/>
    }
    </header>
  )
}

export default Navbar