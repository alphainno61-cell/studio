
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
    { id: 1, title: 'Serene Garden', location: 'Dhaka', imageUrl: 'https://picsum.photos/seed/land-proj1/600/400', imageHint: 'serene garden' },
    { id: 2, title: 'Rooftop Oasis', location: 'Chittagong', imageUrl: 'https://picsum.photos/seed/land-proj2/600/400', imageHint: 'rooftop garden' },
    { id: 3, title: 'Public Park Design', location: 'Sylhet', imageUrl: 'https://picsum.photos/seed/land-proj3/600/400', imageHint: 'park design' },
    { id: 4, title: 'Resort Landscaping', location: 'Dhaka', imageUrl: 'https://picsum.photos/seed/land-proj4/600/400', imageHint: 'resort landscape' },
    { id: 5, title: 'Courtyard Garden', location: 'Dhaka', imageUrl: 'https://picsum.photos/seed/land-proj5/600/400', imageHint: 'courtyard garden' },
    { id: 6, title: 'Botanical Garden', location: 'Chittagong', imageUrl: 'https://picsum.photos/seed/land-proj6/600/400', imageHint: 'botanical garden' },
    { id: 7, title: 'Lakefront Park', location: 'Sylhet', imageUrl: 'https://picsum.photos/seed/land-proj7/600/400', imageHint: 'lakefront park' },
    { id: 8, title: 'Japanese Zen Garden', location: 'Dhaka', imageUrl: 'https://picsum.photos/seed/land-proj8/600/400', imageHint: 'zen garden' },
    { id: 9, title: 'Vertical Garden', location: 'Dhaka', imageUrl: 'https://picsum.photos/seed/land-proj9/600/400', imageHint: 'vertical garden' },
    { id: 10, title: 'Golf Course Design', location: 'Chittagong', imageUrl: 'https://picsum.photos/seed/land-proj10/600/400', imageHint: 'golf course' },
    { id: 11, title: 'Waterfront Promenade', location: 'Sylhet', imageUrl: 'https://picsum.photos/seed/land-proj11/600/400', imageHint: 'waterfront promenade' },
    { id: 12, 'title': 'Eco Park', location: 'Dhaka', imageUrl: 'https://picsum.photos/seed/land-proj12/600/400', imageHint: 'eco park' },
    { id: 13, 'title': 'Private Estate Garden', location: 'Dhaka', imageUrl: 'https://picsum.photos/seed/land-proj13/600/400', imageHint: 'estate garden' },
];

const ITEMS_PER_PAGE = 12;

export default function LandscapingPage() {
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
      <section className="relative h-[40vh] flex items-center justify-center text-center bg-cover bg-center" style={{ backgroundImage: "url('https://picsum.photos/seed/landscaping-hero/1920/1080')" }}>
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 container mx-auto px-4 text-white">
          <h1 className="font-headline text-4xl md:text-6xl font-bold">Landscaping</h1>
          <p className="mt-4 text-lg md:text-xl max-w-3xl mx-auto">Crafting beautiful and sustainable outdoor spaces that connect people with nature.</p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-headline text-3xl md:text-4xl font-bold">Our Landscaping Projects</h2>
            <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">From private gardens to public parks, we design landscapes that inspire and rejuvenate.</p>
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
          <h2 className="font-headline text-3xl md:text-4xl font-bold">Create Your Green Space</h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            Want to transform your outdoor area? Our landscaping experts are ready to help you design the garden of your dreams.
          </p>
          <div className="mt-8">
            <Button size="lg" asChild>
              <Link href="/contact">Start Your Project</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
