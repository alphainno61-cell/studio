"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { Search } from "lucide-react";

export default function SearchFilters() {
  return (
    <Card className="max-w-4xl mx-auto shadow-lg mt-[25px]">
      <CardContent className="p-4 md:p-6">
        <form className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
          <div className="md:col-span-2">
            <label htmlFor="location" className="block text-sm font-medium text-left mb-2 text-foreground">Location</label>
            <Input id="location" placeholder="e.g. Gulshan, Dhaka" className="bg-card" />
          </div>
          <div>
            <label htmlFor="property-type" className="block text-sm font-medium text-left mb-2 text-foreground">Property Type</label>
            <Select>
              <SelectTrigger id="property-type" className="w-full bg-card">
                <SelectValue placeholder="Any Type" />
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
