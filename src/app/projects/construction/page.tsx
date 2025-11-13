
'use client';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import Image from 'next/image';
import Link from 'next/link';
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"

const projects = [
    { id: 1, title: 'Modern Villa', location: 'Dhaka', imageUrl: 'https://picsum.photos/seed/con-proj1/600/400', imageHint: 'modern villa' },
    { id: 2, title: 'Luxury Apartment', location: 'Chittagong', imageUrl: 'https://picsum.photos/seed/con-proj2/600/400', imageHint: 'luxury apartment' },
    { id: 3, title: 'Commercial Complex', location: 'Sylhet', imageUrl: 'https://picsum.photos/seed/con-proj3/600/400', imageHint: 'commercial complex' },
    { id: 4, title: 'Residential Tower', location: 'Dhaka', imageUrl: 'https://picsum.photos/seed/con-proj4/600/400', imageHint: 'residential tower' },
    { id: 5, title: 'Another Villa', location: 'Dhaka', imageUrl: 'https://picsum.photos/seed/con-proj5/600/400', imageHint: 'modern villa' },
    { id: 6, title: 'New Apartment', location: 'Chittagong', imageUrl: 'https://picsum.photos/seed/con-proj6/600/400', imageHint: 'luxury apartment' },
    { id: 7, title: 'Business Center', location: 'Sylhet', imageUrl: 'https://picsum.photos/seed/con-proj7/600/400', imageHint: 'commercial complex' },
    { id: 8, title: 'Skyscraper', location: 'Dhaka', imageUrl: 'https://picsum.photos/seed/con-proj8/600/400', imageHint: 'residential tower' },
    { id: 9, title: 'Modern Home', location: 'Dhaka', imageUrl: 'https://picsum.photos/seed/con-proj9/600/400', imageHint: 'modern villa' },
    { id: 10, title: 'Penthouse', location: 'Chittagong', imageUrl: 'https://picsum.photos/seed/con-proj10/600/400', imageHint: 'luxury apartment' },
    { id: 11, title: 'Office Building', location: 'Sylhet', imageUrl: 'https://picsum.photos/seed/con-proj11/600/400', imageHint: 'commercial complex' },
    { id: 12, title: 'Twin Towers', location: 'Dhaka', imageUrl: 'https://picsum.photos/seed/con-proj12/600/400', imageHint: 'residential tower' },
    { id: 13, title: 'Glass Villa', location: 'Dhaka', imageUrl: 'https://picsum.photos/seed/con-proj13/600/400', imageHint: 'modern villa' },
];

const ITEMS_PER_PAGE = 12;

export default function ConstructionPage() {
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = Math.ceil(projects.length / ITEMS_PER_PAGE);
  const currentProjects = projects.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  }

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
            {currentProjects.map((project) => (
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
          <div className="mt-12">
            <Pagination>
              <PaginationContent>
                <PaginationItem>
                  <PaginationPrevious href="#" onClick={(e) => { e.preventDefault(); handlePageChange(Math.max(1, currentPage - 1)); }} />
                </PaginationItem>
                {[...Array(totalPages)].map((_, i) => (
                    <PaginationItem key={i}>
                        <PaginationLink href="#" onClick={(e) => { e.preventDefault(); handlePageChange(i + 1); }} isActive={currentPage === i + 1}>
                        {i + 1}
                        </PaginationLink>
                    </PaginationItem>
                ))}
                <PaginationItem>
                  <PaginationNext href="#" onClick={(e) => { e.preventDefault(); handlePageChange(Math.min(totalPages, currentPage + 1)); }} />
                </PaginationItem>
              </PaginationContent>
            </Pagination>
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
