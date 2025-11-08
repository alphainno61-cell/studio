

import { properties } from "@/lib/data";
import ProjectCard from "@/components/properties/ProjectCard";
import { Button } from "@/components/ui/button";
import HeroSlider from "@/components/properties/HeroSlider";
import Link from "next/link";
import Image from "next/image";

export default function Home() {
  const featuredProperties = properties.slice(0, 8);

  return (
    <>
      <section className="relative h-[60vh] md:h-[80vh] flex items-center justify-center text-white">
        <HeroSlider />
        <div className="relative container mx-auto px-4 text-center">
          <h1 className="font-headline text-4xl md:text-6xl font-bold mb-4">
            Spaceengineering
          </h1>
          <p className="text-lg md:text-xl max-w-3xl mx-auto mb-8">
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

          <div className="text-center mt-16">
            <Button size="lg">Explore More Projects</Button>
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
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div className="rounded-lg overflow-hidden">
              <Image 
                src="https://picsum.photos/seed/poolside/500/350"
                alt="Luxury poolside"
                width={500}
                height={350}
                className="w-full h-auto object-cover"
                data-ai-hint="luxury poolside"
              />
            </div>
            <div className="text-left">
              <h3 className="font-headline text-xl md:text-2xl font-semibold uppercase tracking-wider mb-4">Develop Lifelong Partnerships<br/>With The Spaceengineering Team</h3>
              <p className="text-muted-foreground mb-6 leading-relaxed text-sm">
                Till date, over 5,000 families have chosen our properties. The sale is the beginning of a lifelong partnership between Spaceengineering and its apartment owners. Our apartment owners get lifelong after-sales service, free of cost.
              </p>
              <Button variant="outline">Customer Support</Button>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div className="text-left order-2 md:order-1">
              <h3 className="font-headline text-xl md:text-2xl font-semibold uppercase tracking-wider mb-4">Land Owners Value Our<br/>High Degree of Commitment</h3>
              <p className="text-muted-foreground mb-6 leading-relaxed text-sm">
                Our landowners and apartment buyers have always received their projects on time. So they feel confident in referring us to their friends and relatives. Many of our projects were brought to us by our satisfied clients.
              </p>
            </div>
            <div className="rounded-lg overflow-hidden order-1 md:order-2">
              <Image 
                src="https://picsum.photos/seed/greenbuilding/500/350"
                alt="Modern building with greenery"
                width={500}
                height={350}
                className="w-full h-auto object-cover"
                data-ai-hint="modern building"
              />
            </div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div className="rounded-lg overflow-hidden">
              <Image 
                src="https://picsum.photos/seed/interior/500/350"
                alt="Modern interior design"
                width={500}
                height={350}
                className="w-full h-auto object-cover"
                data-ai-hint="modern interior"
              />
            </div>
            <div className="text-left">
              <h3 className="font-headline text-xl md:text-2xl font-semibold uppercase tracking-wider mb-4">Innovative Design &<br/>Superior Craftsmanship</h3>
              <p className="text-muted-foreground mb-6 leading-relaxed text-sm">
                We take pride in our architectural innovation and the quality of our construction. Each project is a testament to our dedication to creating spaces that are not only beautiful but also functional and enduring.
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="text-left order-2 md:order-1">
              <h3 className="font-headline text-xl md:text-2xl font-semibold uppercase tracking-wider mb-4">A Commitment to<br/>Sustainable Communities</h3>
              <p className="text-muted-foreground mb-6 leading-relaxed text-sm">
                Our vision extends beyond construction. We aim to build sustainable communities with green spaces, eco-friendly materials, and energy-efficient designs, ensuring a better future for generations to come.
              </p>
            </div>
            <div className="rounded-lg overflow-hidden order-1 md:order-2">
              <Image 
                src="https://picsum.photos/seed/community/500/350"
                alt="Green community space"
                width={500}
                height={350}
                className="w-full h-auto object-cover"
                data-ai-hint="green community"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
