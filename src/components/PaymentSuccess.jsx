import React, { useEffect, useState } from 'react'
import { getBaseUrl } from '../utils/baseURL';
import TimelineStep from './TimelineStep';

const PaymentSuccess = () => {
    const [order, setOrder] = useState(null);
    useEffect(() => {
        const query = new URLSearchParams(window.location.search);
        const sessionId = query.get('session_id');
        
        if(sessionId) {
            fetch(`${getBaseUrl()}/api/orders/confirm-payment`, {
                method: "POST",
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({session_id: sessionId})
            })
            .then((res) => res.json())
            .then((data) => setOrder(data.order))
            .catch((err) => console.error("Error confirming payment", err))
        }
    }, [])

    if(!order) {return <div>იტვირთება...</div>}

    const isCompleted = (status) => {
        const statuses = ["მოლოდინში", "მუშავდება", "გაგზავნილია", "ჩაბარებულია"];
        return statuses.indexOf(status) < statuses.indexOf(order.status)
    }

    const isCurrent = (status) => order.status === status;
    const steps = [
    {
        status: 'მოლოდინში',
        label: 'მოლოდინში',
        description: 'თქვენი შეკვეთა შექმნილია და ელოდება დამუშავებას.',
        icon: { iconName: 'time-line', bgColor: 'red-500', textColor: 'gray-800'},
    },
    {
        status: 'მუშავდება',
        label: 'მუშავდება',
        description: 'თქვენი შეკვეთა ამჟამად მუშავდება.',
        icon: { iconName: 'loader-line', bgColor: 'yellow-800', textColor: 'yellow-800'},
    },
    {
        status: 'გაგზავნილია',
        label: 'გაგზავნილია',
        description: 'თქვენი შეკვეთა გაგზავნილია.',
        icon: { iconName: 'truck-line', bgColor: 'blue-800', textColor: 'blue-800'},
    },
    {
        status: 'დასრულებულია',
        label: 'დასრულებულია',
        description: 'თქვენი შეკვეთა წარმატებით დასრულდა.',
        icon: { iconName: 'check-line', bgColor: 'green-800', textColor: 'green-900'},
    },
];
    
  return (
    <section className='section__container rounded p-6'>
        <h2 className='text-2xl font-semibold mb-4'>გადახდა {order?.status}</h2>
        <p className='mb-4'>შეკვეთის ID: {order?.orderId}</p>
        <p className='mb-8'>სტატუსი: {order?.status}</p>

        <ol className='sm:flex items-center relative'>
            {
                steps.map((step, index) => (
                    <TimelineStep
                    key={index}
                    step={step}
                    order={order}
                    isCompleted={isCompleted(step.status)}
                    isCurrent={isCurrent(step.status)}
                    isLastStep = {index === steps.length - 1}
                    icon={step.icon}
                    description={step.description}
                    />
                ))
            }
        </ol>
    </section>
  )
}

export default PaymentSuccess