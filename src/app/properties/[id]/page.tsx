

import Image from 'next/image';
import { notFound } from 'next/navigation';
import { properties, Property } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { BedDouble, Bath, Building, AreaChart, Layers, Car, Trees, MapPin, CheckCircle, Mail, Maximize } from 'lucide-react';
import { PropertyMap } from '@/components/properties/PropertyMap';
import { Separator } from '@/components/ui/separator';
import Link from 'next/link';

async function getProperty(id: string): Promise<Property | undefined> {
  return properties.find((p) => p.id === id);
}

export default async function PropertyDetailPage({ params }: { params: { id: string } }) {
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
            <div>
                <div className="relative aspect-video w-full rounded-lg overflow-hidden shadow-lg">
                    <Image
                        src={property.images.length > 1 ? property.images[1].url : property.images[0].url}
                        alt={property.images.length > 1 ? property.images[1].alt : property.images[0].alt}
                        fill
                        className="object-cover"
                        data-ai-hint={property.images.length > 1 ? property.images[1].hint : property.images[0].hint}
                    />
                </div>
            </div>
            <div>
                <h2 className="font-headline text-3xl font-bold">{property.title}</h2>
                <p className="mt-4 text-muted-foreground">{property.description}</p>

                <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 gap-4 text-center">
                  <div className="bg-primary/10 p-4 rounded-lg">
                    <div className="bg-primary/20 h-12 w-12 rounded-md flex items-center justify-center mx-auto">
                      <BedDouble className="w-6 h-6 text-primary"/>
                    </div>
                    <p className="text-sm font-semibold mt-2">{property.specs.bedrooms} Beds</p>
                  </div>
                  <div className="bg-primary/10 p-4 rounded-lg">
                    <div className="bg-primary/20 h-12 w-12 rounded-md flex items-center justify-center mx-auto">
                      <Bath className="w-6 h-6 text-primary"/>
                    </div>
                    <p className="text-sm font-semibold mt-2">{property.specs.bathrooms} Baths</p>
                  </div>
                  <div className="bg-primary/10 p-4 rounded-lg">
                    <div className="bg-primary/20 h-12 w-12 rounded-md flex items-center justify-center mx-auto">
                      <Maximize className="w-6 h-6 text-primary"/>
                    </div>
                    <p className="text-sm font-semibold mt-2">{property.specs.area.toLocaleString()} sqft</p>
                  </div>
                </div>

                <Button asChild size="lg" className="mt-6">
                    <Link href="/booking">Book Now</Link>
                </Button>
            </div>
        </div>
      </div>
    </div>
  );
}
