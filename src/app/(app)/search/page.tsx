
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Search as SearchIcon, Plus, Filter } from 'lucide-react';
import ListingCard from '@/components/listing-card';
import { listings as allListings } from '@/lib/data';
import ClarofiyLogo from '@/components/clarofiy-logo';
import Image from 'next/image';
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';

export default function SearchPage() {
  const FilterPanel = () => (
    <div className="p-6">
      <ClarofiyLogo className="text-3xl" />
      <p className="text-muted-foreground mt-4 mb-6">Search for your next stay</p>

      <div className="space-y-6">
        <div>
          <Label className="text-sm text-muted-foreground mb-2 block">Location</Label>
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" size="sm" className="rounded-full">Sitabuldi</Button>
            <Button variant="ghost" size="sm" className="rounded-full">Dharampeth</Button>
            <Button variant="ghost" size="sm" className="rounded-full">Sadar</Button>
            <Button variant="ghost" size="sm" className="rounded-full">Ramdaspeth</Button>
            <Button variant="ghost" size="sm" className="rounded-full">Civil Lines</Button>
          </div>
        </div>
        
        <div className="flex items-center justify-center gap-2">
          <Button variant="outline" size="sm" className="rounded-full border-primary bg-primary/10 text-primary">Hostels</Button>
          <Button variant="ghost" size="sm" className="rounded-full">PGs</Button>
          <Button variant="ghost" size="sm" className="rounded-full">Mess</Button>
        </div>

        <div className="relative">
          <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search by name or location" className="pl-9 bg-background/50 h-11 rounded-lg" />
        </div>
      </div>
      <div className='text-center mt-8'>
          <p className='text-sm text-muted-foreground'>Can't find what you're looking for?</p>
          <p className='text-sm text-muted-foreground'>Contact our concierge service.</p>
      </div>
    </div>
  );

  return (
    <div className="relative min-h-[calc(100vh-4rem)]">
        <Image src="https://images.unsplash.com/photo-1502680390469-be75c88b63f1?q=80&w=2070&auto=format&fit=crop" alt="Surfer background" fill className="object-cover z-0" />
        <div className="absolute inset-0 bg-background/80 z-10" />
        <div className="relative z-20 container mx-auto p-4 sm:p-6 lg:p-8">
            <Card className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start bg-card/80 backdrop-blur-lg border-white/10 rounded-2xl shadow-2xl">
                <div className="lg:col-span-8 p-6">
                    <div className="flex justify-end lg:hidden mb-4">
                      <Sheet>
                        <SheetTrigger asChild>
                           <Button variant="outline" size="icon">
                              <Filter className="h-4 w-4" />
                           </Button>
                        </SheetTrigger>
                        <SheetContent>
                            <FilterPanel />
                        </SheetContent>
                      </Sheet>
                    </div>
                    {/* Mobile Grid View */}
                    <div className="grid grid-cols-1 gap-6 lg:hidden">
                      {allListings.map((listing) => (
                        <ListingCard key={listing.id} listing={listing} variant='hero' className="w-full"/>
                      ))}
                    </div>
                    {/* Desktop Grid View */}
                    <div className="hidden lg:grid grid-cols-1 sm:grid-cols-2 gap-6">
                        {allListings.map((listing) => (
                          <ListingCard key={listing.id} listing={listing} variant='hero' />
                        ))}
                    </div>
                </div>
                <div className="hidden lg:block lg:col-span-4 border-l border-white/10">
                    <div className="sticky top-20">
                        <FilterPanel />
                    </div>
                </div>
            </Card>
        </div>
    </div>
  );
}
