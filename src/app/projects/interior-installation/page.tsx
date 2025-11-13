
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
    { id: 1, title: 'Minimalist Office', location: 'Dhaka', imageUrl: 'https://picsum.photos/seed/int-proj1/600/400', imageHint: 'minimalist office' },
    { id: 2, title: 'Modern Home Interior', location: 'Chittagong', imageUrl: 'https://picsum.photos/seed/int-proj2/600/400', imageHint: 'modern interior' },
    { id: 3, title: 'Chic Cafe Design', location: 'Sylhet', imageUrl: 'https://picsum.photos/seed/int-proj3/600/400', imageHint: 'cafe design' },
    { id: 4, title: 'Luxury Hotel Lobby', location: 'Dhaka', imageUrl: 'https://picsum.photos/seed/int-proj4/600/400', imageHint: 'hotel lobby' },
    { id: 5, title: 'Cozy Living Room', location: 'Dhaka', imageUrl: 'https://picsum.photos/seed/int-proj5/600/400', imageHint: 'cozy living room' },
    { id: 6, title: 'Scandinavian Kitchen', location: 'Chittagong', imageUrl: 'https://picsum.photos/seed/int-proj6/600/400', imageHint: 'scandinavian kitchen' },
    { id: 7, title: 'Industrial Loft', location: 'Sylhet', imageUrl: 'https://picsum.photos/seed/int-proj7/600/400', imageHint: 'industrial loft' },
    { id: 8, title: 'Bohemian Bedroom', location: 'Dhaka', imageUrl: 'https://picsum.photos/seed/int-proj8/600/400', imageHint: 'bohemian bedroom' },
    { id: 9, title: 'Retail Boutique', location: 'Dhaka', imageUrl: 'https://picsum.photos/seed/int-proj9/600/400', imageHint: 'retail boutique' },
    { id: 10, title: 'Spa & Wellness Center', location: 'Chittagong', imageUrl: 'https://picsum.photos/seed/int-proj10/600/400', imageHint: 'spa center' },
    { id: 11, title: 'Art Gallery', location: 'Sylhet', imageUrl: 'https://picsum.photos/seed/int-proj11/600/400', imageHint: 'art gallery' },
    { id: 12, 'title': 'Modern Restaurant', location: 'Dhaka', imageUrl: 'https://picsum.photos/seed/int-proj12/600/400', imageHint: 'modern restaurant' },
    { id: 13, 'title': 'Classic Library', location: 'Dhaka', imageUrl: 'https://picsum.photos/seed/int-proj13/600/400', imageHint: 'classic library' },
];

const ITEMS_PER_PAGE = 12;

export default function InteriorInstallationPage() {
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
      <section className="relative h-[40vh] flex items-center justify-center text-center bg-cover bg-center" style={{ backgroundImage: "url('https://picsum.photos/seed/interior-hero/1920/1080')" }}>
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 container mx-auto px-4 text-white">
          <h1 className="font-headline text-4xl md:text-6xl font-bold">Interior Installation</h1>
          <p className="mt-4 text-lg md:text-xl max-w-3xl mx-auto">Transforming spaces with elegance and functionality. Our interior designs create inspiring environments for living and working.</p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-headline text-3xl md:text-4xl font-bold">Our Interior Projects</h2>
            <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">We craft beautiful and functional interiors that reflect your personal style and meet your needs.</p>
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
          <h2 className="font-headline text-3xl md:text-4xl font-bold">Redefine Your Space</h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            Ready for a transformation? Our team of designers is here to help you create the space of your dreams.
          </p>
          <div className="mt-8">
            <Button size="lg" asChild>
              <Link href="/contact">Schedule a Design Consultation</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
