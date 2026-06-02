import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { clearCart } from '../../redux/features/cart/cartSlice';

import {loadStripe} from '@stripe/stripe-js';
import { getBaseUrl } from '../../utils/baseURL';

const OrderSummary = () => {
    const dispatch = useDispatch()
    const {user} = useSelector(state => state.auth)
    

    const products = useSelector((store) => store.cart.products);
    
    const {selectedItems,totalPrice,tax,taxRate,grandTotal} = useSelector((store) => store.cart);

    const handleClearCart = () => {
        dispatch(clearCart())
    }

    //payment integration
    const makePayment = async (e) => {
        const stripe = await loadStripe(import.meta.env.VITE_STRIPE_PK);
        const body = {
            products: products,
            userId: user?._id
        }

        const headers = {
              "Content-Type": "application/json"
        }

        const response = await fetch(`${getBaseUrl()}/api/orders/create-checkout-session`, {
            method: "POST",
            headers: headers,
            body: JSON.stringify(body)
        })

        
        const session = await response.json();
        window.location.href = session.url;
    }

  return (
    <div 
    style={{ backgroundColor: '#edb8b8' }}
    className='mt-5 rounded text-base'>
        <div className='px-6 py-4 space-y-5'>
            <h2 className='text-xl text-dark'>შეკვეთის შეჯამება</h2>
            <p className='text-text-dark mt-2'>არჩეული ნივთები:{selectedItems}</p>
            <p>ჯამური ფასი:ლ{totalPrice.toFixed(2)}</p>
            <p>გადასახადი ({taxRate * 100}%):ლ{tax.toFixed(2)}</p>
            <h3 className='font-bold'>საბოლოო ჯამი:ლ{grandTotal.toFixed(2)}</h3>
            <div className='px-4 mb-6'>
                <button 
                onClick={(e) => {
                    e.stopPropagation();
                    handleClearCart();
                }}
                    className='bg-red-500 px-3 py-1.5 text-white mt-2 rounded-md flex
                    justify-between items-center mb-4'>
                    <span className='mr-2'>კალათის გასუფთავება</span> 
                    <i className="ri-delete-bin-7-line"></i>
                </button>

                <button 
                onClick={(e) => {
                    e.stopPropagation();
                    makePayment();
                }}
                className='bg-green-600 px-3 py-1.5 text-white mt-2 rounded-md flex
                justify-between items-center'>
                <span className='mr-2'>გაფორმებაზე გადასვლა</span>
                <i className="ri-bank-card-line"></i></button>
            </div>
        </div>
    </div>
  )
}

export default OrderSummary