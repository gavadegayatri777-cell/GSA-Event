export type EventCategory =
  | 'AI'
  | 'Cloud'
  | 'Android'
  | 'Web'
  | 'Cyber Security'
  | 'Data Analytics'
  | 'Machine Learning'
  | 'Hackathons'
  | 'Career Sessions';

export interface Speaker {
  name: string;
  role: string;
  company: string;
  image: string;
  bio: string;
}

export interface AgendaItem {
  time: string;
  title: string;
  description: string;
}

export interface CampusEvent {
  id: string;
  title: string;
  category: EventCategory;
  description: string;
  fullDescription: string;
  date: string; // YYYY-MM-DD
  time: string;
  venue: string;
  image: string;
  seatsTotal: number;
  seatsLeft: number;
  status: 'upcoming' | 'completed';
  rating?: number;
  attendedCount?: number;
  eligibility: string;
  speakers: Speaker[];
  agenda: AgendaItem[];
  timeline: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  college: string;
  rating: number;
  comment: string;
  image: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface StudentRegistration {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  collegeName: string;
  branch: string;
  year: string;
  gender: string;
  city: string;
  area: string;
  areaOfInterest: EventCategory[];
  eventId: string;
  eventTitle: string;
  registrationDate: string;
  status: 'Registered' | 'Attended' | 'Absent';
}

export interface StudentFeedback {
  id: string;
  studentName: string;
  collegeName: string;
  eventTitle: string;
  rating: number;
  comments: string;
  date: string;
}

export interface AppState {
  currentView: 'home' | 'about' | 'events' | 'event-details' | 'register' | 'login' | 'signup' | 'admin-login' | 'dashboard' | 'contact' | 'reports';
  selectedEventId: string | null;
  currentUser: {
    name: string;
    email: string;
    role: 'student' | 'admin';
  } | null;
}
