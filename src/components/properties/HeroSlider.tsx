
'use client';

import React from 'react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';

const videos = [
  'https://videos.pexels.com/video-files/8245258/8245258-hd_1920_1080_30fps.mp4',
  'https://videos.pexels.com/video-files/8245252/8245252-hd_1920_1080_30fps.mp4',
  'https://videos.pexels.com/video-files/5495893/5495893-hd_1920_1080_25fps.mp4',
];

export default function HeroSlider() {
  return (
    <div className="absolute inset-0 w-full h-full">
      <Carousel
        className="w-full h-full"
        opts={{
          loop: true,
        }}
      >
        <CarouselContent>
          {videos.map((videoSrc, index) => (
            <CarouselItem key={index}>
              <div className="w-full h-full">
                <video
                  className="w-full h-full object-cover"
                  src={videoSrc}
                  autoPlay
                  loop
                  muted
                  playsInline
                />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <div className="absolute inset-0 bg-black/50" />
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-4">
            <CarouselPrevious className="relative left-0 top-0 translate-y-0 static" />
            <CarouselNext className="relative right-0 top-0 translate-y-0 static" />
        </div>
      </Carousel>
    </div>
  );
}
