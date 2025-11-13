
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
    { id: 1, title: 'Zen Garden', location: 'Dhaka', imageUrl: 'https://picsum.photos/seed/port-land-proj1/600/400', imageHint: 'zen garden' },
    { id: 2, title: 'Urban Rooftop Farm', location: 'Chittagong', imageUrl: 'https://picsum.photos/seed/port-land-proj2/600/400', imageHint: 'rooftop farm' },
    { id: 3, title: 'Botanical Garden Walkway', location: 'Sylhet', imageUrl: 'https://picsum.photos/seed/port-land-proj3/600/400', imageHint: 'garden walkway' },
    { id: 4, title: 'Luxury Poolside Landscaping', location: 'Dhaka', imageUrl: 'https://picsum.photos/seed/port-land-proj4/600/400', imageHint: 'poolside landscape' },
    { id: 5, title: 'English Cottage Garden', location: 'Dhaka', imageUrl: 'https://picsum.photos/seed/port-land-proj5/600/400', imageHint: 'cottage garden' },
    { id: 6, title: 'Desert Botanical Garden', location: 'Chittagong', imageUrl: 'https://picsum.photos/seed/port-land-proj6/600/400', imageHint: 'desert garden' },
    { id: 7, title: 'Tropical Paradise', location: 'Sylhet', imageUrl: 'https://picsum.photos/seed/port-land-proj7/600/400', imageHint: 'tropical garden' },
    { id: 8, title: 'Modernist Garden', location: 'Dhaka', imageUrl: 'https://picsum.photos/seed/port-land-proj8/600/400', imageHint: 'modernist garden' },
    { id: 9, title: 'Community Allotment', location: 'Dhaka', imageUrl: 'https://picsum.photos/seed/port-land-proj9/600/400', imageHint: 'community garden' },
    { id: 10, title: 'Formal French Garden', location: 'Chittagong', imageUrl: 'https://picsum.photos/seed/port-land-proj10/600/400', imageHint: 'french garden' },
    { id: 11, 'title': 'Mediterranean Courtyard', location: 'Sylhet', imageUrl: 'https://picsum.photos/seed/port-land-proj11/600/400', imageHint: 'mediterranean courtyard' },
    { id: 12, 'title': 'Woodland Garden', location: 'Dhaka', imageUrl: 'https://picsum.photos/seed/port-land-proj12/600/400', imageHint: 'woodland garden' },
    { id: 13, 'title': 'Coastal Garden', location: 'Cox\'s Bazar', imageUrl: 'https://picsum.photos/seed/port-land-proj13/600/400', imageHint: 'coastal garden' },
];

const ITEMS_PER_PAGE = 12;

export default function LandscapingPortfolioPage() {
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
      <section className="relative h-[40vh] flex items-center justify-center text-center bg-cover bg-center" style={{ backgroundImage: "url('https://picsum.photos/seed/land-port-hero/1920/1080')" }}>
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 container mx-auto px-4 text-white">
          <h1 className="font-headline text-4xl md:text-6xl font-bold">Landscaping Portfolio</h1>
          <p className="mt-4 text-lg md:text-xl max-w-3xl mx-auto">Designing stunning and sustainable outdoor environments that enhance life and nature.</p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-headline text-3xl md:text-4xl font-bold">Our Landscaping Showcase</h2>
            <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">Witness how we transform outdoor areas into breathtaking and functional landscapes.</p>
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
          <h2 className="font-headline text-3xl md:text-4xl font-bold">Envision Your Outdoor Space</h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            Let us help you create a beautiful and sustainable landscape. Contact our experts today for a consultation.
          </p>
          <div className="mt-8">
            <Button size="lg" asChild>
              <Link href="/contact">Begin Your Landscaping Project</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
