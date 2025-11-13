
'use client';
import { useMemo } from 'react';
import { useFirestore, useDoc } from '@/firebase';
import { doc } from 'firebase/firestore';
import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const portfolioCategories = [
  {
    title: 'Commercial Building',
    href: '/portfolio/commercial-building',
    imageUrl: 'https://picsum.photos/seed/comm-port/600/400',
    imageHint: 'modern office building',
    description: 'State-of-the-art commercial spaces designed for business growth and innovation.'
  },
  {
    title: 'Residential Building',
    href: '/portfolio/residential-building',
    imageUrl: 'https://picsum.photos/seed/resi-port/600/400',
    imageHint: 'luxury apartment complex',
    description: 'Comfortable and modern living spaces where families can thrive and create memories.'
  },
  {
    title: 'Religious Building',
    href: '/portfolio/religious-building',
    imageUrl: 'https://picsum.photos/seed/rel-port/600/400',
    imageHint: 'serene mosque interior',
    description: 'Sacred spaces that inspire peace, community, and spiritual reflection.'
  },
  {
    title: 'Interior Design',
    href: '/portfolio/interior-design',
    imageUrl: 'https://picsum.photos/seed/idesign-port/600/400',
    imageHint: 'stylish living room',
    description: 'Creating beautiful, functional, and personal spaces that tell your unique story.'
  },
  {
    title: 'Landscaping',
    href: '/portfolio/landscaping',
    imageUrl: 'https://picsum.photos/seed/land-port/600/400',
    imageHint: 'lush garden path',
    description: 'Designing stunning and sustainable outdoor environments that connect people with nature.'
  },
];


export default function PortfolioPage() {
  const firestore = useFirestore();
  const portfolioDocRef = useMemo(() => {
    if (!firestore) return null;
    return doc(firestore, 'pages', 'portfolio');
  }, [firestore]);

  const { data: portfolioData, isLoading } = useDoc(portfolioDocRef);

  const heroTitle = portfolioData?.heroTitle || 'Our Portfolio';
  const heroDescription = portfolioData?.heroDescription || 'Explore our portfolio of successfully completed projects, a testament to our expertise and client satisfaction.';
  const heroImageUrl = portfolioData?.heroImageUrl || 'https://picsum.photos/seed/portfolio-hero/1920/1080';

  return (
    <div className="bg-background text-foreground">
       <section className="relative h-[40vh] flex items-center justify-center text-center bg-cover bg-center" style={{ backgroundImage: `url('${isLoading ? 'https://picsum.photos/seed/portfolio-hero/1920/1080' : heroImageUrl}')` }}>
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 container mx-auto px-4 text-white">
          <h1 className="font-headline text-4xl md:text-5xl font-bold">{isLoading ? 'Our Portfolio' : heroTitle}</h1>
          <p className="mt-4 text-lg md:text-xl max-w-3xl mx-auto">{isLoading ? 'Explore our completed projects...' : heroDescription}</p>
        </div>
      </section>
      
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {portfolioCategories.map((category) => (
                <Card key={category.href} className="overflow-hidden group transition-all duration-300 ease-smooth hover:shadow-xl hover:-translate-y-1">
                <Link href={category.href} className="block">
                    <div className="relative aspect-[16/10]">
                    <Image
                        src={category.imageUrl}
                        alt={category.title}
                        fill
                        className="object-cover transition-transform duration-300 ease-smooth group-hover:scale-105"
                        data-ai-hint={category.imageHint}
                    />
                     <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    </div>
                    <CardContent className="p-6">
                        <h3 className="font-headline text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                            {category.title}
                        </h3>
                        <p className="text-muted-foreground text-sm mt-2 line-clamp-2">
                            {category.description}
                        </p>
                    </CardContent>
                </Link>
                </Card>
            ))}
            </div>
        </div>
      </section>

      <section className="py-20 text-center bg-primary/5">
        <div className="container mx-auto px-4">
          <h2 className="font-headline text-3xl md:text-4xl font-bold">Inspired by Our Work?</h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            Let's discuss how we can bring your vision to life. Whether it's a new construction, a development project, or a design query, our team is ready to assist.
          </p>
          <div className="mt-8">
            <Button size="lg" asChild>
              <Link href="/contact">Contact Us Today</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
