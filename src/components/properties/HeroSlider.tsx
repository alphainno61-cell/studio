
'use client';

import Image from 'next/image';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";

const slideImages = [
  {
    id: 'slide1',
    url: 'https://picsum.photos/seed/hero-home-1/1920/1080',
    alt: 'Modern real estate property',
    hint: 'modern estate',
  },
  {
    id: 'slide2',
    url: 'https://picsum.photos/seed/hero-home-2/1920/1080',
    alt: 'Luxurious living room',
    hint: 'luxurious living',
  },
  {
    id: 'slide3',
    url: 'https://picsum.photos/seed/hero-home-3/1920/1080',
    alt: 'Elegant kitchen and dining area',
    hint: 'elegant kitchen',
  },
];

export default function HeroSlider() {
  return (
    <div className="absolute inset-0 w-full h-full">
      <Carousel
        className="w-full h-full"
        opts={{ loop: true }}
        plugins={[
          Autoplay({
            delay: 5000,
            stopOnInteraction: true,
          }),
        ]}
      >
        <CarouselContent>
          {slideImages.map((image) => (
            <CarouselItem key={image.id}>
              <Image
                src={image.url}
                alt={image.alt}
                fill
                className="object-cover"
                data-ai-hint={image.hint}
                priority={image.id === 'slide1'}
              />
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="absolute left-4 top-1/2 -translate-y-1/2 z-10 hidden md:flex" />
        <CarouselNext className="absolute right-4 top-1/2 -translate-y-1/2 z-10 hidden md:flex" />
      </Carousel>
      <div className="absolute inset-0 bg-black/50" />
    </div>
  );
}
