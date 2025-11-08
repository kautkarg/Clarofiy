
'use client';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Search, ShieldCheck } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import Image from 'next/image';

const services = [
  {
    id: 1,
    title: 'Homemade Tiffin',
    provider: 'Rohan M.',
    providerAvatar: 'https://i.pravatar.cc/150?u=rohan',
    category: 'Meals',
    description: 'Delicious and healthy homemade meals delivered to your doorstep.',
    price: 2500,
    priceUnit: 'month',
    imageUrl: 'https://picsum.photos/seed/10/600/400',
    imageHint: 'homemade food',
    isVerified: true,
  },
  {
    id: 2,
    title: 'Wash & Fold Laundry',
    provider: 'Priya S.',
    providerAvatar: 'https://i.pravatar.cc/150?u=priya',
    category: 'Laundry',
    description: 'Quick and reliable laundry service with pickup and delivery.',
    price: 50,
    priceUnit: 'kg',
    imageUrl: 'https://picsum.photos/seed/11/600/400',
    imageHint: 'laundry service',
    isVerified: true,
  },
  {
    id: 3,
    title: 'Math & Physics Tutoring',
    provider: 'Mr. Verma',
    providerAvatar: 'https://i.pravatar.cc/150?u=verma',
    category: 'Tutoring',
    description: 'Expert tutoring for Class 11-12 students. Exam prep specialist.',
    price: 500,
    priceUnit: 'hour',
    imageUrl: 'https://picsum.photos/seed/12/600/400',
    imageHint: 'tutoring session',
    isVerified: false,
  },
  {
    id: 4,
    title: 'Daily College Commute',
    provider: 'Suresh K.',
    providerAvatar: 'https://i.pravatar.cc/150?u=suresh',
    category: 'Transport',
    description: 'Safe and punctual daily transport to and from major colleges.',
    price: 1800,
    priceUnit: 'month',
    imageUrl: 'https://picsum.photos/seed/13/600/400',
    imageHint: 'car commute',
    isVerified: true,
  },
  {
    id: 5,
    title: 'Weekend Organic Meals',
    provider: "Asha's Kitchen",
    providerAvatar: 'https://i.pravatar.cc/150?u=asha',
    category: 'Meals',
    description: 'Special organic and healthy meals, only on weekends.',
    price: 800,
    priceUnit: 'weekend',
    imageUrl: 'https://picsum.photos/seed/14/600/400',
    imageHint: 'organic food',
    isVerified: true,
  },
  {
    id: 6,
    title: 'Express Ironing Service',
    provider: 'InstaPress',
    providerAvatar: 'https://i.pravatar.cc/150?u=instapress',
    category: 'Laundry',
    description: 'Get your clothes professionally ironed within hours.',
    price: 10,
    priceUnit: 'item',
    imageUrl: 'https://picsum.photos/seed/15/600/400',
    imageHint: 'ironing clothes',
    isVerified: false,
  },
];


export default function ServicesPage() {
  return (
    <div className="flex flex-col h-full">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold font-headline tracking-tighter sm:text-5xl">
          Services Marketplace
        </h1>
        <p className="max-w-2xl mx-auto mt-4 text-muted-foreground">
          Find services offered by the community or list your own.
        </p>
      </div>

      <Tabs defaultValue="browse" className="flex flex-col flex-grow">
        <TabsList className="grid w-full grid-cols-2 max-w-lg mx-auto shrink-0">
          <TabsTrigger value="browse">Browse Services</TabsTrigger>
          <TabsTrigger value="request">Request a Service</TabsTrigger>
        </TabsList>
        <TabsContent value="browse" className="mt-6 flex flex-col flex-grow">
          <div className="shrink-0">
            <div className="flex flex-col md:flex-row gap-4 mb-6">
              <div className="relative w-full md:flex-grow">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search services..." className="pl-9" />
              </div>
              <Select>
                <SelectTrigger className="w-full md:w-[200px]">
                  <SelectValue placeholder="All Categories" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="laundry">Laundry</SelectItem>
                  <SelectItem value="meals">Meals</SelectItem>
                  <SelectItem value="tutoring">Tutoring</SelectItem>
                  <SelectItem value="transport">Transport</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <ScrollArea className="flex-grow">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pr-6">
              {services.map((service) => (
                <Card key={service.id} className="overflow-hidden flex flex-col">
                  <div className="aspect-video bg-muted relative">
                    <Image src={service.imageUrl} fill className="object-cover w-full h-full" alt={service.title} data-ai-hint={service.imageHint} />
                    <Badge className="absolute top-2 right-2" variant="secondary">{service.category}</Badge>
                  </div>
                  <CardHeader>
                    <CardTitle className="text-xl">{service.title}</CardTitle>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground pt-1">
                      <Image src={service.providerAvatar} alt={service.provider} width={24} height={24} className="w-6 h-6 rounded-full" />
                      <span>By {service.provider}</span>
                      {service.isVerified && <ShieldCheck className="w-4 h-4 text-green-500" />}
                    </div>
                  </CardHeader>
                  <CardContent className="flex-grow">
                    <p className="text-muted-foreground text-sm mb-4">{service.description}</p>
                  </CardContent>
                  <CardFooter className="flex justify-between items-center mt-auto">
                    <p className="font-bold text-lg text-primary">₹{service.price}/{service.priceUnit}</p>
                    <Button variant="outline">View Details</Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </ScrollArea>
        </TabsContent>
        <TabsContent value="request" className="mt-6">
          <Card className="max-w-2xl mx-auto">
            <CardHeader>
              <CardTitle>Request a Service</CardTitle>
              <CardDescription>
                Can't find what you need? Post a request and let the community help you.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="request-title">Request Title</Label>
                <Input
                  id="request-title"
                  placeholder="e.g., 'Need Python tutor for exam prep'"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="request-category">Category</Label>
                 <Select>
                  <SelectTrigger id="request-category">
                    <SelectValue placeholder="Select a category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="laundry">Laundry</SelectItem>
                    <SelectItem value="meals">Meals</SelectItem>
                    <SelectItem value="tutoring">Tutoring</SelectItem>
                    <SelectItem value="transport">Transport</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="request-description">Detailed Description</Label>
                <Textarea
                  id="request-description"
                  placeholder="Describe your requirements, preferred time, location, etc."
                />
              </div>
            </CardContent>
            <CardFooter>
              <Button className="w-full">Submit Request</Button>
            </CardFooter>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
