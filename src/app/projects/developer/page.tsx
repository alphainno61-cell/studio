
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
    { id: 1, title: 'Gated Community', location: 'Dhaka', imageUrl: 'https://picsum.photos/seed/dev-proj1/600/400', imageHint: 'gated community' },
    { id: 2, title: 'Urban Township', location: 'Chittagong', imageUrl: 'https://picsum.photos/seed/dev-proj2/600/400', imageHint: 'urban township' },
    { id: 3, title: 'Eco-Friendly Living', location: 'Sylhet', imageUrl: 'https://picsum.photos/seed/dev-proj3/600/400', imageHint: 'eco living' },
    { id: 4, title: 'Smart City Initiative', location: 'Dhaka', imageUrl: 'https://picsum.photos/seed/dev-proj4/600/400', imageHint: 'smart city' },
    { id: 5, title: 'Seaside Villas', location: 'Cox\'s Bazar', imageUrl: 'https://picsum.photos/seed/dev-proj5/600/400', imageHint: 'seaside villas' },
    { id: 6, title: 'Hillside Retreat', location: 'Bandarban', imageUrl: 'https://picsum.photos/seed/dev-proj6/600/400', imageHint: 'hillside retreat' },
    { id: 7, title: 'Riverfront Apartments', location: 'Barisal', imageUrl: 'https://picsum.photos/seed/dev-proj7/600/400', imageHint: 'riverfront apartments' },
    { id: 8, title: 'Tech Park', location: 'Gazipur', imageUrl: 'https://picsum.photos/seed/dev-proj8/600/400', imageHint: 'tech park' },
    { id: 9, title: 'Luxury Condos', location: 'Dhaka', imageUrl: 'https://picsum.photos/seed/dev-proj9/600/400', imageHint: 'luxury condos' },
    { id: 10, title: 'Suburban Green', location: 'Narayanganj', imageUrl: 'https://picsum.photos/seed/dev-proj10/600/400', imageHint: 'suburban homes' },
    { id: 11, title: 'Heritage Homes', location: 'Comilla', imageUrl: 'https://picsum.photos/seed/dev-proj11/600/400', imageHint: 'heritage homes' },
    { id: 12, title: 'Lakeside Estates', location: 'Rangamati', imageUrl: 'https://picsum.photos/seed/dev-proj12/600/400', imageHint: 'lakeside estates' },
    { id: 13, title: 'Urban Oasis', location: 'Dhaka', imageUrl: 'https://picsum.photos/seed/dev-proj13/600/400', imageHint: 'urban oasis' },
];

const ITEMS_PER_PAGE = 12;

export default function DeveloperPage() {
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
      <section className="relative h-[40vh] flex items-center justify-center text-center bg-cover bg-center" style={{ backgroundImage: "url('https://picsum.photos/seed/developer-hero/1920/1080')" }}>
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 container mx-auto px-4 text-white">
          <h1 className="font-headline text-4xl md:text-6xl font-bold">Developer Projects</h1>
          <p className="mt-4 text-lg md:text-xl max-w-3xl mx-auto">Creating vibrant communities and sustainable urban environments for a better tomorrow.</p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-headline text-3xl md:text-4xl font-bold">Our Development Ventures</h2>
            <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">We specialize in master-planned communities that integrate residential, commercial, and recreational spaces.</p>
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
          <h2 className="font-headline text-3xl md:text-4xl font-bold">Partner with Us</h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            We are always looking for new development opportunities. If you have land or a project idea, let's connect.
          </p>
          <div className="mt-8">
            <Button size="lg" asChild>
              <Link href="/contact">Contact Our Team</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
