// API Configuration for backend connection
// This allows connecting to different environments (local, staging, production)

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "https://api.lightofindia.nl/api";
const API_V1_URL = `${API_BASE_URL}/v1`;

export const apiConfig = {
  baseUrl: API_BASE_URL,
  endpoints: {
    // Menu endpoints (v1)
    menuDineIn: `${API_V1_URL}/menu/dine-in`,
    menuTakeaway: `${API_V1_URL}/menu/takeaway`,
    menuSpecial: `${API_V1_URL}/menu/special`,
    
    // Reservation endpoints (v1)
    reservations: `${API_V1_URL}/reservations`,
    availableSlots: `${API_V1_URL}/reservations/available-slots`,
    reservationSettings: `${API_V1_URL}/reservations/settings`,
    
    // Simple Reservation endpoints (v1)
    simpleReservations: `${API_V1_URL}/reservations/simple`,
    simpleReservationsOpenDates: `${API_V1_URL}/reservations/simple/open-dates`,

    // Breakfast Reservation endpoints (v1)
    breakfastReservations: `${API_V1_URL}/reservations/breakfast`,
    breakfastReservationsOpenDates: `${API_V1_URL}/reservations/breakfast/open-dates`,
    breakfastSettings: `${API_V1_URL}/reservations/breakfast-settings`,
    breakfastPaymentInitiate: `${API_V1_URL}/payments/breakfast/initiate`,

    // Upcoming Event endpoints (v1)
    eventSettings: `${API_V1_URL}/reservations/events/settings`,
    eventOpenDates: `${API_V1_URL}/reservations/events/open-dates`,
    eventPaymentInitiate: `${API_V1_URL}/payments/events/initiate`,
    
    // Contact & Newsletter
    contact: `${API_V1_URL}/contact`,
    formGuardToken: `${API_V1_URL}/security/form-guard-token`,
    newsletter: `${API_BASE_URL}/newsletter`,
    
    // Gallery (v1)
    gallery: `${API_V1_URL}/gallery`,
  },
};

// Generic fetch wrapper with error handling
export async function apiFetch<T>(
  endpoint: string,
  options?: RequestInit
): Promise<T> {
  const response = await fetch(endpoint, {
    headers: {
      "Content-Type": "application/json",
      ...options?.headers,
    },
    ...options,
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || `API Error: ${response.status} ${response.statusText}`);
  }

  return response.json();
}

