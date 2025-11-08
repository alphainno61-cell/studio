import { properties } from "@/lib/data";
import PropertyCard from "@/components/properties/PropertyCard";
import SearchFilters from "@/components/properties/SearchFilters";

export default function PropertiesPage() {
  return (
    <div className="bg-primary/5">
      <section className="py-12 md:py-16 bg-background">
        <div className="container mx-auto px-4 text-center">
            <h1 className="font-headline text-3xl md:text-4xl font-bold">Our Properties</h1>
            <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">Browse our extensive collection of properties. Use the filters below to find exactly what you're looking for.</p>
        </div>
        <SearchFilters />
      </section>
      
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {properties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
             {properties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
