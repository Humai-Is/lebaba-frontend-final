import React from 'react'
import { useSelector } from 'react-redux'
import { useGetAdminStatsQuery } from '../../../../redux/features/stats/statsApi';
import AdminStats from './AdminStats';
import AdminStatsChart from './AdminStatsChart';

const AdminDMain = () => {
    const {user} = useSelector((state) => state.auth);
    const {data: stats, error, isLoading} = useGetAdminStatsQuery();
    if(isLoading) return <div>იტვირთება...</div>
    if(!stats) return <div>სტატისტიკა ვერ მოიძებნა</div>
    if(error) return <div>სტატისტიკის ჩატვირთვა ვერ მოხერხდა!</div>
  return (
    <div className='p-6'>
        <div>
            <h1 className='text-2xl font-semibold mb-4'>ადმინ პანელი</h1>
            <p className='text-gray-500'>გამარჯობა, {user?.username}! კეთილი იყოს თქვენი მობრძანება ადმინ პანელში.</p>

            <AdminStats stats={stats}/>
            <AdminStatsChart stats={stats}/>
        </div>
    </div>
  )
}

export default AdminDMain