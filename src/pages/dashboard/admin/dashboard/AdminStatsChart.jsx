import React from 'react'
import {Pie, Line} from 'react-chartjs-2';
import 'chart.js/auto'

const AdminStatsChart = ({stats}) => {
    console.log(stats)
    const pieData = {
        labels: ['Total Orders', 'Total Products', 'Total Reviews', 'Total Users'],
        datasets: [
            {
                label: "Admin Stats",
                data: [
                    stats?.totalOrders,
                    stats?.totalProducts,
                    stats?.totalReviews,
                    stats?.totalUsers,
                ],
                backgroundColor: [
                    '#FF6384',
                    '#36A2EB',
                    '#FFCE56',
                    '#4BC0C0',
                    '#9966FF'
                ],
                hoverBackgroundColor: [
                    '#FF6384',
                    '#36A2EB',
                    '#FFCE56',
                    '#4BC0C0',
                    '#9966FF',
                ]
            }
        ]
    }

    const data = new Array(12).fill(0);
    
    stats?.monthlyEarnings.forEach((entry) => {
        const monthIndex = Number(entry.month) - 1;
        if (monthIndex >= 0 && monthIndex < 12) {
            data[monthIndex] = Number(entry.earnings) || 0;
        }
    });

    const lineData = {
        labels: [
            'იანვარი',
            'თებერვალი',
            'მარტი',
            'აპრილი',
            'მაისი',
            'ივნისი',
            'ივლისი',
            'აგვისტო',
            'სექტემბერი',
            'ოქტომბერი',
            'ნოემბერი',
            'დეკემბერი'
        ],
        datasets: [
            {
                label: 'ყოველთვიური შემოსავალი',
                data,
                fill: false,
                backgroundColor: '#36A2EB',
                borderColor: '#36A2EB',
                tension: 0.1,
                pointRadius: 5,
                pointHoverRadius: 7,
                pointBackgroundColor: '#36A2EB'
            }
        ]
    }

    const options = {
        responsive: true,
        maintainAspectRatio: false,
    }

  return (
    <div className='mt-12 space-y-12'>
        <h2 className='text-xl font-semibold mb-4'>ადმინის სტატისტიკის მიმოხილვა</h2>
        <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
            <div className='max-h-96 md:h-96 w-full'>
                <Pie data={pieData} options={options}/>
            </div>

            <div className='max-h-96 md:h-96 w-full'>
                <Line data={lineData} options={options}/>
            </div>
        </div>
        <div>
            <p className='text-center'>დამზადებულია ჰუმაის მიერ</p>
        </div>
    </div>
  )
}

export default AdminStatsChart