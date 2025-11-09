
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { properties, Property } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { BedDouble, Bath, Building, AreaChart, Layers, Car, Trees, MapPin, CheckCircle, Mail } from 'lucide-react';
import { PropertyMap } from '@/components/properties/PropertyMap';
import { Separator } from '@/components/ui/separator';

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
        {/* Content has been removed as per your request */}
      </div>
    </div>
  );
}
