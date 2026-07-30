"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const slides = [
  {
    image: "/images/hero-hotel.png",
    alt: "Mangalm Guest House premium exterior",
  },
  {
    image: "/images/gallery-lobby.png",
    alt: "Mangalm Guest House reception lobby",
  },
  {
    image: "/images/deluxe-room.png",
    alt: "Mangalm Guest House deluxe room",
  },
];

export function HeroSlider() {
  const [active, setActive] = useState(0);

  const goTo = (direction: number) => {
    setActive((current) => (current + direction + slides.length) % slides.length);
  };

  return (
    <div className="hero-slider" aria-label="Home page photo slider">
      {slides.map((slide, index) => (
        <img
          key={slide.image}
          src={slide.image}
          alt={slide.alt}
          className={`hero-image hero-slide ${index === active ? "active" : ""}`}
        />
      ))}
      <button
        className="slider-arrow slider-prev"
        type="button"
        onClick={() => goTo(-1)}
        aria-label="Previous photo"
      >
        <ChevronLeft size={30} strokeWidth={2.4} />
      </button>
      <button
        className="slider-arrow slider-next"
        type="button"
        onClick={() => goTo(1)}
        aria-label="Next photo"
      >
        <ChevronRight size={30} strokeWidth={2.4} />
      </button>
      <div className="slider-dots" aria-label="Photo slider dots">
        {slides.map((slide, index) => (
          <button
            key={slide.image}
            type="button"
            className={index === active ? "active" : ""}
            onClick={() => setActive(index)}
            aria-label={`Show photo ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
