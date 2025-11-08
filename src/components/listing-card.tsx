
'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { IndianRupee, MapPin, ShieldCheck, Star, Plus } from 'lucide-react';
import type { Listing } from '@/lib/types';
import { Button } from './ui/button';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { cn } from '@/lib/utils';
import React from 'react';

interface ListingCardProps {
  listing: Listing;
  variant?: 'default' | 'hero';
  className?: string;
}

export default function ListingCard({ listing, variant = 'default', className }: ListingCardProps) {
  const [isLoading, setIsLoading] = React.useState(false);

  if (variant === 'hero') {
    return (
        <Card className={cn("w-full aspect-[3/4] overflow-hidden transition-all duration-300 group bg-card/60 backdrop-blur-sm border-white/10 rounded-2xl relative", className)}>
            <Image
                src={listing.imageUrls[0]}
                alt={listing.name}
                fill
                className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105"
                data-ai-hint={listing.imageHints[0] || ''}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
            
            <Button variant="ghost" size="icon" className="absolute top-3 right-3 bg-black/30 text-white hover:bg-black/50 hover:text-white rounded-lg h-8 w-8">
                <Plus className="h-5 w-5" />
            </Button>
            
            <div className="absolute bottom-3 left-3 right-3 p-3 bg-black/50 backdrop-blur-md rounded-xl flex items-center gap-4">
                <div className="flex-grow">
                    <h3 className="font-bold text-white text-sm">{listing.name}</h3>
                    <p className="text-xs text-white/80">{listing.type}</p>
                </div>
                <Button variant="ghost" size="icon" className="bg-white/90 text-black hover:bg-white hover:text-black rounded-lg h-8 w-8 shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                        <path d="M12.0006 18.26L4.94715 22.2082L6.52248 14.2799L0.587891 8.7918L8.61493 7.84006L12.0006 0.5L15.3862 7.84006L23.4132 8.7918L17.4787 14.2799L19.054 22.2082L12.0006 18.26Z"></path>
                    </svg>
                </Button>
            </div>
      </Card>
    );
  }

  return (
    <Card className="w-full overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1 rounded-2xl group border flex flex-col bg-card">
      <div className="aspect-[16/9] relative overflow-hidden">
        <Image
          src={listing.imageUrls[0]}
          alt={`${listing.name} view 1`}
          fill
          className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105"
          data-ai-hint={listing.imageHints[0] || ''}
        />
        {listing.isVerified && (
          <Badge variant="default" className="absolute top-3 right-3 bg-green-400/90 text-card-foreground">
            <ShieldCheck className="w-3 h-3 mr-1" />
            Verified
          </Badge>
        )}
      </div>
      <div className="flex-grow flex flex-col p-4">
        <div className="flex items-center gap-2 mb-3">
            <Badge variant="outline" className="rounded-full py-1">
                <IndianRupee size={12} className="mr-1" />
                {listing.price.toLocaleString('en-IN')}/mo
            </Badge>
            <Badge
                variant={
                  listing.genderPreference === 'Male'
                    ? 'secondary'
                    : listing.genderPreference === 'Female'
                    ? 'destructive'
                    : 'secondary'
                }
                className="rounded-full py-1"
              >
                {listing.genderPreference}
              </Badge>
        </div>
        <h3 className="font-bold text-xl text-foreground font-headline flex-grow">{listing.name}</h3>
        <p className="text-sm text-muted-foreground flex items-center gap-1.5 mt-1">
            <MapPin size={14} /> {listing.location}
        </p>
        <div className="flex justify-between items-center text-xs text-muted-foreground mt-4">
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
              <span className="font-bold text-foreground">{listing.rating.toFixed(1)}</span>
              <span>({listing.reviews} reviews)</span>
            </div>
        </div>
        <div className="pt-4 mt-auto">
          <Link href={`/listings/${listing.id}`} passHref>
            <Button
              onClick={() => setIsLoading(true)}
              loading={isLoading}
              className="w-full rounded-lg"
            >
                More Info
            </Button>
          </Link>
        </div>
      </div>
    </Card>
  );
}
