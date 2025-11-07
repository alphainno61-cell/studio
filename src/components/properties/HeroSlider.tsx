"use client";

import React from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";

const videos = [
  "https://videos.pexels.com/video-files/8325126/8325126-hd_1920_1080_30fps.mp4",
  "https://videos.pexels.com/video-files/8294248/8294248-hd_1920_1080_30fps.mp4",
  "https://videos.pexels.com/video-files/5361239/5361239-hd_1920_1080_25fps.mp4",
];

export default function HeroSlider() {
  const plugin = React.useRef(
    Autoplay({ delay: 5000, stopOnInteraction: false, stopOnMouseEnter: true })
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
      </Carousel>
      <div className="absolute inset-0 bg-black/50" />
    </div>
  );
}
