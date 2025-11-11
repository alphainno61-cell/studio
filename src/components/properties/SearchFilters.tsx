
"use client";

import { useMemo } from 'react';
import { useFirestore, useDoc } from '@/firebase';
import { doc } from 'firebase/firestore';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { Search } from "lucide-react";
import { Skeleton } from '../ui/skeleton';

export default function SearchFilters() {
  const firestore = useFirestore();
  const filtersDocRef = useMemo(() => {
    if (!firestore) return null;
    return doc(firestore, 'pages', 'filters');
  }, [firestore]);
  const { data: filtersData, isLoading } = useDoc(filtersDocRef);

  const locationLabel = filtersData?.locationLabel || "Location";
  const locationPlaceholder = filtersData?.locationPlaceholder || "e.g. Gulshan, Dhaka";
  const propertyTypeLabel = filtersData?.propertyTypeLabel || "Property Type";
  const propertyTypePlaceholder = filtersData?.propertyTypePlaceholder || "Any Type";

  if (isLoading) {
    return (
        <Card className="max-w-4xl mx-auto shadow-lg mt-12">
            <CardContent className="p-4 md:p-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
                    <div className="md:col-span-2 space-y-2">
                        <Skeleton className="h-5 w-20" />
                        <Skeleton className="h-10 w-full" />
                    </div>
                    <div className="space-y-2">
                        <Skeleton className="h-5 w-28" />
                        <Skeleton className="h-10 w-full" />
                    </div>
                    <div className="flex items-center">
                       <Skeleton className="h-10 w-full" />
                    </div>
                </div>
            </CardContent>
        </Card>
    )
  }

  return (
    <Card className="max-w-4xl mx-auto shadow-lg mt-12">
      <CardContent className="p-4 md:p-6">
        <form className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
          <div className="md:col-span-2">
            <label htmlFor="location" className="block text-sm font-medium text-left mb-2 text-foreground">{locationLabel}</label>
            <Input id="location" placeholder={locationPlaceholder} className="bg-card" />
          </div>
          <div>
            <label htmlFor="property-type" className="block text-sm font-medium text-left mb-2 text-foreground">{propertyTypeLabel}</label>
            <Select>
              <SelectTrigger id="property-type" className="w-full bg-card">
                <SelectValue placeholder={propertyTypePlaceholder} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="apartment">Apartment</SelectItem>
                <SelectItem value="house">House</SelectItem>
                <SelectItem value="condo">Condo</SelectItem>
                <SelectItem value="commercial">Commercial</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-center">
            <Button type="submit" className="w-full">
              <Search className="mr-2 h-4 w-4" />
              Search
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
