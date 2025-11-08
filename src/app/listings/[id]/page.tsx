
import { listings } from '@/lib/data';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  IndianRupee,
  MapPin,
  ShieldCheck,
  Star,
  Wifi,
  Utensils,
  ParkingCircle,
} from 'lucide-react';
import type { Amenity } from '@/lib/types';

const amenityIcons: { [key in Amenity]: React.ReactNode } = {
  wifi: <Wifi size={16} />,
  meals: <Utensils size={16} />,
  parking: <ParkingCircle size={16} />,
  laundry: (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M7 20a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2v-2H7v2Z" />
      <path d="M5 6.2c0-1.2 1-2.2 2.2-2.2h9.6c1.2 0 2.2 1 2.2 2.2V18H5V6.2Z" />
      <path d="M12 12a3 3 0 0 0-3 3" />
      <path d="M12 9a3 3 0 0 1 3 3" />
    </svg>
  ),
  ac: (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 3a6 6 0 0 0-6 6v6a6 6 0 0 0 6 6h0a6 6 0 0 0 6-6V9a6 6 0 0 0-6-6Z" />
      <path d="M12 4v4" />
      <path d="m9 7 3 3" />
      <path d="m15 7-3 3" />
      <path d="M12 17a3 3 0 0 1-3-3" />
      <path d="m9 14 3-3" />
      <path d="m15 14-3-3" />
    </svg>
  ),
  power_backup: (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M8 7H6a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2" />
      <path d="M18 9h-2a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2Z" />
      <path d="M7 15h11" />
      <path d="M12 15v6" />
    </svg>
  ),
  fridge: (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 6a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6Z" />
      <path d="M5 10h14" />
      <path d="M8 4v2" />
    </svg>
  ),
  tv: (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect width="20" height="15" x="2" y="7" rx="2" ry="2" />
      <polyline points="17 2 12 7 7 2" />
    </svg>
  ),
  housekeeping: (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m2 21 4-4" />
      <path d="M17 8 8 17" />
      <path d="M20 21H3v-3l12-12 3 3L6 21" />
      <path d="m18 6 3-3-3-3-3 3" />
    </svg>
  ),
};

const amenityLabels: { [key in Amenity]: string } = {
  wifi: 'Wi-Fi',
  meals: 'Food',
  parking: 'Parking',
  laundry: 'Laundry',
  ac: 'A/C',
  power_backup: 'Power Backup',
  fridge: 'Fridge',
  tv: 'TV',
  housekeeping: 'Housekeeping',
};

export default function ListingDetailsPage({ params }: { params: { id: string } }) {
  const listing = listings.find((l) => l.id === params.id);

  if (!listing) {
    notFound();
  }

  return (
    <div className="container mx-auto py-12 px-4 md:px-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl mb-4">
            <Image
              src={listing.imageUrls[0]}
              alt={listing.name}
              fill
              className="object-cover"
            />
          </div>
          <div className="grid grid-cols-3 gap-2">
            {listing.imageUrls.slice(1).map((url, i) => (
              <div key={i} className="relative aspect-video w-full overflow-hidden rounded-lg">
                <Image src={url} alt={`${listing.name} view ${i + 2}`} fill className="object-cover" />
              </div>
            ))}
          </div>
        </div>
        <div>
          <Card>
            <CardHeader>
              <CardTitle className='font-headline text-3xl'>{listing.name}</CardTitle>
              <p className="text-muted-foreground flex items-center gap-1.5 pt-2">
                <MapPin size={14} /> {listing.location}
              </p>
            </CardHeader>
            <CardContent>
                <div className="flex justify-between items-center text-sm mb-4">
                    <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                        <span className="font-bold text-foreground">{listing.rating.toFixed(1)}</span>
                        <span>({listing.reviews} reviews)</span>
                    </div>
                     {listing.isVerified && (
                        <Badge variant="default" className="bg-green-400/90 text-card-foreground">
                        <ShieldCheck className="w-3 h-3 mr-1" />
                        Verified
                        </Badge>
                    )}
                </div>
                <p className="font-bold text-2xl text-primary flex items-center mb-6">
                    <IndianRupee size={22} className="mr-1"/>
                    {listing.price.toLocaleString('en-IN')}
                    <span className="text-sm text-muted-foreground font-normal ml-1">/month</span>
                </p>
                <h3 className="font-semibold mb-3">Amenities</h3>
                <div className="flex flex-wrap gap-2">
                    {listing.amenities.map(amenity => (
                        <Badge key={amenity} variant="secondary" className="font-normal">
                            {amenityIcons[amenity]}
                            <span className="ml-2">{amenityLabels[amenity]}</span>
                        </Badge>
                    ))}
                </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
