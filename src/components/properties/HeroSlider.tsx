
'use client';

import Image from 'next/image';

const staticImage = {
  id: 'slide1',
  url: 'https://picsum.photos/seed/slide1/1920/1080',
  alt: 'Modern real estate property',
  hint: 'modern estate',
};

export default function HeroSlider() {
  return (
    <div className="absolute inset-0 w-full h-full">
      <Image
        src={staticImage.url}
        alt={staticImage.alt}
        fill
        className="object-cover"
        data-ai-hint={staticImage.hint}
        priority
      />
      <div className="absolute inset-0 bg-black/50" />
    </div>
  );
}
