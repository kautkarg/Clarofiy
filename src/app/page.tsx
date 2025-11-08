
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import {
  Building,
  BadgeCheck,
  ChevronDown,
  MessageCircle,
  FileSearch,
  Camera,
  Star,
  CookingPot,
  Droplets,
  Search,
  Sparkles,
} from 'lucide-react';
import ClarofiyLogo from '@/components/clarofiy-logo';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { listings } from '@/lib/data';
import ListingCard from '@/components/listing-card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import HeroSearch from '@/components/hero-search';
import { Card, CardContent } from '@/components/ui/card';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Badge } from '@/components/ui/badge';

const trustFeatures = [
  {
    icon: <FileSearch className="h-10 w-10 text-primary" />,
    title: 'Inspected On Ground',
    description: 'Every property is checked for safety and quality.',
  },
  {
    icon: <Camera className="h-10 w-10 text-primary" />,
    title: 'Photos Verified',
    description: 'Authentic feedback and photos you can trust.',
  },
  {
    icon: <BadgeCheck className="h-10 w-10 text-primary" />,
    title: 'Host Approved',
    description: 'Our team physically verifies listings for accuracy.',
  },
];

const categories = [
  { icon: <Building className="h-10 w-10 text-primary" />, title: 'Hostels & PGs' },
  { icon: <CookingPot className="h-10 w-10 text-primary" />, title: 'Verified Mess Services' },
  { icon: <Droplets className="h-10 w-10 text-primary" />, title: 'Water Supply Providers' },
  { icon: <BadgeCheck className="h-10 w-10 text-primary" />, title: 'Reviews from Real Tenants' },
];

const howItWorks = [
  {
    number: '1',
    icon: <Search className="h-8 w-8 text-primary-foreground" />,
    title: 'Search',
    description: 'Find hostels or mess services near you with powerful filters.',
  },
  {
    number: '2',
    icon: <BadgeCheck className="h-8 w-8 text-primary-foreground" />,
    title: 'Verify',
    description: 'Check badges, real photos, and genuine reviews.',
  },
  {
    number: '3',
    icon: <MessageCircle className="h-8 w-8 text-primary-foreground" />,
    title: 'Connect',
    description: 'Contact owners directly or save listings for later.',
  },
];

const testimonials = [
  {
    text: 'Finally a PG platform I can trust! The verified listings saved me so much time and trouble.',
    author: 'Aditi Sharma',
    city: 'Nagpur',
    avatar: 'https://i.pravatar.cc/150?u=aditi',
  },
  {
    text: "Clarofiy's verified listings feature is a game-changer. I found a great place without any of the usual scam worries.",
    author: 'Rohan Mehra',
    city: 'Nagpur',
    avatar: 'https://i.pravatar.cc/150?u=rohan',
  },
  {
    text: 'The mess options listed on Clarofiy made settling into my new city so much easier. The food is great!',
    author: 'Sana Khan',
    city: 'Nagpur',
    avatar: 'https://i.pravatar.cc/150?u=sana',
  },
];

