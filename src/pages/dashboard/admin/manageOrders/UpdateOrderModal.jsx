import React, { useState, useEffect } from 'react';
import { useUpdateOrderStatusMutation } from '../../../../redux/features/orders/orderApi';

const UpdateOrderModal = ({ order, isOpen, onClose }) => {
    const [status, setStatus] = useState(order?.status || 'მოლოდინში');

    useEffect(() => {
        if (order?.status) {
            setStatus(order.status);
        }
    }, [order?.status]);

    const [updateOrderStatus, { isLoading, error }] = useUpdateOrderStatusMutation();

    const handleUpdateOrderStatus = async () => {
        try {
            const targetId = order?.orderId || order?._id || order?.id;

            if (!targetId) {
                alert("შეკვეთის ID ვერ მოიძებნა!");
                return;
            }

            await updateOrderStatus({id: targetId, status}).unwrap();
            onClose();
        } catch (error) {
            console.error("დაფიქსირდა შეცდომა:", apiError);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-80">
            <div className="bg-white p-6 rounded-lg shadow-lg max-w-sm w-full">
                <h2 className="text-xl font-semibold mb-4">შეკვეთის სტატუსის განახლება</h2>

                <div className="mb-4">
                    <label className="block text-gray-700 mb-2" htmlFor="status">სტატუსი</label>
                    <select
                        id="status"
                        value={status}
                        onChange={(e) => setStatus(e.target.value)}
                        className="border border-gray-300 p-2 rounded w-full"
                    >
                        <option value="მოლოდინში">მოლოდინში</option>
                        <option value="მუშავდება">მუშავდება</option>
                        <option value="გაგზავნილია">გაგზავნილია</option>
                        <option value="დასრულებულია">დასრულებულია</option>
                    </select>
                </div>

                {error && <p className="text-red-500 mb-4">სტატუსის განახლება ვერ მოხერხდა.</p>}

                <div className="flex justify-end space-x-2">
                    <button
                        onClick={onClose}
                        className="bg-gray-300 text-gray-800 px-4 py-2 rounded"
                    >
                        გაუქმება
                    </button>
                    <button
                        onClick={handleUpdateOrderStatus}
                        disabled={isLoading}
                        className="bg-blue-500 text-white px-4 py-2 rounded"
                    >
                        {isLoading ? 'Updating...' : 'Update'}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default UpdateOrderModal;