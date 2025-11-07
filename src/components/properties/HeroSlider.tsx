"use client";

export default function HeroSlider() {
  return (
    <div className="absolute inset-0 w-full h-full">
      <video
        className="w-full h-full object-cover"
        src="https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4"
        autoPlay
        loop
        muted
        playsInline
      />
      <div className="absolute inset-0 bg-black/50" />
    </div>
  );
}
