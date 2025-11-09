

import Image from 'next/image';
import { notFound } from 'next/navigation';
import { properties, Property } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { BedDouble, Bath, Building, AreaChart, Layers, Car, Trees, MapPin, CheckCircle, Mail, Maximize, Home } from 'lucide-react';
import { PropertyMap } from '@/components/properties/PropertyMap';
import { Separator } from '@/components/ui/separator';
import Link from 'next/link';

async function getProperty(id: string): Promise<Property | undefined> {
  return properties.find((p) => p.id === id);
}

export default async function PropertyDetailPage({ params }: { params: { id:string } }) {
  const property = await getProperty(params.id);

  if (!property) {
    notFound();
  }

  const otherImages = property.images.slice(1);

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

      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            <div className="relative aspect-[4/3] w-full rounded-lg overflow-hidden shadow-lg md:w-full">
                <Image
                    src={property.images.length > 1 ? property.images[1].url : property.images[0].url}
                    alt={property.images.length > 1 ? property.images[1].alt : property.images[0].alt}
                    fill
                    className="object-cover"
                    data-ai-hint={property.images.length > 1 ? property.images[1].hint : property.images[0].hint}
                />
            </div>
            <div className="mt-24">
                <div className="flex gap-4 text-center mb-6">
                  <div className="bg-muted p-4 rounded-full">
                    <div className="bg-muted-foreground/10 h-16 w-16 rounded-full flex items-center justify-center mx-auto">
                      <Home className="w-8 h-8 text-primary" strokeWidth={1.5} />
                    </div>
                  </div>
                </div>
                <h2 className="font-headline text-3xl font-bold">{property.title}</h2>
                <p className="mt-4 text-muted-foreground">A stunning and spacious 3-bedroom apartment located in the heart of Gulshan. Enjoy modern amenities, a beautiful city view, and a serene environment. Perfect for families looking for comfort and luxury.</p>

                <Button asChild size="lg" className="mt-6">
                    <Link href="/booking">Book Now</Link>
                </Button>
            </div>
        </div>
      </div>
    </div>
  );
}
