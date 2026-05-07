export interface House {
  id: string;
  name: string;
  description: string;
  price: number;
  location: string;
  imageUrl: string;
  images?: string[];
  isAvailable: boolean;
  bedrooms: number;
  bathrooms: number;
  sqft: number;
  amenities: string[];
}

export interface Booking {
  id: string;
  houseId: string;
  userName: string;
  userEmail: string;
  startDate: string;
  endDate: string;
  status: 'pending' | 'confirmed' | 'cancelled';
  totalPrice: number;
  createdAt: string;
}

export interface SiteUser {
  uid: string;
  email: string;
  role: 'admin' | 'customer';
}
