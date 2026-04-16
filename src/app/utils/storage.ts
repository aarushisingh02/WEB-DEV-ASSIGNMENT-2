import { Event, Registration, User } from "../types";

// Initial demo events
const initialEvents: Event[] = [
  {
    id: "1",
    title: "Tech Innovation Summit 2026",
    description: "Join industry leaders for a day of innovation, networking, and insights into the future of technology. Featuring keynote speakers, panel discussions, and hands-on workshops.",
    date: "2026-04-15",
    time: "09:00 AM",
    location: "San Francisco Convention Center, CA",
    category: "Technology",
    capacity: 500,
    registeredCount: 234,
    imageUrl: "https://images.unsplash.com/photo-1728933102332-a4f1a281a621?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNobm9sb2d5JTIwd29ya3Nob3AlMjBzZW1pbmFyfGVufDF8fHx8MTc3NDk1MTM5MXww&ixlib=rb-4.1.0&q=80&w=1080",
    organizer: "Tech Events Inc",
    price: 299,
    featured: true,
    createdAt: new Date("2026-03-01").toISOString(),
  },
  {
    id: "2",
    title: "Summer Music Festival 2026",
    description: "Experience three days of incredible live music from top artists and emerging talents. Food trucks, art installations, and unforgettable performances under the stars.",
    date: "2026-06-20",
    time: "04:00 PM",
    location: "Golden Gate Park, San Francisco, CA",
    category: "Music",
    capacity: 5000,
    registeredCount: 3892,
    imageUrl: "https://images.unsplash.com/photo-1666289186874-0d023fe7d002?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNpYyUyMGNvbmNlcnQlMjBmZXN0aXZhbHxlbnwxfHx8fDE3NzQ4OTQzNjR8MA&ixlib=rb-4.1.0&q=80&w=1080",
    organizer: "Music Live Productions",
    price: 149,
    featured: true,
    createdAt: new Date("2026-02-15").toISOString(),
  },
  {
    id: "3",
    title: "Business Leadership Conference",
    description: "Network with business leaders and entrepreneurs. Learn strategies for growth, innovation, and leadership in today's competitive market.",
    date: "2026-05-10",
    time: "08:00 AM",
    location: "New York Marriott Marquis, NY",
    category: "Business",
    capacity: 300,
    registeredCount: 156,
    imageUrl: "https://images.unsplash.com/photo-1571645163064-77faa9676a46?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3Jwb3JhdGUlMjBldmVudCUyMGNvbmZlcmVuY2V8ZW58MXx8fHwxNzc0OTM0MzcxfDA&ixlib=rb-4.1.0&q=80&w=1080",
    organizer: "Business Excellence Group",
    price: 399,
    featured: false,
    createdAt: new Date("2026-03-05").toISOString(),
  },
  {
    id: "4",
    title: "Modern Art Exhibition",
    description: "Explore contemporary art from emerging and established artists. Gallery tours, artist talks, and exclusive previews of new collections.",
    date: "2026-04-25",
    time: "10:00 AM",
    location: "Museum of Modern Art, NY",
    category: "Arts",
    capacity: 200,
    registeredCount: 87,
    imageUrl: "https://images.unsplash.com/photo-1569342380852-035f42d9ca41?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnQlMjBleGhpYml0aW9uJTIwZ2FsbGVyeXxlbnwxfHx8fDE3NzQ4Nzk0MjN8MA&ixlib=rb-4.1.0&q=80&w=1080",
    organizer: "Art Society",
    price: 45,
    featured: false,
    createdAt: new Date("2026-03-10").toISOString(),
  },
  {
    id: "5",
    title: "Annual Marathon Challenge",
    description: "Join thousands of runners in this year's marathon. Multiple race categories including full marathon, half marathon, and 5K fun run.",
    date: "2026-05-05",
    time: "06:00 AM",
    location: "Chicago Lakefront Trail, IL",
    category: "Sports",
    capacity: 10000,
    registeredCount: 7234,
    imageUrl: "https://images.unsplash.com/photo-1764050359179-517599dab87b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcG9ydHMlMjBjb21wZXRpdGlvbiUyMHN0YWRpdW18ZW58MXx8fHwxNzc0ODUzMTA1fDA&ixlib=rb-4.1.0&q=80&w=1080",
    organizer: "Marathon Organizers",
    price: 75,
    featured: true,
    createdAt: new Date("2026-01-20").toISOString(),
  },
  {
    id: "6",
    title: "Professional Networking Mixer",
    description: "Connect with professionals from various industries. Build your network, share insights, and discover new opportunities in a relaxed environment.",
    date: "2026-04-18",
    time: "06:00 PM",
    location: "The Grand Hotel, Los Angeles, CA",
    category: "Business",
    capacity: 150,
    registeredCount: 92,
    imageUrl: "https://images.unsplash.com/photo-1675716921224-e087a0cca69a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMG5ldHdvcmtpbmclMjBldmVudHxlbnwxfHx8fDE3NzQ5MDAyOTR8MA&ixlib=rb-4.1.0&q=80&w=1080",
    organizer: "Network Pro",
    price: 50,
    featured: false,
    createdAt: new Date("2026-03-15").toISOString(),
  },
];

