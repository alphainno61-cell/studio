"use client";

import Image from "next/image";
import Link from "next/link";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Heart, BedDouble, Bath, Car, Maximize } from "lucide-react";
import type { Property } from "@/lib/data";
import { cn } from "@/lib/utils";

type PropertyCardProps = {
  property: Property;
  className?: string;
};

export default function PropertyCard({ property, className }: PropertyCardProps) {
  return (
    <Card className={cn("overflow-hidden flex flex-col group transition-all duration-300 ease-smooth hover:shadow-xl hover:-translate-y-1", className)}>
      <CardHeader className="p-0 relative">
        <Link href={`/properties/${property.id}`} className="block">
            <Image
            src={property.images[0].url}
            alt={property.images[0].alt}
            width={800}
            height={600}
            className="w-full h-56 object-cover transition-transform duration-300 ease-smooth group-hover:scale-105"
            data-ai-hint={property.images[0].hint}
            />
        </Link>
        <div className="absolute top-4 left-4 flex gap-2">
            <Badge variant={property.status === 'For Sale' ? 'default' : 'secondary'} className="bg-primary/80 text-primary-foreground backdrop-blur-sm">
                {property.status}
            </Badge>
        </div>
        <Button size="icon" variant="ghost" className="absolute top-4 right-4 bg-white/80 hover:bg-white rounded-full text-muted-foreground hover:text-destructive">
            <Heart className="w-5 h-5" />
            <span className="sr-only">Save property</span>
        </Button>
      </CardHeader>
      <CardContent className="pt-6 flex-1 flex flex-col">
        <Link href={`/properties/${property.id}`} className="block">
            <CardTitle className="font-headline text-xl leading-tight mb-2 truncate group-hover:text-primary transition-colors">
                {property.title}
            </CardTitle>
        </Link>
        <p className="text-muted-foreground text-sm truncate">{property.location.address}, {property.location.city}</p>
        
        <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm text-muted-foreground">
            <div className="flex items-center gap-1.5" title="Bedrooms">
                <BedDouble className="w-4 h-4 text-primary"/>
                <span>{property.specs.bedrooms} Beds</span>
            </div>
            <div className="flex items-center gap-1.5" title="Bathrooms">
                <Bath className="w-4 h-4 text-primary"/>
                <span>{property.specs.bathrooms} Baths</span>
            </div>
            <div className="flex items-center gap-1.5" title="Area">
                <Maximize className="w-4 h-4 text-primary"/>
                <span>{property.specs.area.toLocaleString()} sqft</span>
            </div>
        </div>

        <div className="mt-auto pt-4">
            <p className="font-headline text-2xl font-bold text-primary">
                BDT {property.price.toLocaleString()}
                {property.status === 'For Rent' && <span className="text-sm font-normal text-muted-foreground">/month</span>}
            </p>
        </div>
      </CardContent>
    </Card>
  );
}
