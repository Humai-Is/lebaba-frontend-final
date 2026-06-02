import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useEditProfileMutation } from '../../../redux/features/auth/authApi';

import avatarImg from '../../../assets/avatar.png'
import { setUser } from '../../../redux/features/auth/authSlice';

const UserProfile = () => {
    const dispatch = useDispatch();
    const {user} = useSelector((state) => state.auth);
    const [editProfile, {isLoading, isError, error, isSuccess}] = useEditProfileMutation();

    const [fromData, setfromData] = useState({
        username: '',
        profileImage: '',
        bio: '',
        profession: '',
        userId: ''
    });
    const [isModalOpen, setIsModalOpen] = useState(false);

    useEffect(() => {
        if(user) {
            setfromData({
            username: user?.username || '',
            profileImage: user?.profileImage || '',
            bio: user?.bio || '',
            profession: user?.profession || '',
            userId: user?._id || ''
            })

        }
    }, [user])
    const handleChange =(e) => {
        setfromData({
            ...fromData,
            [e.target.name]: e.target.value
        })
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        const updatedUser = {
           username: fromData.username,
           profileImage: fromData.profileImage,
           bio: fromData.bio,
           profession: fromData.profession,
           userId: fromData.userId 
        }
        try {
            const response = await editProfile(updatedUser).unwrap();
            console.log(response);
            
            dispatch(setUser(response.user || response));
            setIsModalOpen(false);
            
        } catch (error) {
            console.error("პროფილის განახლება ვერ მოხერხდა", error);
            alert("პროფილის განახლება ვერ მოხერხდა.  გთხოვთ,სცადოთ თავიდან")
        }
    }

  return (
    <div className='container mx-auto p-6'>
        <div className='bg-white shadow-md rounded-lg p-6'>
            <div className='flex items-center mb-4'>
                <img src={fromData?.profileImage || avatarImg} alt=""  className='w-32 h-32 object-cover rounded-full'/>
                <div className='ml-6'>
                    <h3 className='text-2xl font-semibold'>მომხმარებლის სახელი: {fromData?.username || 'H/I'}</h3>
                    <p className='text-gray-700'>მომხმარებლის ბიო: {fromData.bio || 'N/A'}</p>
                    <p className='text-gray-700'>პროფესია: {fromData.profession || 'N/A'}</p>
                </div>
                <button 
                onClick={() => setIsModalOpen(true)}
                className='ml-auto text-blue-500 hover:text-blue-700'>
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 3H4a1 1 0 00-1 1v14a1 1 0 001 1h7m2 0h7a1 1 0 001-1V4a1 1 0 00-1-1h-7m-2 0v14"></path>
                    </svg>
                </button>

            </div>
        </div>

        {/* show modal */}
        {
            isModalOpen && (
                <div className='fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50'>
                    <div className='bg-white p-6 rounded-lg md:w-96 max-w-xl mx-auto relative'>
                        <button 
                        onClick={() => setIsModalOpen(false)}
                        className='absolute top-2 right-2 text-gray-500 hover:text-gray-700'><i className="ri-close-line size-8 p-2 bg-black rounded-full"></i></button>
                        <h2 className='text-2xl font-bold mb-4'>პროფილის რედაქტირება</h2>
                        <form onSubmit={handleSubmit}>
                            <div className='mb-4'>
                                <label htmlFor="username" className='block text-sm font-medium text-gray-700'>მომხმარებლის სახელი</label>
                                <input type="text" name='username' value={fromData?.username}
                                onChange={handleChange}
                                placeholder='მომხმარებლის სახელი'
                                className='mt-1 p-2 w-full border border-gray-300 rounded-md shadow-sm'
                                required
                                />
                            </div>
                            <div className='mb-4'>
                                <label htmlFor="profileImage" className='block text-sm font-medium text-gray-700'>პროფილის ფოტოს ბლუმი</label>
                                <input type="text" name='profileImage' value={fromData?.profileImage}
                                onChange={handleChange}
                                placeholder='პროფილის ფოტოს ბლუმი'
                                className='mt-1 p-2 w-full border border-gray-300 rounded-md shadow-sm'
                                required
                                />
                            </div>
                            <div className='mb-4'>
                                <label htmlFor="bio" className='block text-sm font-medium text-gray-700'>დაწერეთ თქვენი ბიოგრაფია</label>
                                <textarea name="bio"
                                row="3"
                                className='mt-1 p-2 w-full border border-gray-300 rounded-md shadow-sm'
                                value={fromData?.bio}
                                onChange={handleChange}
                                placeholder='დაამატეთ ბიო'
                                ></textarea>
                            </div>
                            <div className='mb-4'>
                                <label htmlFor="profession" className='block text-sm font-medium text-gray-700'>პროფესია</label>
                                <input type="text" name='profession' value={fromData?.profession}
                                onChange={handleChange}
                                placeholder='პროფესია'
                                className='mt-1 p-2 w-full border border-gray-300 rounded-md shadow-sm'
                                required
                                />
                            </div>
                            <button className={`mt-4 w-full bg-blue-500 text-white py-2 px-2 rounded-md ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
                            type='submit'
                            disabled={isLoading}
                            >{isLoading ? 'შენახვა...' : 'ცვლილებების შენახვა'}</button>
                            {isError && <p className='mt-2 text-red-500'>პროფილის განახლება ვერ მოხერხდა. გთხოვთ,სცადოთ თავიდან</p>}
                            {isSuccess && <p className='mt-2 text-green-500'>პროფილი წარმატებით განახლდა!</p>}
                        </form>
                    </div>
                </div>
            )
        }
    </div>
  )
}

export default UserProfile;