export type Language = string;
export type Specialty = string;

export interface Guide {
  id: string;
  name: string;
  age: number;
  photo: string;
  bio: string;
  province: string;
  municipality: string;
  zones: string[];
  languages: Language[];
  specialties: Specialty[];
  experienceYears: number;
  toursCompleted: number;
  rating: number;
  reviewsCount: number;
  verified: boolean;
  availability: "Disponível" | "Ocupado";
  pricePerDay: number;
}

export interface Attraction {
  id: string;
  name: string;
  municipality: string;
  province: string;
  image: string;
  gallery: string[];
  description: string;
  history: string;
  location: { lat: number; lng: number };
  category: string;
  rating: number;
}

export interface Hotel {
  id: string;
  name: string;
  location: string;
  image: string;
  stars: number;
  pricePerNight: number;
  description: string;
  rating: number;
  amenities: string[];
}

export interface Review {
  id: string;
  targetType: "guide" | "attraction" | "hotel";
  targetId: string;
  author: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  date: string;
  read: boolean;
}

export interface GuideRequest {
  id: string;
  touristId: string;
  guideId: string;
  date: string;
  time: string;
  destination: string;
  status: "pendente" | "confirmado" | "cancelado" | "concluído";
  createdAt: string;
}

export interface Weather {
  location: string;
  tempC: number;
  condition: string;
  humidity: number;
  wind: number;
  forecast: { day: string; tempC: number; condition: string }[];
}

export interface GastronomyItem {
  id: string; name: string; image: string; description: string;
}
export interface CultureItem {
  id: string; title: string; image: string; description: string;
}
