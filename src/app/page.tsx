import { properties } from "@/lib/data";
import PropertyCard from "@/components/properties/PropertyCard";
import SearchFilters from "@/components/properties/SearchFilters";
import { Button } from "@/components/ui/button";
import HeroSlider from "@/components/properties/HeroSlider";

export default function Home() {
  const featuredProperties = properties.slice(0, 6);

  return (
    <>
      <section className="relative py-20 md:py-32 text-white">
        <div className="absolute inset-0">
            <HeroSlider />
        </div>
        <div className="relative container mx-auto px-4 text-center">
          <h1 className="font-headline text-4xl md:text-6xl font-bold mb-4">
            Spaceengineering
          </h1>
          <p className="text-lg md:text-xl max-w-3xl mx-auto mb-8">
            Your premier partner in Bangladeshi real estate. Discover exceptional properties and seamless solutions with Spaceengineering.
          </p>
          <div className="mt-20">
            <SearchFilters />
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-headline text-3xl md:text-4xl font-semibold">Featured Properties</h2>
            <p className="text-muted-foreground mt-2">Handpicked properties you might be interested in.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProperties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>

          <div className="text-center mt-16">
            <Button size="lg">Explore More Properties</Button>
          </div>
        </div>
      </section>
    </>
  );
}
