
import React, { useState } from 'react';
import type { Booking, Barber } from '../../types';
import { BookingStatus } from '../../types';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';

const mockBarbers: Barber[] = [
    { id: 'b1', name: 'John Doe', imageUrl: 'https://picsum.photos/100/100?random=1', schedule: ['Monday', 'Wednesday', 'Friday'] },
    { id: 'b2', name: 'Jane Smith', imageUrl: 'https://picsum.photos/100/100?random=2', schedule: ['Tuesday', 'Thursday', 'Saturday'] },
];

const initialQueue: Booking[] = [
  { id: 'q1', customerName: 'Michael', service: 'Haircut', barber: mockBarbers[0], startTime: new Date(), status: BookingStatus.IN_PROGRESS, isOnline: false },
  { id: 'q2', customerName: 'Chris', service: 'Beard Trim', barber: mockBarbers[1], startTime: new Date(), status: BookingStatus.IN_PROGRESS, isOnline: true },
  { id: 'q3', customerName: 'David', service: 'Haircut + Shave', barber: mockBarbers[0], startTime: new Date(), status: BookingStatus.WAITING, isOnline: false },
  { id: 'q4', customerName: 'Paul', service: 'Haircut', barber: mockBarbers[1], startTime: new Date(), status: BookingStatus.WAITING, isOnline: true },
  { id: 'q5', customerName: 'Tom', service: 'Shave', barber: mockBarbers[0], startTime: new Date(), status: BookingStatus.WAITING, isOnline: false },
];

const QueueCard: React.FC<{ booking: Booking; onMove?: () => void; onComplete?: () => void }> = ({ booking, onMove, onComplete }) => (
    <div className="bg-brand-gray p-4 rounded-lg flex flex-col space-y-3">
        <div className="flex justify-between items-start">
            <div>
                <p className="font-bold text-lg text-brand-light">{booking.customerName}</p>
                <p className="text-sm text-gray-300">{booking.service}</p>
            </div>
            <div className="text-right">
                <p className="font-semibold text-sm text-brand-accent">{booking.barber.name}</p>
                <img src={booking.barber.imageUrl} alt={booking.barber.name} className="w-10 h-10 rounded-full ml-auto mt-1 border-2 border-brand-accent" />
            </div>
        </div>
        <div className="flex space-x-2">
            {onMove && <Button onClick={onMove} variant="primary" className="w-full text-sm py-1">Start</Button>}
            {onComplete && <Button onClick={onComplete} variant="secondary" className="w-full text-sm py-1">Complete</Button>}
        </div>
    </div>
);

const Dashboard: React.FC = () => {
  const [queue, setQueue] = useState<Booking[]>(initialQueue);

  const inProgress = queue.filter(b => b.status === BookingStatus.IN_PROGRESS);
  const waiting = queue.filter(b => b.status === BookingStatus.WAITING);

  const handleStart = (bookingId: string) => {
    setQueue(prev => prev.map(b => b.id === bookingId ? { ...b, status: BookingStatus.IN_PROGRESS } : b));
  };
  
  const handleComplete = (bookingId: string) => {
    // In a real app, this would move to history
    setQueue(prev => prev.filter(b => b.id !== bookingId));
  };

  return (
    <div className="space-y-8">
      <h2 className="text-3xl font-bold text-brand-accent">Live Antrian</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card title={`In Progress (${inProgress.length})`}>
          <div className="space-y-4">
            {inProgress.length > 0 ? inProgress.map(booking => (
              <QueueCard key={booking.id} booking={booking} onComplete={() => handleComplete(booking.id)} />
            )) : <p className="text-gray-400">No customers currently being served.</p>}
          </div>
        </Card>
        <Card title={`Waiting (${waiting.length})`}>
           <div className="space-y-4">
            {waiting.length > 0 ? waiting.map(booking => (
              <QueueCard key={booking.id} booking={booking} onMove={() => handleStart(booking.id)} />
            )) : <p className="text-gray-400">The waiting list is empty.</p>}
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
