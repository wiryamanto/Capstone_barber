
import React, { useState } from 'react';
import type { Booking, Barber } from '../../types';
import { BookingStatus } from '../../types';
import Card from '../../components/common/Card';

const mockBarbers: Barber[] = [
    { id: 'b1', name: 'John Doe', imageUrl: 'https://picsum.photos/100/100?random=1', schedule: ['Monday', 'Wednesday', 'Friday'] },
    { id: 'b2', name: 'Jane Smith', imageUrl: 'https://picsum.photos/100/100?random=2', schedule: ['Tuesday', 'Thursday', 'Saturday'] },
];

const initialHistory: Booking[] = [
    { id: 'h1', customerName: 'Peter Jones', service: 'Haircut', barber: mockBarbers[0], startTime: new Date(Date.now() - 86400000), status: BookingStatus.COMPLETED, isOnline: true },
    { id: 'h2', customerName: 'Bruce Wayne', service: 'Shave', barber: mockBarbers[1], startTime: new Date(Date.now() - 172800000), status: BookingStatus.COMPLETED, isOnline: false },
    { id: 'h3', customerName: 'Clark Kent', service: 'Haircut + Beard', barber: mockBarbers[0], startTime: new Date(Date.now() - 259200000), status: BookingStatus.CANCELLED, isOnline: true },
    { id: 'h4', customerName: 'Diana Prince', service: 'Haircut', barber: mockBarbers[1], startTime: new Date(Date.now() - 345600000), status: BookingStatus.COMPLETED, isOnline: false },
];

const BookingHistory: React.FC = () => {
    const [history] = useState<Booking[]>(initialHistory);
    
    const getStatusColor = (status: BookingStatus) => {
        switch (status) {
            case BookingStatus.COMPLETED:
                return 'bg-green-500 text-black';
            case BookingStatus.CANCELLED:
                return 'bg-brand-danger text-white';
            default:
                return 'bg-brand-gray text-white';
        }
    };

    return (
        <div className="space-y-8">
            <h2 className="text-3xl font-bold text-brand-accent">Riwayat Booking</h2>
            <Card>
                {/* Mobile & Tablet View - Cards */}
                <div className="space-y-4 lg:hidden">
                    {history.map(booking => (
                        <div key={booking.id} className="bg-brand-gray p-4 rounded-lg">
                            <div className="flex justify-between items-start mb-2">
                                <div>
                                    <p className="font-bold text-lg">{booking.customerName}</p>
                                    <p className="text-sm text-brand-accent">{booking.service}</p>
                                </div>
                                <span className={`px-3 py-1 text-xs font-bold rounded-full ${getStatusColor(booking.status)}`}>
                                    {booking.status}
                                </span>
                            </div>
                            <div className="text-sm text-gray-300 mt-2 pt-2 border-t border-gray-700">
                                <p><strong>Barber:</strong> {booking.barber.name}</p>
                                <p><strong>Date:</strong> {booking.startTime.toLocaleDateString()}</p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Desktop View - Table */}
                <div className="hidden lg:block overflow-x-auto">
                    <table className="min-w-full">
                        <thead className="border-b border-brand-gray">
                            <tr>
                                <th className="text-left p-4 font-semibold">Customer</th>
                                <th className="text-left p-4 font-semibold">Service</th>
                                <th className="text-left p-4 font-semibold">Barber</th>
                                <th className="text-left p-4 font-semibold">Date</th>
                                <th className="text-left p-4 font-semibold">Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {history.map(booking => (
                                <tr key={booking.id} className="border-b border-brand-gray hover:bg-brand-gray transition-colors">
                                    <td className="p-4">{booking.customerName}</td>
                                    <td className="p-4">{booking.service}</td>
                                    <td className="p-4">{booking.barber.name}</td>
                                    <td className="p-4">{booking.startTime.toLocaleDateString()}</td>
                                    <td className="p-4">
                                        <span className={`px-3 py-1 text-xs font-bold rounded-full ${getStatusColor(booking.status)}`}>
                                            {booking.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </Card>
        </div>
    );
};

export default BookingHistory;