export default function LandingPage() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'clarofiy-hero');

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="sticky top-0 z-50 w-full border-b border-border/20 bg-background/80 backdrop-blur">
        <div className="container flex h-16 items-center px-4 md:px-6">
          <Link href="/" className="flex items-center mr-6">
            <ClarofiyLogo className="h-6 w-auto" />
          </Link>
          <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
            <Link href="/" className="transition-colors hover:text-foreground/80 text-foreground">
              Home
            </Link>
            <Link
              href="/listings"
              className="transition-colors hover:text-foreground/80 text-foreground/60"
            >
              List Your Hostel
            </Link>
            <Link
              href="/search"
              className="transition-colors hover:text-foreground/80 text-foreground/60"
            >
              Verified Services
            </Link>
            <Link href="/about" className="transition-colors hover:text-foreground/80 text-foreground/60">
              About
            </Link>
          </nav>
          <div className="flex flex-1 items-center justify-end space-x-4">
            <nav className="flex items-center space-x-2">
              <Button variant="ghost" asChild>
                <Link href="/login">Login</Link>
              </Button>
              <Button asChild>
                <Link href="/signup">Sign Up</Link>
              </Button>
            </nav>
          </div>
        </div>
      </header>
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative w-full h-[85vh] flex items-center justify-center text-center overflow-hidden">
          <div className="absolute inset-0 -z-10">
            {heroImage && (
              <Image
                src={heroImage.imageUrl}
                alt={heroImage.description}
                fill
                className="object-cover animate-hero-zoom"
                priority
                data-ai-hint={heroImage.imageHint}
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-background/50 to-background/95"></div>
          </div>
          <div className="container px-4 md:px-6 text-foreground animate-heartbeat-in">
            <Badge
              variant="outline"
              className="mb-4 bg-background/30 backdrop-blur-sm border-white/20 text-foreground/80 rounded-full"
            >
              <Sparkles className="h-3 w-3 mr-2 text-primary" />
              Hand-picked, inspected hostels and PGs
            </Badge>
             <h1 className="text-5xl md:text-7xl font-bold tracking-tight font-headline text-foreground/90">
              Your Stay, <span className="text-primary">Clarified.</span>
            </h1>
            <p className="mt-4 text-lg md:text-xl max-w-3xl mx-auto text-foreground/70">
              Discover Curated Stays. Inspected and approved by Clarofiy.
            </p>
            <div className="w-full max-w-4xl mx-auto mt-12">
              <HeroSearch />
            </div>
          </div>
        </section>

        {/* Featured Hostels */}
        <section id="featured" className="w-full py-16 md:py-24">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0 text-center md:text-left mb-12">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl font-headline">
                  Explore Verified Hostels & PGs in Your City
                </h2>
                <p className="text-muted-foreground">Fresh listings added daily.</p>
              </div>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" className="min-w-[150px] justify-between rounded-full">
                    Nagpur <ChevronDown className="ml-2 h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuItem>Sitabuldi</DropdownMenuItem>
                  <DropdownMenuItem>Dharampeth</DropdownMenuItem>
                  <DropdownMenuItem>Sadar</DropdownMenuItem>
                  <DropdownMenuItem>Ramdaspeth</DropdownMenuItem>
                  <DropdownMenuItem>Civil Lines</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {listings.slice(0, 3).map((listing) => (
                <ListingCard key={listing.id} listing={listing} />
              ))}
            </div>
            <div className="text-center mt-12">
              <Button size="lg" asChild className="rounded-full px-8">
                <Link href="/search">View More</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Categories Section */}
        <section className="w-full py-16 md:py-24 bg-card">
          <div className="container px-4 md:px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl font-headline">
                Everything You Need — In One Place
              </h2>
              <p className="max-w-2xl mx-auto mt-4 text-muted-foreground">
                From comfortable stays to delicious meals, we've got you covered.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {categories.map((category) => (
                <Card
                  key={category.title}
                  className="text-center p-6 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 rounded-xl bg-background"
                >
                  <div className="flex justify-center items-center mb-4 bg-primary/10 rounded-full w-20 h-20 mx-auto">
                    {category.icon}
                  </div>
                  <h3 className="font-bold text-lg">{category.title}</h3>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="w-full py-16 md:py-24">
          <div className="container px-4 md:px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl font-headline">
                Loved by Students and Professionals
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <Card key={index} className="p-6 rounded-xl border-2 bg-background">
                  <CardContent className="p-0">
                    <div className="flex items-center gap-4">
                      <Avatar className="w-12 h-12">
                        <AvatarImage src={testimonial.avatar} alt={testimonial.author} />
                        <AvatarFallback>{testimonial.author.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-semibold text-base">{testimonial.author}</p>
                        <p className="text-sm text-muted-foreground">{testimonial.city}</p>
                      </div>
                      <div className="flex ml-auto">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                        ))}
                      </div>
                    </div>
                    <p className="mt-4 text-muted-foreground text-base italic">
                      "{testimonial.text}"
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="w-full py-20 bg-primary text-primary-foreground">
          <div className="container text-center px-4 md:px-6">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl font-headline">
              Start Your Journey to a Verified Stay!
            </h2>
            <p className="max-w-xl mx-auto mt-4 text-primary-foreground/80">
              Join 10,000+ students and professionals already using Clarofiy to find their perfect
              place.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
              <Button size="lg" variant="secondary" asChild className="rounded-full px-8">
                <Link href="/search">Explore Now</Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="bg-transparent text-primary-foreground border-primary-foreground hover:bg-primary-foreground hover:text-primary rounded-full px-8"
                asChild
              >
                <Link href="/listings">List Your Property</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <footer className="bg-card border-t">
        <div className="container py-12 px-4 md:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-8">
            <div className="col-span-full sm:col-span-2 md:col-span-2 lg:col-span-1">
              <ClarofiyLogo className="h-7 w-auto mb-4" />
              <p className="text-sm text-muted-foreground">Verified stays. Trusted experience.</p>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href="/about" className="text-muted-foreground hover:text-primary">
                    About
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-muted-foreground hover:text-primary">
                    Terms
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-muted-foreground hover:text-primary">
                    Privacy
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-muted-foreground hover:text-primary">
                    FAQ
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">For Partners</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href="/listings" className="text-muted-foreground hover:text-primary">
                    List Your Hostel
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-muted-foreground hover:text-primary">
                    Service Providers
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Contact</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href="#" className="text-muted-foreground hover:text-primary">
                    Contact Us
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-muted-foreground hover:text-primary">
                    Careers
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Follow Us</h3>
              {/* Social Icons here */}
            </div>
          </div>
          <Separator className="my-8" />
          <p className="text-xs text-muted-foreground text-center">
            &copy; {new Date().getFullYear()} Clarofiy. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
