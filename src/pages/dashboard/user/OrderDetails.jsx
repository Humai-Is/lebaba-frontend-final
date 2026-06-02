import React from 'react';
import { useGetOrderByIdQuery } from '../../../redux/features/orders/orderApi';
import { useParams } from 'react-router-dom';
import TimelineStep from '../../../components/TimelineStep';

const OrderDetails = () => {
    const { orderId } = useParams();
    const { data: orderdata, error, isLoading } = useGetOrderByIdQuery(orderId);
    
    const order = orderdata?.order || orderdata;

    if (isLoading) return <div>იტვირთება...</div>;
    if (error) return <div>შეკვეთა ვერ მოიძებნა!</div>;

    const isCompleted = (status) => {
        const statuses = ["pending", "processing", "shipped", "completed"];
        return statuses.indexOf(status) < statuses.indexOf(order?.status);
    };

    const isCurrent = (status) => order?.status === status;

    const steps = [
        {
            status: 'pending',
            label: 'მოლოდინში',
            description: 'თქვენი შეკვეთა შექმნილია და ელოდება დამუშავებას.',
            icon: { iconName: 'time-line' },
        },
        {
            status: 'processing',
            label: 'მუშავდება',
            description: 'თქვენი შეკვეთა ამჟამად მუშავდება.',
            icon: { iconName: 'loader-line' },
        },
        {
            status: 'shipped',
            label: 'გაგზავნილია',
            description: 'თქვენი შეკვეთა გაგზავნილია.',
            icon: { iconName: 'truck-line' },
        },
        {
            status: 'completed',
            label: 'დასრულებულია',
            description: 'თქვენი შეკვეთა წარმატებით დასრულდა.',
            icon: { iconName: 'check-line' },
        },
    ];

    return (
        <section className='section__container rounded p-6'>
            <h2 className='text-2xl font-semibold mb-4'>შეკვეთის სტატუსი</h2>
            <p className='mb-4'>შეკვეთის ID: {order?.orderId}</p>
            <p className='mb-8'>სტატუსი: <span className='capitalize font-medium text-indigo-600'>{order?.status}</span></p>
    
            <ol className='sm:flex items-center relative'>
                {
                    steps.map((step, index) => (
                        <TimelineStep
                            key={index}
                            step={step}
                            order={order}
                            isCompleted={isCompleted(step.status)}
                            isCurrent={isCurrent(step.status)}
                            isLastStep={index === steps.length - 1}
                            icon={step.icon}
                            description={step.description}
                        />
                    ))
                }
            </ol>
        </section>
    );
};

export default OrderDetails;