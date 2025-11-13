
'use client';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import Image from 'next/image';
import Link from 'next/link';

const projects = [
    { id: 1, title: 'Modern Villa', location: 'Dhaka', imageUrl: 'https://picsum.photos/seed/con-proj1/600/400', imageHint: 'modern villa' },
    { id: 2, title: 'Luxury Apartment', location: 'Chittagong', imageUrl: 'https://picsum.photos/seed/con-proj2/600/400', imageHint: 'luxury apartment' },
    { id: 3, title: 'Commercial Complex', location: 'Sylhet', imageUrl: 'https://picsum.photos/seed/con-proj3/600/400', imageHint: 'commercial complex' },
    { id: 4, title: 'Residential Tower', location: 'Dhaka', imageUrl: 'https://picsum.photos/seed/con-proj4/600/400', imageHint: 'residential tower' },
];

export default function ConstructionPage() {
  return (
    <div className="bg-background text-foreground">
      <section className="relative h-[40vh] flex items-center justify-center text-center bg-cover bg-center" style={{ backgroundImage: "url('https://picsum.photos/seed/construction-hero/1920/1080')" }}>
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 container mx-auto px-4 text-white">
          <h1 className="font-headline text-4xl md:text-6xl font-bold">Construction</h1>
          <p className="mt-4 text-lg md:text-xl max-w-3xl mx-auto">Building the future with precision and excellence. Our construction projects are a testament to our commitment to quality and durability.</p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-headline text-3xl md:text-4xl font-bold">Our Construction Projects</h2>
            <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">From residential buildings to commercial complexes, we deliver projects that stand the test of time.</p>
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
          <h2 className="font-headline text-3xl md:text-4xl font-bold">Have a Project in Mind?</h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            Let's build something amazing together. Contact us for a consultation and see how we can bring your vision to life.
          </p>
          <div className="mt-8">
            <Button size="lg" asChild>
              <Link href="/contact">Get in Touch</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
