
'use client';
import { useMemo } from 'react';
import { useFirestore, useDoc } from '@/firebase';
import { doc } from 'firebase/firestore';
import Image from 'next/image';

export default function PortfolioPage() {
  const firestore = useFirestore();
  const portfolioDocRef = useMemo(() => {
    if (!firestore) return null;
    return doc(firestore, 'pages', 'portfolio');
  }, [firestore]);

  const { data: portfolioData, isLoading } = useDoc(portfolioDocRef);

  const heroTitle = portfolioData?.heroTitle || 'Our Portfolio';
  const heroDescription = portfolioData?.heroDescription || 'Explore our portfolio of successfully completed and sold properties, a testament to our expertise and client satisfaction.';
  const heroImageUrl = portfolioData?.heroImageUrl || 'https://picsum.photos/seed/portfolio-hero/1920/1080';

  if (isLoading) {
    return <div>Loading...</div>
  }

  return (
    <div>
       <section className="relative h-[50vh] flex items-center justify-center text-center bg-cover bg-center" style={{ backgroundImage: `url('${heroImageUrl}')` }}>
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 container mx-auto px-4 text-white">
          <h1 className="font-headline text-4xl md:text-6xl font-bold">{heroTitle}</h1>
          <p className="mt-4 text-lg md:text-xl max-w-3xl mx-auto">{heroDescription}</p>
        </div>
      </section>
      <div className="container mx-auto px-4 py-8 md:py-12">
        <p className="text-muted-foreground mt-4">This is the portfolio page. You can add more content here.</p>
      </div>
    </div>
  );
}
