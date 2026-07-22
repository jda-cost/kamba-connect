import { delay } from "./api";
import guidesJson from "@/mocks/guides.json";
import attractionsJson from "@/mocks/attractions.json";
import hotelsJson from "@/mocks/hotels.json";
import reviewsJson from "@/mocks/reviews.json";
import notificationsJson from "@/mocks/notifications.json";
import weatherJson from "@/mocks/weather.json";
import gastronomyJson from "@/mocks/gastronomy.json";
import cultureJson from "@/mocks/culture.json";
import requestsJson from "@/mocks/guideRequests.json";
import type {
  Guide, Attraction, Hotel, Review, Notification, Weather,
  GastronomyItem, CultureItem, GuideRequest,
} from "@/types";

const guides = guidesJson as Guide[];
const attractions = attractionsJson as Attraction[];
const hotels = hotelsJson as Hotel[];
const reviews = reviewsJson as Review[];
const notifications = notificationsJson as Notification[];
const weather = weatherJson as Record<string, Weather>;
const gastronomy = gastronomyJson as GastronomyItem[];
const culture = cultureJson as CultureItem[];
const requests = requestsJson as GuideRequest[];

export const guidesService = {
  async list(filters?: {
    q?: string; municipality?: string; language?: string;
    specialty?: string; minExperience?: number; availability?: string;
  }): Promise<Guide[]> {
    await delay();
    return guides.filter((g) => {
      if (filters?.q && !g.name.toLowerCase().includes(filters.q.toLowerCase())) return false;
      if (filters?.municipality && g.municipality !== filters.municipality) return false;
      if (filters?.language && !g.languages.includes(filters.language)) return false;
      if (filters?.specialty && !g.specialties.includes(filters.specialty)) return false;
      if (filters?.minExperience && g.experienceYears < filters.minExperience) return false;
      if (filters?.availability && g.availability !== filters.availability) return false;
      return true;
    });
  },
  async get(id: string): Promise<Guide | undefined> {
    await delay();
    return guides.find((g) => g.id === id);
  },
  async requests(): Promise<GuideRequest[]> { await delay(); return requests; },
  async createRequest(_r: Omit<GuideRequest, "id" | "createdAt" | "status">): Promise<GuideRequest> {
    await delay(600);
    return { ..._r, id: "r-" + Date.now(), createdAt: new Date().toISOString(), status: "pendente" };
  },
};

export const attractionsService = {
  async list(): Promise<Attraction[]> { await delay(); return attractions; },
  async get(id: string) { await delay(); return attractions.find((a) => a.id === id); },
};
export const hotelsService = {
  async list(): Promise<Hotel[]> { await delay(); return hotels; },
  async get(id: string) { await delay(); return hotels.find((h) => h.id === id); },
};
export const reviewsService = {
  async forTarget(type: Review["targetType"], id: string) {
    await delay();
    return reviews.filter((r) => r.targetType === type && r.targetId === id);
  },
};
export const notificationsService = {
  async listFor(userId: string) { await delay(); return notifications.filter((n) => n.userId === userId); },
};
export const weatherService = {
  async get(location: string) { await delay(); return weather[location] ?? weather["Malanje"]; },
};
export const gastronomyService = { async list() { await delay(); return gastronomy; } };
export const cultureService = { async list() { await delay(); return culture; } };
