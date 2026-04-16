export interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  category: string;
  capacity: number;
  registeredCount: number;
  imageUrl: string;
  organizer: string;
  price: number;
  featured: boolean;
  createdAt: string;
}

export interface Registration {
  id: string;
  eventId: string;
  userName: string;
  userEmail: string;
  userPhone: string;
  registeredAt: string;
  ticketCount: number;
}

export interface User {
  id: string;
  email: string;
  name: string;
  isAdmin: boolean;
}
