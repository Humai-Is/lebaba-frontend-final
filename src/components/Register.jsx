import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';
import { useRegisterUserMutation } from '../redux/features/auth/authApi';

const Register = () => {
    const [message,setMessage] = useState('');
    const [username,setUsername] = useState('');
        const [email,setEmail] = useState('');
        const[password,setPassword] = useState('');

        const [registerUser, {isLoading}] = useRegisterUserMutation();
        const navigate = useNavigate()

        const handleRegister = async (e) => {
            e.preventDefault();
            const data = {
                username,
                email,
                password
            }
            try {
                await registerUser(data).unwrap();
                alert("რეგისტრაცია წარმატებით დასრულდა!")
                navigate('/login')
            } catch (error) {
              setMessage("რეგისტრაცია ვერ მოხერხდა") 
            }
        }
  return (
      <section className='h-screen flex items-center justify-center'>
        <div className='max-w-sm border shadow bg-white mx-auto p-8'>
            <h2 className='text-2xl font-semibold pt-5'>გთხოვთ გაიაროთ რეგისტრაცია</h2>
            <form  onSubmit={handleRegister}   className='space-y-5 max-w-sm mx-auto pt-8'>
                <input type="text" name="მომხმარებლის სახელი" id="მომხმარებლის სახელი" 
                onChange={(e)=> setUsername(e.target.value)}
                placeholder='მომხმარებლის სახელი' required
                className='w-full bg-gray-100 focus:outline-none px-5 py-3'
                />
                <input type="email" name="ელ-ფოსტა" id="ელ-ფოსტა" 
                onChange={(e)=> setEmail(e.target.value)}
                placeholder='ელ-ფოსტა' required
                className='w-full bg-gray-100 focus:outline-none px-5 py-3'
                />
                <input type="password" name="პაროლი" id="პაროლი" 
                onChange={(e)=> setPassword(e.target.value)}
                placeholder='პაროლი' required
                className='w-full bg-gray-100 focus:outline-none px-5 py-3'
                />
                {
                    message && <p className='text-red-500'>{message}</p>
                }

                <button type='submit'
                className='w-full mt-5 bg-red-600 text-white hover:bg-indigo-500 font-medium py-3 rounded-md'
                >რეგისტრაცია</button>
            </form>

            <p className='my-5 italic text-sm text-center'>გაქვთ ანგარიში? გთხოვთ
                <Link to="/login" className='text-red-700 px-1 underline'>შეხვიდეთ</Link>
            </p>
        </div>
    </section>
  )
}

export default Register