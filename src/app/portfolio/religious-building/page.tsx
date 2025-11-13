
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
    { id: 1, title: 'Grand Mosque', location: 'Dhaka', imageUrl: 'https://picsum.photos/seed/rel-proj1/600/400', imageHint: 'grand mosque' },
    { id: 2, title: 'Peace Pagoda', location: 'Chittagong', imageUrl: 'https://picsum.photos/seed/rel-proj2/600/400', imageHint: 'pagoda' },
    { id: 3, title: 'Community Church', location: 'Sylhet', imageUrl: 'https://picsum.photos/seed/rel-proj3/600/400', imageHint: 'church' },
    { id: 4, title: 'Modern Temple', location: 'Dhaka', imageUrl: 'https://picsum.photos/seed/rel-proj4/600/400', imageHint: 'modern temple' },
    { id: 5, title: 'Ancient Monastery', location: 'Paharpur', imageUrl: 'https://picsum.photos/seed/rel-proj5/600/400', imageHint: 'ancient monastery' },
    { id: 6, title: 'City Cathedral', location: 'Dhaka', imageUrl: 'https://picsum.photos/seed/rel-proj6/600/400', imageHint: 'city cathedral' },
    { id: 7, title: 'Hindu Temple Complex', location: 'Dinajpur', imageUrl: 'https://picsum.photos/seed/rel-proj7/600/400', imageHint: 'temple complex' },
    { id: 8, title: 'Buddhist Vihara', location: 'Cox\'s Bazar', imageUrl: 'https://picsum.photos/seed/rel-proj8/600/400', imageHint: 'buddhist vihara' },
    { id: 9, title: 'Shiva Temple', location: 'Rajshahi', imageUrl: 'https://picsum.photos/seed/rel-proj9/600/400', imageHint: 'shiva temple' },
    { id: 10, title: 'Sufi Shrine', location: 'Sylhet', imageUrl: 'https://picsum.photos/seed/rel-proj10/600/400', imageHint: 'sufi shrine' },
    { id: 11, title: 'Gauriya Math', location: 'Dhaka', imageUrl: 'https://picsum.photos/seed/rel-proj11/600/400', imageHint: 'gauriya math' },
    { id: 12, title: 'Armenian Church', location: 'Dhaka', imageUrl: 'https://picsum.photos/seed/rel-proj12/600/400', imageHint: 'armenian church' },
    { id: 13, title: 'St. Mary\'s Cathedral', location: 'Chittagong', imageUrl: 'https://picsum.photos/seed/rel-proj13/600/400', imageHint: 'cathedral' },
];

const ITEMS_PER_PAGE = 12;

export default function ReligiousBuildingPage() {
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
      <section className="relative h-[40vh] flex items-center justify-center text-center bg-cover bg-center" style={{ backgroundImage: "url('https://picsum.photos/seed/religious-hero/1920/1080')" }}>
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 container mx-auto px-4 text-white">
          <h1 className="font-headline text-4xl md:text-6xl font-bold">Religious Buildings</h1>
          <p className="mt-4 text-lg md:text-xl max-w-3xl mx-auto">Constructing sacred spaces that inspire peace, community, and spiritual reflection.</p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-headline text-3xl md:text-4xl font-bold">Our Sacred Projects</h2>
            <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">We are honored to build places of worship and spiritual significance for diverse communities.</p>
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
          <h2 className="font-headline text-3xl md:text-4xl font-bold">Building for Faith Communities</h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            We work closely with community leaders to create spaces that meet their unique spiritual and functional needs.
          </p>
          <div className="mt-8">
            <Button size="lg" asChild>
              <Link href="/contact">Discuss Your Project</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
