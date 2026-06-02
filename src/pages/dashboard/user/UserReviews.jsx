import React from 'react'
import { useSelector } from 'react-redux'
import { useGetReviewsByUserIdQuery } from '../../../redux/features/reviews/reviewsApi';
import { useNavigate } from 'react-router-dom';

const UserReviews = () => {
    const {user} = useSelector((state) => state.auth);
    const {data: reviews, error, isLoading} = useGetReviewsByUserIdQuery(user?._id);
    const navigate = useNavigate()
    if(isLoading) return <div>იტვირთება...</div>
    if(error) return <div>შეფასებების ჩატვირთვა ვერ მოხერხდა!</div>

    const handleCardClick = () => {
        navigate('/shop')
    }
  return (
    <div className='py-6'>
        <h2 className='text-2xl font-bold mb-8'>თქვენი შეფასებები</h2>
        <div className='grid grid-cols-1 sm:grid-cols2 md:grid-cols-3 gap-6 mt-8'>
            {
                reviews && reviews.map((review, index) => (
                    <div key={index} className='bg-white shadow-md rounded-lg p-4 border-gray-200 cursor-pointer hover:scale-105 transition-all duration-200'>
                        <p className='text-lg font-semibold mb-2'>რეიტინგი: {review?.rating}</p>
                        <p className='mb-2'><strong>კომენტარი:</strong> {review?.comment}</p>
                        <p className='text-sm text-gray-500'><strong>პროდუქტის ID:</strong> {review?.productId}</p>
                        <p className='text-sm text-gray-500'><strong>თარიღი:</strong> {new Date(review?.createdAt).toLocaleDateString()}</p>
                    </div>
                ))
            }
            <div 
            onClick={handleCardClick}
            className='bg-gray-100 text-black flex items-center justify-center rounded-lg p-6 border cursor-pointer hover:bg-red-600 hover:text-white transition-all duration-200'>
                <span>+</span>
                <p>ახალი შეფასების დამატება</p>
            </div>
        </div>
    </div>
  )
}

export default UserReviews