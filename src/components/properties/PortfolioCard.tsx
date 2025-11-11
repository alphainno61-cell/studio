"use client";

import Image from "next/image";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import type { Property } from "@/lib/data";
import { cn } from "@/lib/utils";

type PortfolioCardProps = {
  property: Property;
  title: string;
  className?: string;
};

export default function PortfolioCard({ property, title, className }: PortfolioCardProps) {
  return (
    <Link href={`/properties/${property.id}`} className="block group">
      <Card className={cn("overflow-hidden transition-all duration-300 ease-smooth hover:shadow-xl hover:-translate-y-1", className)}>
        <div className="relative h-96">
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
            {title}
          </h3>
        </CardContent>
      </Card>
    </Link>
  );
}
