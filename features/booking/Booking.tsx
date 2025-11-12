
import React, { useState } from 'react';
import type { Booking, Barber } from '../../types';
import { BookingStatus } from '../../types';
import Card from '../../components/common/Card';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';

const mockBarbers: Barber[] = [
    { id: 'b1', name: 'John Doe', imageUrl: 'https://picsum.photos/100/100?random=1', schedule: ['Monday', 'Wednesday', 'Friday'] },
    { id: 'b2', name: 'Jane Smith', imageUrl: 'https://picsum.photos/100/100?random=2', schedule: ['Tuesday', 'Thursday', 'Saturday'] },
];

const initialBookings: Booking[] = [
    { id: 'bk1', customerName: 'Robert', service: 'Haircut', barber: mockBarbers[0], startTime: new Date(Date.now() + 3600000), status: BookingStatus.PENDING_CONFIRMATION, isOnline: true },
    { id: 'bk2', customerName: 'William', service: 'Beard Trim', barber: mockBarbers[1], startTime: new Date(Date.now() + 7200000), status: BookingStatus.CONFIRMED, isOnline: false },
    { id: 'bk3', customerName: 'James', service: 'Haircut + Shave', barber: mockBarbers[0], startTime: new Date(Date.now() + 10800000), status: BookingStatus.CONFIRMED, isOnline: true },
];

const Booking: React.FC = () => {
    const [bookings, setBookings] = useState<Booking[]>(initialBookings);

    const handleConfirm = (bookingId: string) => {
        setBookings(prev => prev.map(b => b.id === bookingId ? { ...b, status: BookingStatus.CONFIRMED } : b));
    };

    const handleCancel = (bookingId: string) => {
        setBookings(prev => prev.map(b => b.id === bookingId ? { ...b, status: BookingStatus.CANCELLED } : b));
    };
    
    const handleAddBooking = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const newBooking: Booking = {
            id: `bk${Date.now()}`,
            customerName: formData.get('customerName') as string,
            service: formData.get('service') as string,
            barber: mockBarbers.find(b => b.id === formData.get('barber')) as Barber,
            startTime: new Date(),
            status: BookingStatus.CONFIRMED,
            isOnline: false,
        };
        setBookings(prev => [newBooking, ...prev]);
        e.currentTarget.reset();
    };

    return (
        <div className="space-y-8">
            <h2 className="text-3xl font-bold text-brand-accent">Booking Management</h2>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                    <Card title="Upcoming Bookings">
                        <div className="space-y-4">
                            {bookings.filter(b => b.status !== BookingStatus.CANCELLED && b.status !== BookingStatus.COMPLETED).map(booking => (
                                <div key={booking.id} className="bg-brand-gray p-4 rounded-lg flex items-center justify-between">
                                    <div>
                                        <p className="font-bold text-lg">{booking.customerName} - <span className="text-brand-accent">{booking.service}</span></p>
                                        <p className="text-sm text-gray-300">with {booking.barber.name} at {booking.startTime.toLocaleTimeString()}</p>
                                        <p className={`text-xs font-semibold mt-1 px-2 py-0.5 rounded-full inline-block ${booking.status === BookingStatus.PENDING_CONFIRMATION ? 'bg-yellow-500 text-black' : 'bg-green-500 text-black'}`}>{booking.status}</p>
                                    </div>
                                    <div className="flex flex-col md:flex-row space-y-2 md:space-y-0 md:space-x-2">
                                        {booking.status === BookingStatus.PENDING_CONFIRMATION && (
                                            <Button onClick={() => handleConfirm(booking.id)} variant="primary" className="text-sm py-1">Confirm</Button>
                                        )}
                                        <Button onClick={() => handleCancel(booking.id)} variant="danger" className="text-sm py-1">Cancel</Button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </Card>
                </div>
                <div>
                    <Card title="Manual Booking (Offline)">
                        <form onSubmit={handleAddBooking} className="space-y-4">
                            <Input id="customerName" name="customerName" label="Customer Name" type="text" required />
                            <Input id="service" name="service" label="Service" type="text" required />
                            <div>
                                <label htmlFor="barber" className="block text-sm font-medium text-brand-light mb-1">Barber</label>
                                <select id="barber" name="barber" className="w-full bg-brand-gray border border-gray-600 rounded-md px-3 py-2 text-brand-light focus:outline-none focus:ring-2 focus:ring-brand-accent">
                                    {mockBarbers.map(barber => (
                                        <option key={barber.id} value={barber.id}>{barber.name}</option>
                                    ))}
                                </select>
                            </div>
                            <Button type="submit" className="w-full">Add Booking</Button>
                        </form>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default Booking;
