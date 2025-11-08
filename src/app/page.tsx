


import { properties } from "@/lib/data";
import ProjectCard from "@/components/properties/ProjectCard";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";
import PortfolioCard from "@/components/properties/PortfolioCard";

export default function Home() {
  const featuredProperties = properties.slice(0, 8);
  const portfolioProperties = properties.slice(0, 8);

  return (
    <>
      <section className="relative h-[60vh] md:h-[80vh] flex items-center justify-center text-white overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute top-1/2 left-1/2 w-full h-full object-cover -translate-x-1/2 -translate-y-1/2"
        >
          {/* Using a placeholder video. Replace with your own video file. */}
          <source src="https://www.w3schools.com/html/mov_bbb.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative container mx-auto px-4 text-center">
          <h1 className="font-headline text-4xl md:text-6xl font-bold mb-4 text-white drop-shadow-lg">
            Spaceengineering
          </h1>
          <p className="text-lg md:text-xl max-w-3xl mx-auto mb-8 text-white/90 drop-shadow-md">
            Your premier partner in Bangladeshi real estate. Discover exceptional properties and seamless solutions with Spaceengineering.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-headline text-3xl md:text-4xl font-semibold">Our Signature Projects</h2>
            <p className="text-muted-foreground mt-2">Discover the landmark properties that define our commitment to excellence.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProperties.map((property) => (
              <ProjectCard key={property.id} property={property} />
            ))}
          </div>

        </div>
      </section>

      <section className="relative py-20 md:py-32 bg-primary/10">
        <div className="absolute inset-0">
            <Image 
                src="https://picsum.photos/seed/citybg/1920/400" 
                alt="City background" 
                fill 
                className="object-cover"
                data-ai-hint="city background"
            />
            <div className="absolute inset-0 bg-black/60"></div>
        </div>
        <div className="relative container mx-auto px-4 text-center text-white">
          <h2 className="font-headline text-3xl md:text-4xl font-bold">
            Let's Find Your Next Property
          </h2>
          <p className="mt-4 mb-8 text-lg max-w-2xl mx-auto text-white/90">
            Our expert agents are here to guide you through every step of the process, from searching to signing.
          </p>
          <Button size="lg" asChild>
            <Link href="/contact">Get in Touch</Link>
          </Button>
        </div>
      </section>
      
      <section className="py-16 md:py-24 bg-primary/5">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-headline text-3xl md:text-4xl font-semibold">Portfolio</h2>
            <p className="text-muted-foreground mt-2">A glimpse into our commitment to quality and partnership.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {portfolioProperties.map((property) => (
              <PortfolioCard key={property.id} property={property} />
            ))}
          </div>
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-8">
            {portfolioProperties.map((property) => (
              <PortfolioCard key={property.id} property={property} />
            ))}
          </div>
          <div className="text-center mt-16">
            <Button size="lg">Explore More Portfolio</Button>
          </div>
        </div>
      </section>
    </>
  );
}
