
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
    { id: 1, title: 'Modern Living Room', location: 'Dhaka', imageUrl: 'https://picsum.photos/seed/idesign-proj1/600/400', imageHint: 'living room' },
    { id: 2, title: 'Elegant Bedroom', location: 'Chittagong', imageUrl: 'https://picsum.photos/seed/idesign-proj2/600/400', imageHint: 'elegant bedroom' },
    { id: 3, title: 'Gourmet Kitchen', location: 'Sylhet', imageUrl: 'https://picsum.photos/seed/idesign-proj3/600/400', imageHint: 'gourmet kitchen' },
    { id: 4, title: 'Executive Office', location: 'Dhaka', imageUrl: 'https://picsum.photos/seed/idesign-proj4/600/400', imageHint: 'executive office' },
    { id: 5, title: 'Luxury Bathroom', location: 'Dhaka', imageUrl: 'https://picsum.photos/seed/idesign-proj5/600/400', imageHint: 'luxury bathroom' },
    { id: 6, title: 'Kids Playroom', location: 'Chittagong', imageUrl: 'https://picsum.photos/seed/idesign-proj6/600/400', imageHint: 'kids playroom' },
    { id: 7, title: 'Home Theater', location: 'Sylhet', imageUrl: 'https://picsum.photos/seed/idesign-proj7/600/400', imageHint: 'home theater' },
    { id: 8, 'title': 'Restaurant Interior', location: 'Dhaka', imageUrl: 'https://picsum.photos/seed/idesign-proj8/600/400', imageHint: 'restaurant interior' },
    { id: 9, title: 'Boutique Hotel Room', location: 'Dhaka', imageUrl: 'https://picsum.photos/seed/idesign-proj9/600/400', imageHint: 'hotel room' },
    { id: 10, title: 'Art Studio', location: 'Chittagong', imageUrl: 'https://picsum.photos/seed/idesign-proj10/600/400', imageHint: 'art studio' },
    { id: 11, title: 'Library & Study', location: 'Sylhet', imageUrl: 'https://picsum.photos/seed/idesign-proj11/600/400', imageHint: 'library study' },
    { id: 12, title: 'Cafe & Lounge', location: 'Dhaka', imageUrl: 'https://picsum.photos/seed/idesign-proj12/600/400', imageHint: 'cafe lounge' },
    { id: 13, title: 'Minimalist Apartment', location: 'Dhaka', imageUrl: 'https://picsum.photos/seed/idesign-proj13/600/400', imageHint: 'minimalist apartment' },
];

const ITEMS_PER_PAGE = 12;

export default function InteriorDesignPage() {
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
      <section className="relative h-[40vh] flex items-center justify-center text-center bg-cover bg-center" style={{ backgroundImage: "url('https://picsum.photos/seed/interior-design-hero/1920/1080')" }}>
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 container mx-auto px-4 text-white">
          <h1 className="font-headline text-4xl md:text-6xl font-bold">Interior Design</h1>
          <p className="mt-4 text-lg md:text-xl max-w-3xl mx-auto">Creating beautiful, functional, and personal spaces that tell your story.</p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-headline text-3xl md:text-4xl font-bold">Our Design Portfolio</h2>
            <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">Explore a selection of our interior design projects, showcasing our passion for detail and creativity.</p>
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
          <h2 className="font-headline text-3xl md:text-4xl font-bold">Let's Design Your Space</h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            Our designers are ready to bring your vision to life. Contact us for a personalized design consultation.
          </p>
          <div className="mt-8">
            <Button size="lg" asChild>
              <Link href="/contact">Book a Consultation</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