// Typed API methods
export const api = {
  // Menu
  getMenuDineIn: () => apiFetch<MenuResponse>(apiConfig.endpoints.menuDineIn),
  getMenuTakeaway: () => apiFetch<MenuResponse>(apiConfig.endpoints.menuTakeaway),
  getSpecialMenus: () => apiFetch<MenuResponse>(apiConfig.endpoints.menuSpecial),

  // Reservations
  createReservation: (data: ReservationData) =>
    apiFetch<ReservationResponse>(apiConfig.endpoints.reservations, {
      method: "POST",
      body: JSON.stringify(data),
    }),
  getAvailableSlots: (date: string, guests: number) =>
    apiFetch<AvailableSlotsResponse>(`${apiConfig.endpoints.availableSlots}?date=${date}&guests=${guests}`),
  getReservationSettings: () =>
    apiFetch<ReservationSettingsResponse>(apiConfig.endpoints.reservationSettings),

  // Simple Reservations
  createSimpleReservation: (data: SimpleReservationData) =>
    apiFetch<SimpleReservationResponse>(apiConfig.endpoints.simpleReservations, {
      method: "POST",
      body: JSON.stringify(data),
    }),
  getSimpleReservationOpenDates: () =>
    apiFetch<SimpleReservationOpenDatesResponse>(apiConfig.endpoints.simpleReservationsOpenDates),

  // Breakfast Reservations
  createBreakfastReservation: (data: BreakfastReservationData) =>
    apiFetch<BreakfastReservationResponse>(apiConfig.endpoints.breakfastReservations, {
      method: "POST",
      body: JSON.stringify(data),
    }),
  getBreakfastReservationOpenDates: () =>
    apiFetch<SimpleReservationOpenDatesResponse>(apiConfig.endpoints.breakfastReservationsOpenDates),
  getBreakfastSettings: () =>
    apiFetch<BreakfastSettingsResponse>(apiConfig.endpoints.breakfastSettings),
  initiateBreakfastPayment: (data: BreakfastPaymentInitiateData) =>
    apiFetch<BreakfastPaymentInitiateResponse>(apiConfig.endpoints.breakfastPaymentInitiate, {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  getBreakfastPaymentStatus: (paymentId: string) =>
    apiFetch<BreakfastPaymentStatusResponse>(`${API_V1_URL}/payments/breakfast/${paymentId}/status`),

  // Upcoming Events
  getEventSettings: () =>
    apiFetch<EventSettingsResponse>(apiConfig.endpoints.eventSettings),
  getEventOpenDates: (eventKey: 'primary' | 'secondary' = 'primary') =>
    apiFetch<SimpleReservationOpenDatesResponse>(
      `${apiConfig.endpoints.eventOpenDates}?eventKey=${encodeURIComponent(eventKey)}`,
    ),
  initiateEventPayment: (data: EventReservationPaymentData) =>
    apiFetch<EventPaymentInitiateResponse>(apiConfig.endpoints.eventPaymentInitiate, {
      method: "POST",
      body: JSON.stringify(data),
    }),
  getEventPaymentStatus: (paymentId: string) =>
    apiFetch<EventPaymentStatusResponse>(`${API_V1_URL}/payments/events/${paymentId}/status`),

  // Contact
  sendContactMessage: (data: ContactData) =>
    apiFetch(apiConfig.endpoints.contact, {
      method: "POST",
      body: JSON.stringify(data),
    }),

  // No-CAPTCHA form guard token
  getFormGuardToken: (form: "contact" | "simple-reservation" | "breakfast-reservation") =>
    apiFetch<FormGuardTokenResponse>(`${apiConfig.endpoints.formGuardToken}?form=${encodeURIComponent(form)}`),

  // Newsletter
  subscribeNewsletter: (email: string) =>
    apiFetch(apiConfig.endpoints.newsletter, {
      method: "POST",
      body: JSON.stringify({ email }),
    }),

  // Gallery
  getGalleryImages: () => apiFetch(apiConfig.endpoints.gallery),
};

// Types - aligned with backend response structure
export interface ReservationData {
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  specialRequests?: string;
}

export interface ReservationResponse {
  message: string;
  success: boolean;
  data: {
    _id: string;
    confirmationCode: string;
    name: string;
    email: string;
    date: string;
    time: string;
    endTime: string;
    guests: number;
    status: string;
  };
}

export interface AvailableSlot {
  time: string;
  tables: Array<{
    id: string;
    name: string;
    capacity: number;
    isAvailable: boolean;
    floor?: { name: string; locationType: string };
    row?: { name: string };
  }>;
}

export interface AvailableSlotsResponse {
  message: string;
  success: boolean;
  data: AvailableSlot[];
}

export interface OperatingHours {
  day: string;
  isOpen: boolean;
  openTime: string;
  closeTime: string;
}

export interface ReservationSettingsResponse {
  message: string;
  success: boolean;
  data: {
    operatingHours: OperatingHours[];
    closedDates: string[];
    openDates: string[];
    restaurantClosedDates: Array<{
      date: string;
      reason: string;
    }>;
    reservationDuration: number;
    slotInterval: number;
    maxAdvanceDays: number;
    maxGuestsPerReservation: number;
    minGuestsPerReservation: number;
  };
}

export interface ContactData {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  language?: 'en' | 'nl';
  website?: string;
  guardToken?: string;
  guardStartedAt?: number;
}

// Simple Reservation Types
export interface SimpleReservationData {
  name: string;
  email: string;
  contactNumber: string;
  numberOfGuests: number;
  reservationDate: string;
  reservationTime: string;
  reservationType?: 'regular' | 'christmas';
  website?: string;
  guardToken?: string;
  guardStartedAt?: number;
}

export interface SimpleReservationResponse {
  message: string;
  success: boolean;
  data: {
    _id: string;
    name: string;
    email: string;
    contactNumber: string;
    numberOfGuests: number;
    reservationDate: string;
    reservationTime: string;
    status: 'pending' | 'accepted' | 'rejected' | 'cancelled';
    createdAt: string;
  };
}

export interface OpenDate {
  date: string;
  dayName: string;
  isOpen: boolean;
  closureReason?: string | null;
}

export interface SimpleReservationOpenDatesResponse {
  message: string;
  success: boolean;
  data: OpenDate[];
}

// Breakfast Reservation Types
export interface BreakfastReservationData {
  name: string;
  email: string;
  contactNumber: string;
  numberOfGuests: number;
  reservationDate: string;
  website?: string;
  guardToken?: string;
  guardStartedAt?: number;
}

export interface FormGuardTokenResponse {
  success: boolean;
  data: {
    token: string;
    expiresInMs: number;
  };
}

export interface BreakfastReservationResponse {
  message: string;
  success: boolean;
  data: {
    _id: string;
    name: string;
    email: string;
    contactNumber: string;
    numberOfGuests: number;
    reservationDate: string;
    status: 'pending' | 'accepted' | 'rejected' | 'cancelled';
    createdAt: string;
  };
}

export interface BreakfastSettingsResponse {
  message: string;
  success: boolean;
  data: {
    operatingHours: OperatingHours[];
    closedDates: string[];
    openDates: string[];
    restaurantClosedDates: Array<{
      date: string;
      reason: string;
    }>;
    reservationDuration: number;
    slotInterval: number;
    maxAdvanceDays: number;
    maxGuestsPerReservation: number;
    minGuestsPerReservation: number;
    isActive: boolean;
    paymentMode: 'online' | 'offline' | 'hybrid';
    pricePerPerson: number;
    currency: string;
    offerTitleEn: string;
    offerTitleNl: string;
    offerSubtitleEn: string;
    offerSubtitleNl: string;
    highlightItemsEn: string[];
    highlightItemsNl: string[];
  };
}

export interface BreakfastPaymentInitiateData {
  name: string;
  email: string;
  contactNumber: string;
  numberOfGuests: number;
  reservationDate: string;
  selectedPaymentMode?: 'online' | 'offline';
}

export interface BreakfastPaymentInitiateResponse {
  success: boolean;
  message: string;
  paymentUrl: string;
  paymentId: string;
}

export interface BreakfastPaymentStatusResponse {
  success: boolean;
  status: string;
  isPaid: boolean;
  reservation?: {
    reservationId: string;
    confirmationCode: string;
  };
}

export interface EventSettingsResponse {
  message: string;
  success: boolean;
  data: {
    titleEn: string;
    titleNl: string;
    subtitleEn: string;
    subtitleNl: string;
    descriptionEn: string;
    descriptionNl: string;
    secondaryEventEnabled: boolean;
    secondaryTitleEn: string;
    secondaryTitleNl: string;
    secondarySubtitleEn: string;
    secondarySubtitleNl: string;
    secondaryDescriptionEn: string;
    secondaryDescriptionNl: string;
    secondaryDateLabelEn: string;
    secondaryDateLabelNl: string;
    secondaryTimeEn: string;
    secondaryTimeNl: string;
    secondaryLocationEn: string;
    secondaryLocationNl: string;
    secondaryHost: string;
    secondaryContactPhonePrimary: string;
    secondaryContactPhoneSecondary: string;
    secondaryContactEmail: string;
    secondaryPricePerPerson: number;
    secondaryCurrency: string;
    timeEn: string;
    timeNl: string;
    locationEn: string;
    locationNl: string;
    host: string;
    contactPhonePrimary: string;
    contactPhoneSecondary: string;
    contactEmail: string;
    pricePerPerson: number;
    currency: string;
    eventDay: string;
    maxAdvanceDays: number;
    isActive: boolean;
  };
}

export interface EventReservationPaymentData {
  name: string;
  email: string;
  contactNumber: string;
  numberOfGuests: number;
  reservationDate: string;
  selectedEventKey?: 'primary' | 'secondary';
}

export interface EventPaymentInitiateResponse {
  success: boolean;
  message: string;
  paymentUrl: string;
  paymentId: string;
}

export interface EventPaymentStatusResponse {
  success: boolean;
  status: string;
  isPaid: boolean;
  reservation?: {
    reservationId: string;
    confirmationCode: string;
  };
}

export interface MenuItem {
  _id: string;
  id?: string; // Alias for _id for compatibility
  name: string;
  nameNl?: string;
  description: string;
  descriptionNl?: string;
  price: number;
  category: string;
  menuType?: 'takeaway' | 'dine-in' | 'both';
  image?: string;
  isVegetarian?: boolean;
  isVegan?: boolean;
  isSpicy?: boolean;
  isDoubleSpicy?: boolean;
  isSignature?: boolean;
  isActive?: boolean;
  sortOrder?: number;
  allergens?: string[];
}

export interface MenuCategory {
  _id: string;
  name: string;
  nameNl?: string;
  icon?: string;
  isActive?: boolean;
  sortOrder?: number;
  items: MenuItem[];
}

export interface MenuResponse {
  categories: MenuCategory[];
  updatedAt?: string;
}

export interface GalleryImage {
  id: string;
  url: string;
  alt: string;
  category: "food" | "ambiance" | "events";
}
