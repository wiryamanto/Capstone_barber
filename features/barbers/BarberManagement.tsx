
import React, { useState } from 'react';
import type { Barber, Day } from '../../types';
import Card from '../../components/common/Card';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';

const initialBarbers: Barber[] = [
    { id: 'b1', name: 'John Doe', imageUrl: 'https://picsum.photos/100/100?random=1', schedule: ['Monday', 'Wednesday', 'Friday'] },
    { id: 'b2', name: 'Jane Smith', imageUrl: 'https://picsum.photos/100/100?random=2', schedule: ['Tuesday', 'Thursday', 'Saturday'] },
    { id: 'b3', name: 'Sam Wilson', imageUrl: 'https://picsum.photos/100/100?random=3', schedule: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'] },
];

const ALL_DAYS: Day[] = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

const BarberManagement: React.FC = () => {
    const [barbers, setBarbers] = useState<Barber[]>(initialBarbers);

    const handleAddBarber = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const newBarber: Barber = {
            id: `b${Date.now()}`,
            name: formData.get('name') as string,
            imageUrl: `https://picsum.photos/100/100?random=${Math.floor(Math.random() * 100)}`,
            schedule: [],
        };
        setBarbers(prev => [newBarber, ...prev]);
        e.currentTarget.reset();
    };
    
    const handleScheduleChange = (barberId: string, day: Day, checked: boolean) => {
        setBarbers(prev => prev.map(barber => {
            if (barber.id === barberId) {
                const newSchedule = checked 
                    ? [...barber.schedule, day]
                    : barber.schedule.filter(d => d !== day);
                return { ...barber, schedule: newSchedule };
            }
            return barber;
        }));
    };

    return (
        <div className="space-y-8">
            <h2 className="text-3xl font-bold text-brand-accent">Management Karyawan</h2>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                    <Card title="Daftar Karyawan">
                        <div className="space-y-6">
                            {barbers.map(barber => (
                                <div key={barber.id} className="bg-brand-gray p-4 rounded-lg">
                                    <div className="flex items-center space-x-4 mb-4">
                                        <img src={barber.imageUrl} alt={barber.name} className="w-16 h-16 rounded-full border-2 border-brand-accent" />
                                        <h4 className="text-xl font-bold">{barber.name}</h4>
                                    </div>
                                    <div>
                                        <h5 className="text-md font-semibold mb-2 text-brand-accent">Jadwal Tersedia</h5>
                                        <div className="flex flex-wrap gap-2">
                                            {ALL_DAYS.map(day => (
                                                <label key={day} className="flex items-center space-x-2 cursor-pointer">
                                                    <input 
                                                        type="checkbox" 
                                                        className="form-checkbox h-5 w-5 rounded bg-brand-dark-gray text-brand-accent focus:ring-brand-accent border-gray-500"
                                                        checked={barber.schedule.includes(day)}
                                                        onChange={(e) => handleScheduleChange(barber.id, day, e.target.checked)}
                                                    />
                                                    <span className="text-sm">{day}</span>
                                                </label>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </Card>
                </div>
                <div>
                    <Card title="Tambah Karyawan Baru">
                        <form onSubmit={handleAddBarber} className="space-y-4">
                            <Input id="name" name="name" label="Nama Lengkap" type="text" required />
                            <Button type="submit" className="w-full">Tambah</Button>
                        </form>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default BarberManagement;
