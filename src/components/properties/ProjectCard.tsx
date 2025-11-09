
"use client";

import Image from "next/image";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import type { Property } from "@/lib/data";
import { cn } from "@/lib/utils";

type ProjectCardProps = {
  property: Property;
  className?: string;
};

export default function ProjectCard({ property, className }: ProjectCardProps) {
  return (
    <Link href={`/properties/${property.id}`} className="block group">
      <Card className={cn("overflow-hidden transition-all duration-300 ease-smooth hover:shadow-xl hover:-translate-y-1", className)}>
        <div className="relative h-80">
          <Image
            src={property.images[0].url}
            alt={property.images[0].alt}
            fill
            className="object-cover transition-transform duration-300 ease-smooth group-hover:scale-105"
            data-ai-hint={property.images[0].hint}
          />
        </div>
        <CardContent className="p-4 text-left">
          <h3 className="font-headline text-lg font-semibold leading-tight truncate group-hover:text-primary transition-colors">
            {property.title}
          </h3>
          <p className="text-sm text-muted-foreground mt-1 truncate">{property.location.city}</p>
        </CardContent>
      </Card>
    </Link>
  );
}
