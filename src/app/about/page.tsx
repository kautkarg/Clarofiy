import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import ClarofiyLogo from '@/components/clarofiy-logo';
import { Separator } from '@/components/ui/separator';

export default function AboutPage() {
    return (
      <>
        <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
          <div className="container flex h-16 items-center px-4 md:px-6">
            <Link href="/" className="flex items-center mr-6">
              <ClarofiyLogo className="h-6 w-auto" />
            </Link>
            <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
              <Link href="/" className="transition-colors hover:text-foreground/80 text-foreground/60">Home</Link>
              <Link href="/listings" className="transition-colors hover:text-foreground/80 text-foreground/60">List Your Hostel</Link>
              <Link href="/search" className="transition-colors hover:text-foreground/80 text-foreground/60">Verified Services</Link>
              <Link href="/about" className="transition-colors hover:text-foreground/80 text-foreground">About</Link>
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
          <div className="container py-12 md:py-24 px-4 md:px-6">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl font-bold font-headline tracking-tighter sm:text-5xl">About Clarofiy</h1>
              <p className="text-muted-foreground mt-4 text-lg">
                Our mission is to bring clarity and trust to the student and young professional accommodation market.
              </p>
            </div>

            <div className="max-w-4xl mx-auto mt-16 space-y-12">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <div>
                        <h2 className="text-3xl font-bold font-headline mb-4">Our Story</h2>
                        <p className="text-muted-foreground text-base leading-relaxed">
                            Clarofiy was born from a simple, yet frustrating experience: finding reliable accommodation as a student. Scams, misleading photos, and fake reviews were everywhere. We knew there had to be a better way. We decided to build a platform where every single listing is manually verified, ensuring what you see is what you get.
                        </p>
                    </div>
                     <Image src="https://images.unsplash.com/photo-1543269865-cbf427effbad?q=80&w=800&auto=format&fit=crop" alt="Team discussing" width={800} height={533} className="rounded-lg shadow-md" data-ai-hint="team discussion" />
                </div>

                 <div className="grid md:grid-cols-2 gap-12 items-center">
                     <Image src="https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=800&auto=format&fit=crop" alt="Verification process" width={800} height={533} className="rounded-lg shadow-md order-last md:order-first" data-ai-hint="verification process"/>
                    <div>
                        <h2 className="text-3xl font-bold font-headline mb-4">What We Do</h2>
                        <p className="text-muted-foreground text-base leading-relaxed">
                           We are more than just a listing site. We are a trust platform. Our team visits properties, verifies amenities, and ensures that all photos are real and up-to-date. We also provide a space for verified residents to leave honest reviews, creating a transparent ecosystem for both tenants and owners. From hostels and PGs to mess and water services, we cover all essential needs.
                        </p>
                    </div>
                </div>
            </div>
          </div>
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
                    <li><Link href="/about" className="text-muted-foreground hover:text-primary">About</Link></li>
                    <li><Link href="#" className="text-muted-foreground hover:text-primary">Terms</Link></li>
                    <li><Link href="#" className="text-muted-foreground hover:text-primary">Privacy</Link></li>
                    <li><Link href="#" className="text-muted-foreground hover:text-primary">FAQ</Link></li>
                </ul>
                </div>
                <div>
                <h3 className="font-semibold mb-4">For Partners</h3>
                <ul className="space-y-2 text-sm">
                    <li><Link href="/listings" className="text-muted-foreground hover:text-primary">List Your Hostel</Link></li>
                    <li><Link href="#" className="text-muted-foreground hover:text-primary">Service Providers</Link></li>
                </ul>
                </div>
                <div>
                <h3 className="font-semibold mb-4">Contact</h3>
                <ul className="space-y-2 text-sm">
                    <li><Link href="#" className="text-muted-foreground hover:text-primary">Contact Us</Link></li>
                    <li><Link href="#" className="text-muted-foreground hover:text-primary">Careers</Link></li>
                </ul>
                </div>
                <div>
                    <h3 className="font-semibold mb-4">Follow Us</h3>
                    {/* Social Icons here */}
                </div>
            </div>
            <Separator className="my-8"/>
            <p className="text-xs text-muted-foreground text-center">
                &copy; {new Date().getFullYear()} Clarofiy. All rights reserved.
            </p>
            </div>
      </footer>
    </>
    );
  }
