'use client';

import Image from 'next/image';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import React from 'react';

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
  const plugin = React.useRef(
    Autoplay({ delay: 5000, stopOnInteraction: true })
  );

  return (
    <div className="absolute inset-0 w-full h-full">
      <Carousel
        className="w-full h-full"
        opts={{ loop: true }}
        plugins={[plugin.current]}
        onMouseEnter={plugin.current.stop}
        onMouseLeave={plugin.current.reset}
      >
        <CarouselContent>
          {slideImages.map((image, index) => (
            <CarouselItem key={image.id}>
              <div className="h-full w-full relative">
                <Image
                  src={image.url}
                  alt={image.alt}
                  fill
                  className="object-cover"
                  data-ai-hint={image.hint}
                  priority={index === 0}
                />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-4 z-10">
            <CarouselPrevious className="relative left-0 top-0 translate-y-0" />
            <CarouselNext className="relative right-0 top-0 translate-y-0" />
        </div>
      </Carousel>
      <div className="absolute inset-0 bg-black/50" />
    </div>
  );
}
