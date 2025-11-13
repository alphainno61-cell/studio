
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
    { id: 1, title: 'Urban Oasis Apartments', location: 'Dhaka', imageUrl: 'https://picsum.photos/seed/resi-proj1/600/400', imageHint: 'urban apartment' },
    { id: 2, title: 'Green View Heights', location: 'Chittagong', imageUrl: 'https://picsum.photos/seed/resi-proj2/600/400', imageHint: 'apartment building' },
    { id: 3, title: 'Lakefront Residences', location: 'Sylhet', imageUrl: 'https://picsum.photos/seed/resi-proj3/600/400', imageHint: 'lakefront building' },
    { id: 4, title: 'Cityscape Towers', location: 'Dhaka', imageUrl: 'https://picsum.photos/seed/resi-proj4/600/400', imageHint: 'city tower' },
    { id: 5, title: 'Peaceful Homes', location: 'Dhaka', imageUrl: 'https://picsum.photos/seed/resi-proj5/600/400', imageHint: 'peaceful homes' },
    { id: 6, title: 'The Grand Apartments', location: 'Chittagong', imageUrl: 'https://picsum.photos/seed/resi-proj6/600/400', imageHint: 'grand apartments' },
    { id: 7, title: 'Riverside Condos', location: 'Sylhet', imageUrl: 'https://picsum.photos/seed/resi-proj7/600/400', imageHint: 'riverside condos' },
    { id: 8, title: 'The Lofts', location: 'Dhaka', imageUrl: 'https://picsum.photos/seed/resi-proj8/600/400', imageHint: 'urban lofts' },
    { id: 9, title: 'Serenity Apartments', location: 'Dhaka', imageUrl: 'https://picsum.photos/seed/resi-proj9/600/400', imageHint: 'serene apartments' },
    { id: 10, title: 'Skyline Residences', location: 'Chittagong', imageUrl: 'https://picsum.photos/seed/resi-proj10/600/400', imageHint: 'skyline residences' },
    { id: 11, title: 'Gardenview Apartments', location: 'Sylhet', imageUrl: 'https://picsum.photos/seed/resi-proj11/600/400', imageHint: 'garden apartments' },
    { id: 12, title: 'Metropolitan Heights', location: 'Dhaka', imageUrl: 'https://picsum.photos/seed/resi-proj12/600/400', imageHint: 'metropolitan heights' },
    { id: 13, title: 'Central Park Residences', location: 'Dhaka', imageUrl: 'https://picsum.photos/seed/resi-proj13/600/400', imageHint: 'park residences' },
];

const ITEMS_PER_PAGE = 12;


export default function ResidentialBuildingPage() {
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
      <section className="relative h-[40vh] flex items-center justify-center text-center bg-cover bg-center" style={{ backgroundImage: "url('https://picsum.photos/seed/residential-hero/1920/1080')" }}>
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 container mx-auto px-4 text-white">
          <h1 className="font-headline text-4xl md:text-6xl font-bold">Residential Buildings</h1>
          <p className="mt-4 text-lg md:text-xl max-w-3xl mx-auto">Creating comfortable and modern living spaces where families can thrive.</p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-headline text-3xl md:text-4xl font-bold">Our Residential Portfolio</h2>
            <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">Discover our collection of beautifully designed residential buildings, crafted for modern living.</p>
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
          <h2 className="font-headline text-3xl md:text-4xl font-bold">Find Your Dream Home</h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            Explore our available properties and find the perfect home for you and your family.
          </p>
          <div className="mt-8">
            <Button size="lg" asChild>
              <Link href="/projects">View Properties</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
