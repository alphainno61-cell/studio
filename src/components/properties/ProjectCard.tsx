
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
        <Card className={cn("overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1", className)}>
            <div className="relative">
                <Image
                src={property.images[0].url}
                alt={property.images[0].alt}
                width={800}
                height={600}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                data-ai-hint={property.images[0].hint}
                />
            </div>
            <CardContent className="p-4 bg-card">
                <h3 className="font-headline text-lg font-semibold leading-tight mb-1 truncate group-hover:text-primary transition-colors">
                    {property.title}
                </h3>
                <p className="text-muted-foreground text-sm truncate">{property.location.address}, {property.location.city}</p>
            </CardContent>
        </Card>
    </Link>
  );
}