// Storage keys
const EVENTS_KEY = "events";
const REGISTRATIONS_KEY = "registrations";
const USER_KEY = "currentUser";

// Initialize storage with demo data
export const initializeStorage = () => {
  if (!localStorage.getItem(EVENTS_KEY)) {
    localStorage.setItem(EVENTS_KEY, JSON.stringify(initialEvents));
  }
  if (!localStorage.getItem(REGISTRATIONS_KEY)) {
    localStorage.setItem(REGISTRATIONS_KEY, JSON.stringify([]));
  }
};

// Events
export const getEvents = (): Event[] => {
  const events = localStorage.getItem(EVENTS_KEY);
  return events ? JSON.parse(events) : [];
};

export const getEventById = (id: string): Event | undefined => {
  const events = getEvents();
  return events.find((event) => event.id === id);
};

export const saveEvent = (event: Event): void => {
  const events = getEvents();
  const index = events.findIndex((e) => e.id === event.id);
  if (index >= 0) {
    events[index] = event;
  } else {
    events.push(event);
  }
  localStorage.setItem(EVENTS_KEY, JSON.stringify(events));
};

export const deleteEvent = (id: string): void => {
  const events = getEvents().filter((e) => e.id !== id);
  localStorage.setItem(EVENTS_KEY, JSON.stringify(events));
  
  // Also delete related registrations
  const registrations = getRegistrations().filter((r) => r.eventId !== id);
  localStorage.setItem(REGISTRATIONS_KEY, JSON.stringify(registrations));
};

// Registrations
export const getRegistrations = (): Registration[] => {
  const registrations = localStorage.getItem(REGISTRATIONS_KEY);
  return registrations ? JSON.parse(registrations) : [];
};

export const getRegistrationsByEvent = (eventId: string): Registration[] => {
  return getRegistrations().filter((r) => r.eventId === eventId);
};

export const saveRegistration = (registration: Registration): void => {
  const registrations = getRegistrations();
  registrations.push(registration);
  localStorage.setItem(REGISTRATIONS_KEY, JSON.stringify(registrations));
  
  // Update event registered count
  const event = getEventById(registration.eventId);
  if (event) {
    event.registeredCount += registration.ticketCount;
    saveEvent(event);
  }
};

export const deleteRegistration = (id: string): void => {
  const registrations = getRegistrations();
  const registration = registrations.find((r) => r.id === id);
  
  if (registration) {
    // Update event registered count
    const event = getEventById(registration.eventId);
    if (event) {
      event.registeredCount = Math.max(0, event.registeredCount - registration.ticketCount);
      saveEvent(event);
    }
    
    const updated = registrations.filter((r) => r.id !== id);
    localStorage.setItem(REGISTRATIONS_KEY, JSON.stringify(updated));
  }
};

// User authentication
export const getCurrentUser = (): User | null => {
  const user = localStorage.getItem(USER_KEY);
  return user ? JSON.parse(user) : null;
};

export const login = (email: string, password: string): User | null => {
  // Mock authentication
  if (email === "admin@eventify.com" && password === "admin123") {
    const user: User = {
      id: "1",
      email: "admin@eventify.com",
      name: "Admin User",
      isAdmin: true,
    };
    localStorage.setItem(USER_KEY, JSON.stringify(user));
    return user;
  } else if (email && password) {
    const user: User = {
      id: "2",
      email: email,
      name: email.split("@")[0],
      isAdmin: false,
    };
    localStorage.setItem(USER_KEY, JSON.stringify(user));
    return user;
  }
  return null;
};

export const logout = (): void => {
  localStorage.removeItem(USER_KEY);
};
