"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

export default function Home() {
  const images = [
    "/heroimages/hero1.jpg",
    "/heroimages/hero2.jpg",
    "/heroimages/hero3.jpg",
    "/heroimages/hero4.jpg",
    "/heroimages/hero5.jpg",
    "/heroimages/hero6.jpg",
  ];

  const [current, setCurrent] = useState(0);

  // Auto slide every 3 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 3000);

    return () => clearInterval(timer);
  }, [images.length]);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % images.length);
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  return (
    <section className="relative w-full h-screen overflow-hidden">
      {/* Images */}
      {images.map((img, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out
          ${index === current ? "opacity-100" : "opacity-0"}`}
        >
          <Image
            src={img}
            alt={`Hero ${index}`}
            fill
            priority={index === 0}
            className="object-cover"
          />
        </div>
      ))}

      {/* Overlay (optional dark effect) */}
      <div className="absolute inset-0 bg-black/30" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white px-6">
        <h1 className="text-4xl md:text-6xl font-bold mb-4">
          Explore The World
        </h1>
        <p className="max-w-xl text-gray-200">
          Discover beautiful destinations with our smart travel guide
        </p>
      </div>

      {/* Previous Button */}
      <button
        onClick={prevSlide}
        className="absolute left-5 top-1/2 -translate-y-1/2 z-20 bg-amber-200
        dark:bg-black/40 dark:hover:bg-black/60 hover:bg-amber/60 dark:text-white text-amber-900
        w-12 h-12 rounded-full flex items-center justify-center
        transition cursor-pointer"
      >
        ❮
      </button>

      {/* Next Button */}
      <button
        onClick={nextSlide}
        className="absolute right-5 top-1/2 -translate-y-1/2 z-20
        bg-amber-200
        dark:bg-black/40 dark:hover:bg-black/60 hover:bg-amber/60 dark:text-white text-amber-900
        w-12 h-12 rounded-full flex items-center justify-center
        transition cursor-pointer"
      >
        ❯
      </button>
    </section>
  );
}
