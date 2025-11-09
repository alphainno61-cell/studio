
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { properties, Property } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { BedDouble, Bath, Maximize, CheckCircle, Mail, Phone, MessageSquare, Building, AreaChart, Layers, Warehouse, Car, Trees, MapPin } from 'lucide-react';
import { PropertyMap } from '@/components/properties/PropertyMap';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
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
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          
          {/* Main Content */}
          <div className="lg:col-span-8 space-y-12">
            
            {/* About Section */}
            <div>
              <h2 className="font-headline text-3xl font-bold mb-4">About This Project</h2>
              <p className="text-foreground/80 leading-relaxed">{property.description}</p>
            </div>

            {/* Gallery */}
            {otherImages.length > 0 && (
              <div>
                <h2 className="font-headline text-3xl font-bold mb-4">Gallery</h2>
                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {otherImages.map(image => (
                    <div key={image.id} className="aspect-w-16 aspect-h-9 overflow-hidden rounded-lg">
                      <Image
                        src={image.url}
                        alt={image.alt}
                        fill
                        className="object-cover transition-transform hover:scale-105"
                        data-ai-hint={image.hint}
                      />
                    </div>
                  ))}
                 </div>
              </div>
            )}
            
            {/* Amenities */}
            <div>
              <h2 className="font-headline text-3xl font-bold mb-4">Features & Amenities</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                {property.amenities.map(amenity => (
                  <div key={amenity} className="flex items-center gap-3">
                    <div className="bg-primary/10 p-2 rounded-full">
                        <CheckCircle className="w-5 h-5 text-primary" />
                    </div>
                    <span>{amenity}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Location */}
            <div>
              <h2 className="font-headline text-3xl font-bold mb-4">Location</h2>
               <div className="h-96 rounded-lg overflow-hidden border">
                <PropertyMap properties={[{ position: property.location.position }]} center={property.location.position} zoom={15} />
              </div>
            </div>

          </div>

          {/* Sticky Sidebar */}
          <div className="lg:col-span-4">
            <div className="sticky top-24 space-y-8">
              <Card>
                <CardHeader>
                  <CardTitle className="font-headline text-2xl">At a Glance</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-sm">
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground flex items-center gap-2"><Building className="w-4 h-4"/> Property Type</span>
                    <span className="font-medium">{property.type}</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground flex items-center gap-2"><AreaChart className="w-4 h-4"/> Apartment Size</span>
                    <span className="font-medium">{property.specs.area.toLocaleString()} sqft</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground flex items-center gap-2"><Layers className="w-4 h-4"/> Number of Floors</span>
                    <span className="font-medium">G + 9</span>
                  </div>
                  <Separator />
                   <div className="flex justify-between items-center">
                    <span className="text-muted-foreground flex items-center gap-2"><BedDouble className="w-4 h-4"/> Bedrooms</span>
                    <span className="font-medium">{property.specs.bedrooms}</span>
                  </div>
                   <Separator />
                   <div className="flex justify-between items-center">
                    <span className="text-muted-foreground flex items-center gap-2"><Bath className="w-4 h-4"/> Bathrooms</span>
                    <span className="font-medium">{property.specs.bathrooms}</span>
                  </div>
                   <Separator />
                   <div className="flex justify-between items-center">
                    <span className="text-muted-foreground flex items-center gap-2"><Car className="w-4 h-4"/> Car Parking</span>
                    <span className="font-medium">Available</span>
                  </div>
                  <Separator />
                   <div className="flex justify-between items-center">
                    <span className="text-muted-foreground flex items-center gap-2"><Trees className="w-4 h-4"/> Rooftop Garden</span>
                    <span className="font-medium">Available</span>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="font-headline text-2xl">Schedule a Visit</CardTitle>
                </CardHeader>
                <CardContent>
                  <form className="space-y-4">
                      <Input placeholder="Your Name" />
                      <Input type="email" placeholder="Your Email" />
                      <Textarea placeholder="I'm interested in this property and would like to schedule a visit." />
                      <Button type="submit" className="w-full" size="lg"><Mail className="mr-2 h-4 w-4"/> Send Message</Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

    