
export enum BookingStatus {
  PENDING_CONFIRMATION = 'Pending Confirmation',
  CONFIRMED = 'Confirmed',
  WAITING = 'Waiting',
  IN_PROGRESS = 'In Progress',
  COMPLETED = 'Completed',
  CANCELLED = 'Cancelled',
}

export interface Booking {
  id: string;
  customerName: string;
  service: string;
  barber: Barber;
  startTime: Date;
  status: BookingStatus;
  isOnline: boolean;
}

export interface Barber {
  id: string;
  name: string;
  imageUrl: string;
  schedule: Day[];
}

export type Day = 'Sunday' | 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday';
