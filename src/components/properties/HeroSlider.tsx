
'use client';

import React, { useState } from 'react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from '@/components/ui/carousel';
import Image from 'next/image';

const defaultVideo = 'https://videos.pexels.com/video-files/8245258/8245258-hd_1920_1080_30fps.mp4';

const sliderImages = [
  { id: 'slide1', url: 'https://picsum.photos/seed/slide1/1920/1080', alt: 'Modern real estate property', hint: 'modern estate' },
  { id: 'slide2', url: 'https://picsum.photos/seed/slide2/1920/1080', alt: 'Luxury villa exterior', hint: 'luxury villa' },
  { id: 'slide3', url: 'https://picsum.photos/seed/slide3/1920/1080', alt: 'Apartment building facade', hint: 'apartment building' },
];

export default function HeroSlider() {
  const [showSlider, setShowSlider] = useState(false);
  const [api, setApi] = React.useState<CarouselApi>()

  const handleNextClick = () => {
    if (!showSlider) {
      setShowSlider(true);
      // Use a timeout to ensure the api is ready after the state change
      setTimeout(() => api?.scrollNext(), 0);
    } else {
        api?.scrollNext();
    }
  };

  const handlePrevClick = () => {
    if (!showSlider) {
        setShowSlider(true);
        setTimeout(() => api?.scrollPrev(), 0);
    } else {
        api?.scrollPrev();
    }
  };


  return (
    <div className="absolute inset-0 w-full h-full">
        <Carousel
            className="w-full h-full"
            opts={{
                loop: true,
            }}
            setApi={setApi}
            >
            <CarouselContent>
                {!showSlider ? (
                     <CarouselItem>
                        <div className="w-full h-full">
                            <video
                                className="w-full h-full object-cover"
                                src={defaultVideo}
                                autoPlay
                                loop
                                muted
                                playsInline
                            />
                            <div className="absolute inset-0 bg-black/50" />
                        </div>
                    </CarouselItem>
                ) : (
                    sliderImages.map((image) => (
                        <CarouselItem key={image.id}>
                            <div className="w-full h-full">
                                <Image
                                    src={image.url}
                                    alt={image.alt}
                                    fill
                                    className="object-cover"
                                    data-ai-hint={image.hint}
                                />
                                <div className="absolute inset-0 bg-black/50" />
                            </div>
                        </CarouselItem>
                    ))
                )}
            </CarouselContent>
            

            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-4">
                <CarouselPrevious 
                    className="relative left-0 top-0 translate-y-0 static rounded-full h-12 w-12"
                    onClick={handlePrevClick}
                />
                <CarouselNext 
                    className="relative right-0 top-0 translate-y-0 static rounded-full h-12 w-12" 
                    onClick={handleNextClick}
                />
            </div>
        </Carousel>
    </div>
  );
}
