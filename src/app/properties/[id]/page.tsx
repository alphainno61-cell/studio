
'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { notFound, useParams } from 'next/navigation';
import { properties, Property } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogClose, DialogDescription } from '@/components/ui/dialog';
import { Layers, Home, CheckCircle, MapPin, X } from 'lucide-react';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";

type GalleryImage = {
    id: string;
    url: string;
    alt: string;
    hint: string;
};

export default function PropertyDetailPage() {
  const params = useParams();
  const [property, setProperty] = useState<Property | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);

  useEffect(() => {
    const fetchProperty = () => {
      const prop = properties.find((p) => p.id === params.id);
      if (prop) {
        setProperty(prop);
      } else {
        notFound();
      }
      setLoading(false);
    };

    if (params.id) {
      fetchProperty();
    }
  }, [params.id]);

  if (loading) {
    return <div>Loading...</div>; // Or a proper skeleton loader
  }

  if (!property) {
    return notFound();
  }

  const galleryImages = [
    ...property.images.slice(1),
    ...property.images.slice(1),
    ...property.images.slice(1),
    ...property.images.slice(1),
    ...property.images.slice(1),
    ...property.images.slice(1),
    ...property.images.slice(1),
    ...property.images.slice(1),
    ...property.images.slice(1),
    ...property.images.slice(1),
  ].slice(0, 18);

  const mapImageUrl = PlaceHolderImages.find(img => img.id === 'map-image')?.imageUrl || "https://picsum.photos/seed/map/800/600";
  const mapImageAlt = PlaceHolderImages.find(img => img.id === 'map-image')?.description || "Map of property location";
  const mapImageHint = PlaceHolderImages.find(img => img.id === 'map-image')?.imageHint || "city map";

  return (
    <div className="bg-background">
      {/* Hero Section */}
      <section className="relative h-[60vh] w-full">
        <Image
          src={property.images[0].url}
          alt={property.images[0].alt}
          fill
          className="object-cover"
          data-ai-hint={property.images[0].hint}
          priority
        />
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 container mx-auto px-4 h-full flex flex-col justify-center">
          <h1 className="font-headline text-4xl md:text-6xl font-bold text-white">{property.title}</h1>
          <p className="text-xl text-white/80 mt-2 flex items-center gap-2">
            <MapPin className="h-5 w-5" />
            {property.location.address}, {property.location.city}
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12 md:py-16 space-y-12 md:space-y-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
            <div className="relative aspect-[4/3] w-full rounded-lg overflow-hidden shadow-lg">
                <Image
                    src={property.images.length > 1 ? property.images[1].url : property.images[0].url}
                    alt={property.images.length > 1 ? property.images[1].alt : property.images[0].alt}
                    fill
                    className="object-cover"
                    data-ai-hint={property.images.length > 1 ? property.images[1].hint : property.images[0].hint}
                />
            </div>
            <div>
                <h2 className="font-headline text-3xl font-bold">Project Story</h2>
                <p className="mt-4 text-muted-foreground">Discover the inspiration and vision behind this exceptional property. Learn about the architectural design that blends modern aesthetics with functional living, creating a space that is both beautiful and practical. From the initial concept to the final touches, every detail has been thoughtfully crafted to offer an unparalleled living experience. The project emphasizes sustainability and innovation, ensuring a home that is not only luxurious but also environmentally conscious.</p>
                <Button asChild size="lg" className="mt-6">
                    <Link href="/booking">Book a Tour</Link>
                </Button>
            </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
            <div className="md:order-2">
                <div className="relative aspect-[4/3] w-full rounded-lg overflow-hidden shadow-lg">
                    <Image
                        src={property.images.length > 2 ? property.images[2].url : (property.images.length > 1 ? property.images[0].url : property.images[0].url) }
                        alt={property.images.length > 2 ? property.images[2].alt : (property.images.length > 1 ? property.images[0].alt : property.images[0].alt) }
                        fill
                        className="object-cover"
                        data-ai-hint={property.images.length > 2 ? property.images[2].hint : (property.images.length > 1 ? property.images[0].hint : property.images[0].hint) }
                    />
                </div>
            </div>
            <div className="md:order-1">
                <h2 className="font-headline text-3xl font-bold">Luxurious Interiors</h2>
                <p className="mt-4 text-muted-foreground">Step inside to experience interiors that define modern luxury. The open-plan living area is bathed in natural light, creating an inviting atmosphere for both relaxation and entertaining. High-quality materials and finishes are evident throughout, from the sleek flooring to the designer fixtures. The gourmet kitchen is a chef's dream, equipped with state-of-the-art appliances and ample counter space, making it the heart of the home.</p>
                <Button asChild size="lg" className="mt-6">
                    <Link href="/contact">Inquire Now</Link>
                </Button>
            </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
            <div className="relative aspect-[4/3] w-full rounded-lg overflow-hidden shadow-lg">
                <Image
                    src={property.images.length > 1 ? property.images[1].url : property.images[0].url}
                    alt={property.images.length > 1 ? property.images[1].alt : property.images[0].alt}
                    fill
                    className="object-cover"
                    data-ai-hint={property.images.length > 1 ? property.images[1].hint : property.images[0].hint}
                />
            </div>
            <div>
                <h2 className="font-headline text-3xl font-bold">Comfort & Serenity</h2>
                <p className="mt-4 text-muted-foreground">The bedrooms are designed as peaceful sanctuaries, offering generous space and serene views. The master suite features a spa-like ensuite bathroom and a spacious walk-in closet. Each room is a testament to comfort and style, providing a perfect escape from the hustle and bustle of city life. Wake up to beautiful sunrises and enjoy the tranquility that this exceptional property offers, making every day feel like a retreat.</p>
                <Button asChild size="lg" className="mt-6">
                    <Link href="/booking">Book Now</Link>
                </Button>
            </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
            <div className="md:order-2">
                <div className="relative aspect-[4/3] w-full rounded-lg overflow-hidden shadow-lg">
                    <Image
                        src={property.images.length > 2 ? property.images[2].url : (property.images.length > 1 ? property.images[0].url : property.images[0].url) }
                        alt={property.images.length > 2 ? property.images[2].alt : (property.images.length > 1 ? property.images[0].alt : property.images[0].alt) }
                        fill
                        className="object-cover"
                        data-ai-hint={property.images.length > 2 ? property.images[2].hint : (property.images.length > 1 ? property.images[0].hint : property.images[0].hint) }
                    />
                </div>
            </div>
            <div className="md:order-1">
                <h2 className="font-headline text-3xl font-bold">Unmatched Amenities</h2>
                <p className="mt-4 text-muted-foreground">This property boasts a range of world-class amenities designed for your convenience and leisure. Enjoy access to a state-of-the-art fitness center, a sparkling swimming pool, and a dedicated concierge service. The building also features secure underground parking and 24/7 surveillance, ensuring peace of mind. Experience a lifestyle of unparalleled comfort and convenience with everything you need right at your doorstep.</p>
                <Button asChild size="lg" className="mt-6">
                    <Link href="/contact">View Amenities</Link>
                </Button>
            </div>
        </div>

        {/* Project Information Section */}
        <section>
          <h2 className="font-headline text-3xl font-bold text-center mb-8">Project Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="text-xl font-semibold flex items-center gap-3">
                  <Layers className="h-6 w-6 text-primary" />
                  Details
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-center justify-between"><span>Status:</span> <span className="font-medium text-foreground">{property.status}</span></li>
                  <li className="flex items-center justify-between"><span>Type:</span> <span className="font-medium text-foreground">{property.type}</span></li>
                </ul>
              </CardContent>
            </Card>
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="text-xl font-semibold flex items-center gap-3">
                  <Home className="h-6 w-6 text-primary" />
                  Specifications
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-center justify-between"><span>Bedrooms:</span> <span className="font-medium text-foreground">{property.specs.bedrooms}</span></li>
                  <li className="flex items-center justify-between"><span>Bathrooms:</span> <span className="font-medium text-foreground">{property.specs.bathrooms}</span></li>
                  <li className="flex items-center justify-between"><span>Area:</span> <span className="font-medium text-foreground">{property.specs.area.toLocaleString()} sqft</span></li>
                </ul>
              </CardContent>
            </Card>
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="text-xl font-semibold flex items-center gap-3">
                  <CheckCircle className="h-6 w-6 text-primary" />
                  Amenities
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="grid grid-cols-2 gap-2 text-sm text-muted-foreground">
                  {property.amenities.map(amenity => (
                    <li key={amenity} className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>{amenity}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </section>

      </div>
      
      {/* Gallery Section */}
      <section className="py-16 md:py-24 bg-primary/5">
        <div className="container mx-auto px-4">
          <h2 className="font-headline text-3xl font-bold text-center mb-8">Gallery</h2>
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            plugins={[
              Autoplay({
                delay: 3000,
                stopOnInteraction: true,
              }),
            ]}
            className="w-full"
          >
            <CarouselContent>
              {galleryImages.map((image, index) => (
                <CarouselItem key={`${image.id}-${index}`} className="md:basis-1/2 lg:basis-1/3">
                  <div
                    className="relative aspect-video w-full rounded-lg overflow-hidden shadow-lg group cursor-pointer"
                    onClick={() => setSelectedImage(image)}
                  >
                    <Image
                      src={image.url}
                      alt={image.alt}
                      fill
                      className="object-cover transition-transform duration-300 ease-smooth group-hover:scale-105"
                      data-ai-hint={image.hint}
                    />
                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ease-smooth" />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="absolute left-4 top-1/2 -translate-y-1/2 z-10 h-10 w-10 text-white bg-black/50 hover:bg-black/75" />
            <CarouselNext className="absolute right-4 top-1/2 -translate-y-1/2 z-10 h-10 w-10 text-white bg-black/50 hover:bg-black/75" />
            {galleryImages.length === 0 && (
                <p className='text-center col-span-full'>No additional images available.</p>
            )}
          </Carousel>
        </div>
      </section>

      {/* Project Location Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <h2 className="font-headline text-3xl font-bold text-center mb-8 uppercase">Project Location</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
            <div className="relative aspect-video w-full rounded-lg overflow-hidden shadow-lg">
                <Image
                    src={mapImageUrl}
                    alt={mapImageAlt}
                    fill
                    className="object-cover"
                    data-ai-hint={mapImageHint}
                />
            </div>
            <div>
              <div className="flex items-center gap-3 mb-4">
                <MapPin className="h-8 w-8 text-primary" />
                <h3 className="font-headline text-2xl font-bold">Our Location</h3>
              </div>
              <p className="font-medium text-lg text-foreground">{property.location.address}, {property.location.city}</p>
              <p className="mt-2 text-muted-foreground">The property is situated in a prime location, offering easy access to major city landmarks, business hubs, and recreational areas. Enjoy the convenience of nearby shopping centers, schools, and healthcare facilities.</p>
              <Button asChild size="lg" className="mt-6">
                <Link href="#">See map</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Dialog open={!!selectedImage} onOpenChange={() => setSelectedImage(null)}>
        <DialogContent className="max-w-7xl w-[90vw] max-h-[90vh] p-0 bg-transparent border-0 flex flex-col items-center justify-center">
          {selectedImage && (
            <div className="relative">
              <Image
                src={selectedImage.url}
                alt={selectedImage.alt}
                width={1920}
                height={1080}
                className="w-auto h-auto object-contain max-h-[85vh] max-w-[90vw] rounded-lg"
              />
               <DialogClose asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute -top-2 -right-2 bg-background/50 text-white rounded-full hover:bg-background/80 hover:text-foreground"
                  onClick={() => setSelectedImage(null)}
                >
                  <X className="h-6 w-6" />
                </Button>
              </DialogClose>
            </div>
          )}
           {selectedImage && (
            <DialogDescription className="mt-2 text-center text-white bg-black/50 rounded-md px-2 py-1">
              {selectedImage.alt}
            </DialogDescription>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

    