"use client";

import React from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";

const videos = [
  "https://videos.pexels.com/video-files/8533816/8533816-hd_1920_1080_25fps.mp4",
  "https://videos.pexels.com/video-files/8557374/8557374-hd_1920_1080_25fps.mp4",
  "https://videos.pexels.com/video-files/5799863/5799863-hd_1920_1080_25fps.mp4",
];

export default function HeroSlider() {
  const plugin = React.useRef(
    Autoplay({ delay: 5000, stopOnInteraction: true, stopOnMouseEnter: true })
  );

  return (
    <div className="absolute inset-0 w-full h-full">
      <Carousel
        className="w-full h-full"
        plugins={[plugin.current]}
        opts={{ loop: true }}
      >
        <CarouselContent className="h-full">
          {videos.map((src, index) => (
            <CarouselItem key={index} className="h-full">
              <video
                className="w-full h-full object-cover"
                src={src}
                autoPlay
                loop
                muted
                playsInline
              />
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="absolute left-4 top-1/2 -translate-y-1/2 z-10 text-white bg-black/20 hover:bg-black/50 border-none" />
        <CarouselNext className="absolute right-4 top-1/2 -translate-y-1/2 z-10 text-white bg-black/20 hover:bg-black/50 border-none" />
      </Carousel>
      <div className="absolute inset-0 bg-black/50" />
    </div>
  );
}
