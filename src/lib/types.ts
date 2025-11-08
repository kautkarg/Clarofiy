export type Amenity =
  | 'wifi'
  | 'laundry'
  | 'ac'
  | 'meals'
  | 'parking'
  | 'power_backup'
  | 'fridge'
  | 'tv'
  | 'housekeeping';

export type Listing = {
  id: string;
  name: string;
  location: string;
  imageUrls: string[];
  imageHints: string[];
  price: number;
  rating: number;
  reviews: number;
  amenities: Amenity[];
  genderPreference: 'Male' | 'Female' | 'Co-ed';
  isVerified: boolean;
  type: 'Hostel' | 'PG';
};
