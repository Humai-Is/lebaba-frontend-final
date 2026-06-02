import React from 'react'
import { Link, useParams } from 'react-router-dom'
import RatingStars from '../../../components/RatingStars';
import {useDispatch} from "react-redux"
import { useFetchProductByIdQuery } from '../../../redux/features/products/productsApi';
import { addToCart } from '../../../redux/features/cart/cartSlice';
import ReviewsCard from '../reviews/ReviewsCard';

const SingleProduct = () => {
    const{id} = useParams();

    const dispatch = useDispatch();
    const {data, error, isLoading} = useFetchProductByIdQuery(id);
    
    const singleProduct = data?.product || {};
    const productReviews = data?.reviews || [];

    const handleAddToCart = (product) => {
      dispatch(addToCart(product))
    }

    if(isLoading) return <p>იტვირთება...</p>
    if(error) return <p>პროდუქტის დეტალები ვერ ჩაიტვირთა.</p>

  return (
    <>
    <section className='section__container bg-pink-50'>
        <h2 className='section__header capitalize'>პროდუქტის აღწერა</h2>
        <div className='section__subheader space-x-2'>
            <span className='hover:text-red-600'><Link to="/">მთავარი</Link></span>
            <i className="ri-arrow-right-s-line"></i>
            <span className='hover:text-red-600'><Link to="/shop">მაღაზია</Link></span>
            <i className="ri-arrow-right-s-line"></i>
            <span className='hover:text-red-600'>{singleProduct.name}</span>
        </div>
      </section>

      <section className='section__container mt-8'>
        <div className='flex flex-col items-center md:flex-row gap-8'>
            {/*product image*/}
            <div className='md:w-1/2 w-full'>
                <img src={singleProduct?.image} alt="" 
                className='rounded-md w-full h-auto'
                />
            </div>

            <div className='md:w-1/2 w-full'>
            <h3 className='text-2xl font-semibold mb-4'>{singleProduct?.name}</h3>
            <p className='text-xl text-red-600 mb-4 space-x-1'>
              {singleProduct?.price}ლ
               {singleProduct?.oldPrice && <s className='ml-1'>{singleProduct?.oldPrice}ლ</s>}     
              </p>
            <p className='text-gray-400 mb-4'>{singleProduct?.description}</p>

            {/*additional product info*/}
            <div className='flex flex-col space-y-2'>
                <p><strong>კატეგორია: </strong>{singleProduct?.category}</p>
                <p><strong>ფერი: </strong> {singleProduct?.color}</p>
                <div className='flex gap-1 items-center'>
                    <strong>რეიტინგი: </strong>
                    <RatingStars rating={singleProduct?.rating}/>
                </div>

            </div>

            <button 
            onClick={(e) => {
              e.stopPropagation();
              handleAddToCart(singleProduct)
            }}
            className='mt-6 px-6 py-3 bg-red-600 text-white rounded-md'>
                კალათაში დამატება
            </button>
            </div>
        </div>
      </section>

      {/*display Reviews*/}
      <section className='section__container mt-8'>
        <ReviewsCard productReviews = {productReviews}/>
      </section>
    </>
  )
}

export default SingleProduct