
'use client';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import Image from 'next/image';
import Link from 'next/link';

const projects = [
    { id: 1, title: 'Corporate HQ', location: 'Dhaka', imageUrl: 'https://picsum.photos/seed/comm-proj1/600/400', imageHint: 'corporate building' },
    { id: 2, title: 'Shopping Mall', location: 'Chittagong', imageUrl: 'https://picsum.photos/seed/comm-proj2/600/400', imageHint: 'shopping mall' },
    { id: 3, title: 'IT Park', location: 'Sylhet', imageUrl: 'https://picsum.photos/seed/comm-proj3/600/400', imageHint: 'it park' },
    { id: 4, title: 'Business Center', location: 'Dhaka', imageUrl: 'https://picsum.photos/seed/comm-proj4/600/400', imageHint: 'business center' },
];

export default function CommercialBuildingPage() {
  return (
    <div className="bg-background text-foreground">
      <section className="relative h-[40vh] flex items-center justify-center text-center bg-cover bg-center" style={{ backgroundImage: "url('https://picsum.photos/seed/commercial-hero/1920/1080')" }}>
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 container mx-auto px-4 text-white">
          <h1 className="font-headline text-4xl md:text-6xl font-bold">Commercial Buildings</h1>
          <p className="mt-4 text-lg md:text-xl max-w-3xl mx-auto">Innovative and functional commercial spaces designed to foster business growth and success.</p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-headline text-3xl md:text-4xl font-bold">Our Commercial Portfolio</h2>
            <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">Explore our portfolio of state-of-the-art commercial buildings, designed for modern businesses.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <Card key={project.id} className="overflow-hidden group">
                 <Link href={`/properties/${project.id}`}>
                    <div className="relative h-64">
                        <Image
                        src={project.imageUrl}
                        alt={project.title}
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                        data-ai-hint={project.imageHint}
                        />
                    </div>
                    <CardContent className="p-4">
                        <h3 className="font-headline text-xl font-bold group-hover:text-primary transition-colors">{project.title}</h3>
                        <p className="text-muted-foreground text-sm">{project.location}</p>
                    </CardContent>
                </Link>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 text-center bg-primary/5">
        <div className="container mx-auto px-4">
          <h2 className="font-headline text-3xl md:text-4xl font-bold">Find Your Business's Next Home</h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            Looking for the perfect commercial space? Our team can help you find a location that meets your business needs.
          </p>
          <div className="mt-8">
            <Button size="lg" asChild>
              <Link href="/contact">Inquire About Properties</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
