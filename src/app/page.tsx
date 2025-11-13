
'use client';

import { useMemo } from 'react';
import { useFirestore, useDoc } from '@/firebase';
import { doc } from 'firebase/firestore';
import { Button } from "@/components/ui/button";
import { properties } from "@/lib/data";
import SearchFilters from "@/components/properties/SearchFilters";
import Link from "next/link";
import PortfolioCard from "@/components/properties/PortfolioCard";
import Image from "next/image";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import { Card, CardContent } from '@/components/ui/card';
import { BookingDialog } from '@/components/shared/BookingDialog';
import { Skeleton } from '@/components/ui/skeleton';

const projectCategories = [
  {
    title: 'Construction',
    location: 'Dhaka',
    href: '/projects/construction',
    imageUrl: 'https://storage.googleapis.com/gcs-public-prod.appspot.com/blobs/2c114f6b-cb79-4d92-9653-e962a71d187b/image.png',
    imageHint: 'construction site building'
  },
  {
    title: 'Developer',
    location: 'Chittagong',
    href: '/projects/developer',
    imageUrl: 'https://picsum.photos/seed/dev-proj1/600/400',
    imageHint: 'modern cityscape development'
  },
  {
    title: 'Interior Installation',
    location: 'Sylhet',
    href: '/projects/interior-installation',
    imageUrl: 'https://picsum.photos/seed/int-proj1/600/400',
    imageHint: 'modern office interior'
  },
  {
    title: 'Landscaping',
    location: 'Dhaka',
    href: '/projects/landscaping',
    imageUrl: 'https://picsum.photos/seed/land-proj1/600/400',
    imageHint: 'serene garden landscape'
  },
  {
    title: 'Commercial Building',
    location: 'Dhaka',
    href: '/portfolio/commercial-building',
    imageUrl: 'https://picsum.photos/seed/comm-proj1/600/400',
    imageHint: 'corporate building'
  },
  {
    title: 'Residential Building',
    location: 'Chittagong',
    href: '/portfolio/residential-building',
    imageUrl: 'https://picsum.photos/seed/resi-proj1/600/400',
    imageHint: 'urban apartment'
  },
  {
    title: 'Religious Building',
    location: 'Sylhet',
    href: '/portfolio/religious-building',
    imageUrl: 'https://picsum.photos/seed/rel-proj1/600/400',
    imageHint: 'grand mosque'
  },
  {
    title: 'Interior Design',
    location: 'Dhaka',
    href: '/portfolio/interior-design',
    imageUrl: 'https://picsum.photos/seed/idesign-proj1/600/400',
    imageHint: 'living room'
  }
];

const defaultHeroSlides = [
    {
      id: 'default-1',
      title: "Space Engineering",
      description: "The perfect property is just a click away. Discover homes, apartments, and commercial spaces with Space Engineering.",
      videoUrl: "https://videos.pexels.com/video-files/8254784/8254784-hd_1920_1080_25fps.mp4",
      imageUrl: "",
    },
    {
      id: 'default-2',
      title: "Innovative Living Spaces",
      description: "Experience the future of urban living with our cutting-edge designs and sustainable architecture.",
      imageUrl: "https://picsum.photos/seed/hero-bg-2/1920/1080",
      videoUrl: "",
    },
    {
      id: 'default-3',
      title: "Your Trust, Our Foundation",
      description: "Building relationships and communities with every project we deliver.",
      imageUrl: "https://picsum.photos/seed/hero-bg-3/1920/1080",
      videoUrl: "",
    },
];


