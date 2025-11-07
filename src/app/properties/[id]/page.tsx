import Image from 'next/image';
import { notFound } from 'next/navigation';
import { properties, Property } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { BedDouble, Bath, Maximize, CheckCircle, Mail, Phone, MessageSquare } from 'lucide-react';
import { PropertyMap } from '@/components/properties/PropertyMap';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";

async function getProperty(id: string): Promise<Property | undefined> {
  return properties.find((p) => p.id === id);
}

export default async function PropertyDetailPage({ params }: { params: { id: string } }) {
  const property = await getProperty(params.id);

  if (!property) {
    notFound();
  }

  return (
    <div className="bg-background">
      <div className="container mx-auto px-4 py-8 md:py-12">
        {/* Header */}
        <div className="mb-8">
          <h1 className="font-headline text-3xl md:text-4xl font-bold mb-2">{property.title}</h1>
          <p className="text-muted-foreground">{property.location.address}, {property.location.city}</p>
        </div>

        {/* Image Gallery */}
        <Carousel className="w-full mb-8" opts={{ loop: true }}>
          <CarouselContent>
            {property.images.map((image) => (
              <CarouselItem key={image.id}>
                <div className="aspect-w-16 aspect-h-9">
                  <Image
                    src={image.url}
                    alt={image.alt}
                    fill
                    className="object-cover rounded-lg"
                    data-ai-hint={image.hint}
                  />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="left-4" />
          <CarouselNext className="right-4" />
        </Carousel>

        {/* Main content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            {/* Specs and Price */}
            <Card>
              <CardContent className="p-6 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-lg">
                  <BedDouble className="w-6 h-6 text-primary"/>
                  <span>{property.specs.bedrooms} Beds</span>
                </div>
                <div className="flex items-center gap-2 text-lg">
                  <Bath className="w-6 h-6 text-primary"/>
                  <span>{property.specs.bathrooms} Baths</span>
                </div>
                <div className="flex items-center gap-2 text-lg">
                  <Maximize className="w-6 h-6 text-primary"/>
                  <span>{property.specs.area.toLocaleString()} sqft</span>
                </div>
                <div className="text-right">
                    <p className="font-headline text-3xl font-bold text-primary">
                        BDT {property.price.toLocaleString()}
                    </p>
                    {property.status === 'For Rent' && <p className="text-sm font-normal text-muted-foreground">/month</p>}
                </div>
              </CardContent>
            </Card>

            {/* Description */}
            <Card>
              <CardHeader><CardTitle className="font-headline">Description</CardTitle></CardHeader>
              <CardContent>
                <p className="text-foreground/80 leading-relaxed">{property.description}</p>
              </CardContent>
            </Card>

            {/* Amenities */}
            <Card>
              <CardHeader><CardTitle className="font-headline">Amenities</CardTitle></CardHeader>
              <CardContent>
                <ul className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {property.amenities.map(amenity => (
                    <li key={amenity} className="flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-green-500" />
                      <span>{amenity}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Map */}
            <Card>
              <CardHeader><CardTitle className="font-headline">Location</CardTitle></CardHeader>
              <CardContent>
                <div className="h-96">
                  <PropertyMap properties={[{ position: property.location.position }]} center={property.location.position} zoom={15} />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Agent/Contact Card */}
          <div className="lg:col-span-1 space-y-8">
            <Card className="sticky top-24">
              <CardHeader className="text-center">
                <Avatar className="w-24 h-24 mx-auto mb-4 border-4 border-primary">
                  <AvatarImage src={property.agent.avatarUrl} alt={property.agent.name} />
                  <AvatarFallback>{property.agent.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <CardTitle className="font-headline">{property.agent.name}</CardTitle>
                <p className="text-muted-foreground">Property Agent</p>
              </CardHeader>
              <CardContent className="space-y-4">
                 <Button className="w-full" size="lg"><Phone className="mr-2 h-4 w-4"/> Call Agent</Button>
                <form className="space-y-4">
                    <p className="text-center font-semibold flex items-center justify-center gap-2"><MessageSquare className="w-4 h-4"/> Or send a message</p>
                    <Input placeholder="Your Name" />
                    <Input type="email" placeholder="Your Email" />
                    <Textarea placeholder="I'm interested in this property..." />
                    <Button type="submit" className="w-full"><Mail className="mr-2 h-4 w-4"/> Send Message</Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
