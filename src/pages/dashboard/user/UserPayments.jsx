import React from 'react'
import { useSelector } from 'react-redux'
import { useGetOrdersByEmailQuery } from '../../../redux/features/orders/orderApi';

const UserPayments = () => {
    const {user} = useSelector((state) => state.auth);
    const {data: ordersdata, error, isLoading} = useGetOrdersByEmailQuery(user?.email)

    if(isLoading) return <div>იტვირთება...</div>
    if(error) return <div>შეკვეთა ვერ მოიძებნა!</div>
    const orders = ordersdata.orders || {};
    const totalPayment = orders?.reduce((acc, order) => acc + order.amount, 0).toFixed(2);
    console.log(totalPayment)
  return (
    <div className='py-6 px-4'>
        <h3 className='text-xl font-semibold mb-4'>ჯამური გადახდები</h3>
        <div>
            <p className='text-lg font-medium text-gray-800 mb-5'>ჯამში დახარჯული: {totalPayment ? totalPayment : 0} ლ</p>
            <ul>
                {
                    orders && orders.map((item, index) => (
                        <li key={index}>
                            <h5 className='font-medium text-gray-800 mb-2'>შეკვეთა #{index + 1}</h5>
                            <div>
                                <span className='text-gray-600'>შეკვეთა #{item?.amount.toFixed(2)} ლ</span>
                            </div>
                            <div className='flex md:flex-row items-center space-x-2'>
                                <span className='text-gray-600'>თარიღი: {new Date(item?.createdAt).toLocaleString()}</span>
                                <p className='text-gray-600'>
                                    სტატუსი:<span className={`ml-2 py-[2px] px-2 text-sm rounded${item?.status === 'completed' ? 'bg-green-100 text-green-700' : item?.status === 'pending' ?'bg-red-200 text-red-700' : item?.status === 'processing' ? 'bg-yellow-100 text-yellow-700' : 'bg-blue-200 text-blue-700'}`}>{item?.status}</span>
                                </p>
                            </div>
                            <hr className='my-2'/>
                        </li>
                    ))
                }
            </ul>
        </div>
    </div>
  )
}

export default UserPayments