export default function Home() {
  const portfolioProperties = properties.slice(0, 8);
  const portfolioTitles = ["Commercial Building", "Residential Building", "Religious Building", "Interior Design", "Landscaping"];

  const firestore = useFirestore();
  const homeDocRef = useMemo(() => {
    if (!firestore) return null;
    return doc(firestore, 'pages', 'homepage');
  }, [firestore]);
  const { data: homeData, isLoading } = useDoc(homeDocRef);

  const heroSlides = (homeData?.heroSlides && homeData.heroSlides.length > 0) ? homeData.heroSlides : defaultHeroSlides;

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative">
        <Carousel
          opts={{ loop: true }}
          plugins={[
            Autoplay({
              delay: 5000,
              stopOnInteraction: true,
            }),
          ]}
          className="w-full"
        >
          <CarouselContent>
            {isLoading ? (
              <CarouselItem>
                <div className="relative h-[60vh] md:h-[70vh] w-full bg-muted">
                  <Skeleton className="w-full h-full" />
                </div>
              </CarouselItem>
            ) : heroSlides.map((slide: any, index: number) => (
              <CarouselItem key={slide.id || index}>
                <div className="relative h-[60vh] md:h-[70vh] flex items-center justify-center text-center overflow-hidden" >
                   {slide.videoUrl ? (
                    <video
                      key={`${slide.id}-${index}`}
                      src={slide.videoUrl}
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="absolute top-0 left-0 w-full h-full object-cover"
                    />
                  ) : (
                     <div className="absolute top-0 left-0 w-full h-full bg-cover bg-center" style={{ backgroundImage: `url('${slide.imageUrl}')` }}></div>
                  )}
                  <div className="absolute inset-0 bg-black/50" />
                  <div className="relative z-10 container mx-auto px-4 text-white">
                    <h1 className="font-headline text-4xl md:text-6xl font-bold">{slide.title}</h1>
                    <p className="mt-4 text-lg md:text-xl max-w-2xl mx-auto">{slide.description}</p>
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="absolute left-4 top-1/2 -translate-y-1/2 z-10 h-12 w-12 text-white bg-white/20 hover:bg-white/30 border-white/50" />
          <CarouselNext className="absolute right-4 top-1/2 -translate-y-1/2 z-10 h-12 w-12 text-white bg-white/20 hover:bg-white/30 border-white/50" />
        </Carousel>
      </section>

      {/* Search Filters Section */}
      <div className="-mt-16 relative z-20">
          <SearchFilters />
      </div>

      {/* Our Projects Section */}
      <section className="py-16 md:py-24 bg-primary/5">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-headline text-3xl md:text-4xl font-bold">{homeData?.projectsTitle || "Our Projects"}</h2>
            <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">{homeData?.projectsDescription || "Discover our exceptional real estate projects, showcasing our commitment to quality and innovation."}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {projectCategories.map((category) => (
               <Link key={category.href} href={category.href} className="block group">
                <Card className="overflow-hidden transition-all duration-300 ease-smooth hover:shadow-xl hover:-translate-y-1">
                  <div className="relative h-80">
                    <Image
                      src={category.imageUrl}
                      alt={category.title}
                      fill
                      className="object-cover transition-transform duration-300 ease-smooth group-hover:scale-105"
                      data-ai-hint={category.imageHint}
                    />
                  </div>
                  <CardContent className="p-4 text-left">
                    <h3 className="font-headline text-lg font-semibold leading-tight truncate group-hover:text-primary transition-colors">
                      {category.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mt-1 truncate">{category.location}</p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
          <div className="text-center mt-12">
            <Button asChild size="lg">
              <Link href="/projects">View All Properties</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Booking Banner Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="bg-card rounded-lg shadow-lg p-8 md:p-12 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="flex flex-col items-center justify-center text-center">
              <Image
                src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=https://www.facebook.com"
                alt="Facebook QR Code"
                width={200}
                height={200}
                className="rounded-md mb-4"
                data-ai-hint="QR code"
              />
              <h3 className="font-headline text-xl font-semibold">{homeData?.qrTitle || "Join Now"}</h3>
              <p className="text-muted-foreground mt-2">{homeData?.qrDescription || "Scan the QR code to join our official Facebook page and stay updated with our latest projects and offers."}</p>
            </div>
            <div className="text-center md:text-left">
              <h2 className="font-headline text-3xl md:text-4xl font-bold">{homeData?.bookingTitle || "Ready to Find Your Space?"}</h2>
              <p className="text-muted-foreground mt-4 max-w-lg mx-auto md:mx-0">{homeData?.bookingDescription || "Schedule a consultation with one of our expert agents to discuss your real estate needs, or book a viewing for a property you're interested in."}</p>
              <div className="mt-6">
                <BookingDialog>
                  <Button size="lg">Book Now</Button>
                </BookingDialog>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section className="py-16 md:py-24 bg-primary/5">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-headline text-3xl md:text-4xl font-bold">{homeData?.portfolioTitle || "Our Portfolio"}</h2>
            <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">{homeData?.portfolioDescription || "Explore our portfolio of successfully completed and sold properties, a testament to our expertise and client satisfaction."}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {portfolioProperties.map((property, index) => (
              <PortfolioCard key={property.id} property={property} title={portfolioTitles[index % portfolioTitles.length]} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Button asChild size="lg" variant="outline">
              <Link href="/portfolio">View Full Portfolio</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* New Booking Banner */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="bg-card rounded-lg shadow-lg p-8 md:p-12 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-headline text-3xl md:text-4xl font-bold">{homeData?.consultationTitle || "Book a Consultation"}</h2>
              <p className="text-muted-foreground mt-4">
                {homeData?.consultationDescription1 || "Have questions about a property or our services? Fill out the form to schedule a free consultation with one of our real estate experts. We're here to help you every step of the way, from finding the perfect property to navigating the buying process."}
              </p>
              <p className="text-muted-foreground mt-4">
                {homeData?.consultationDescription2 || "Our team is dedicated to providing you with personalized advice and insights to make your real estate journey seamless and successful."}
              </p>
            </div>
            <form className="space-y-4">
              <div>
                <label htmlFor="name" className="sr-only">Name</label>
                <Input id="name" placeholder="Your Name" className="bg-background" />
              </div>
              <div>
                <label htmlFor="email" className="sr-only">Email</label>
                <Input id="email" type="email" placeholder="Your Email" className="bg-background" />
              </div>
              <div>
                <label htmlFor="message" className="sr-only">Message</label>
                <Textarea id="message" placeholder="Your Message or Inquiry" className="bg-background" />
              </div>
              <Button type="submit" className="w-full" size="lg">Book Now</Button>
            </form>
          </div>
        </div>
      </section>

    </div>
  );
}
