"use client";

import React from "react";

export default function HeroSlider() {
  return (
    <div className="absolute inset-0 w-full h-full">
      <video
        className="w-full h-full object-cover"
        src="https://videos.pexels.com/video-files/8288826/8288826-hd_1920_1080_30fps.mp4"
        autoPlay
        loop
        muted
        playsInline
      />
      <div className="absolute inset-0 bg-black/50" />
    </div>
  );
}
