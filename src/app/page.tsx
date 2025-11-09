
import { Button } from "@/components/ui/button";
import { properties } from "@/lib/data";
import SearchFilters from "@/components/properties/SearchFilters";
import Link from "next/link";
import ProjectCard from "@/components/properties/ProjectCard";
import PortfolioCard from "@/components/properties/PortfolioCard";
import { QrCode } from "lucide-react";

export default function Home() {
  const featuredProperties = properties.slice(0, 8);
  const portfolioProperties = properties.slice(0, 8);
  const recentProjects = properties.slice(4, 7);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[60vh] md:h-[70vh] flex items-center justify-center text-center bg-cover bg-center" style={{ backgroundImage: "url('https://picsum.photos/seed/hero-bg/1920/1080')" }}>
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 container mx-auto px-4 text-white">
          <h1 className="font-headline text-4xl md:text-6xl font-bold">Find Your Dream Space</h1>
          <p className="mt-4 text-lg md:text-xl max-w-2xl mx-auto">The perfect property is just a click away. Discover homes, apartments, and commercial spaces with Space Engineering.</p>
        </div>
      </section>

      {/* Search Filters Section */}
      <div className="-mt-16 relative z-20">
          <SearchFilters />
      </div>

      {/* Our Projects Section */}
      <section className="py-16 md:py-24 bg-primary/5">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-headline text-3xl md:text-4xl font-bold">Our Projects</h2>
            <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">Discover our exceptional real estate projects, showcasing our commitment to quality and innovation.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProperties.map((property) => (
              <ProjectCard key={property.id} property={property} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Button asChild size="lg">
              <Link href="/projects">View All Properties</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Booking Banner Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="bg-card rounded-lg shadow-lg p-8 md:p-12 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="flex flex-col items-center justify-center text-center">
              <QrCode className="w-48 h-48 text-primary mb-4" />
              <h3 className="font-headline text-xl font-semibold">Scan to Book</h3>
              <p className="text-muted-foreground mt-2">Use your phone to scan the QR code and instantly book a viewing or consultation.</p>
            </div>
            <div className="text-center md:text-left">
              <h2 className="font-headline text-3xl md:text-4xl font-bold">Ready to Find Your Space?</h2>
              <p className="text-muted-foreground mt-4 max-w-lg mx-auto md:mx-0">Schedule a consultation with one of our expert agents to discuss your real estate needs, or book a viewing for a property you're interested in.</p>
              <div className="mt-6">
                <Button size="lg" asChild>
                  <Link href="/booking">Book Now</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section className="py-16 md:py-24 bg-primary/5">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-headline text-3xl md:text-4xl font-bold">Our Portfolio</h2>
            <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">Explore our portfolio of successfully completed and sold properties, a testament to our expertise and client satisfaction.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {portfolioProperties.map((property) => (
              <PortfolioCard key={property.id} property={property} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Button asChild size="lg" variant="outline">
              <Link href="/portfolio">View Full Portfolio</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Our Services Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-headline text-3xl md:text-4xl font-bold">Our Services</h2>
            <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">We offer a complete suite of real estate services to meet your needs.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="p-6 border rounded-lg bg-card shadow-sm">
                <h3 className="font-headline text-xl font-semibold mb-2">Property Sales</h3>
                <p className="text-muted-foreground">Connecting buyers with their perfect homes and investments.</p>
            </div>
            <div className="p-6 border rounded-lg bg-card shadow-sm">
                <h3 className="font-headline text-xl font-semibold mb-2">Property Rentals</h3>
                <p className="text-muted-foreground">High-quality rental properties for individuals and families.</p>
            </div>
            <div className="p-6 border rounded-lg bg-card shadow-sm">
                <h3 className="font-headline text-xl font-semibold mb-2">Consulting</h3>
                <p className="text-muted-foreground">Expert advice to help you navigate the real estate market.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Recent Projects Section */}
       <section className="py-16 md:py-24 bg-primary/5">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-headline text-3xl md:text-4xl font-bold">Our Recent Projects</h2>
            <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">Take a look at some of the stunning properties we've recently developed and sold.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {recentProjects.map((property) => (
              <ProjectCard key={property.id} property={property} />
            ))}
          </div>
           <div className="text-center mt-12">
            <Button asChild size="lg" variant="outline">
              <Link href="/projects">Explore All Projects</Link>
            </Button>
          </div>
        </div>
      </section>

    </div>
  );
}
