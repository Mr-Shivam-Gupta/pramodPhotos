"use client";

import { useRef, useEffect, useCallback } from "react";

const SERVICES = [
  {
    id: "portrait",
    name: "The Portrait Society",
    tags: "Headshots • Personal Branding • LinkedIn • Corporate",
    price: 5000,
  },
  {
    id: "wedding",
    name: "The Wedding Collective",
    tags: "Full-day Wedding • Pre-wedding • Family • Candid",
    price: 25000,
  },
  {
    id: "motion",
    name: "The Motion Studio",
    tags: "Reels • Cinematic Video • Events • Social",
    price: 15000,
  },
  {
    id: "commercial",
    name: "The Commercial Studio",
    tags: "Product • Brand • Campaigns • Lookbook",
    price: 10000,
  },
];

const CARD_WIDTH = 320;
const CARD_GAP = 24;
const AUTO_SPEED = 0.2;

function ServiceCard({ name, tags, price }: (typeof SERVICES)[0]) {
  return (
    <div className="shrink-0 w-[280px] sm:w-[300px] md:w-[320px]">
      <div className="relative aspect-[3/4] rounded-lg overflow-hidden bg-[#2a2a2a] border border-[#333]">
        <div className="absolute inset-0 bg-linear-to-b from-black/60 via-transparent to-black/80" />
        <div className="absolute top-0 left-0 right-0 p-3">
          <p className="text-white/90 text-xs leading-snug line-clamp-2">{tags}</p>
        </div>
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <h3 className="font-serif text-xl sm:text-2xl font-bold text-white leading-tight">
            {name}
          </h3>
        </div>
      </div>
      <p className="mt-3 text-[#A0A0A0] text-sm">Starting From ₹{price.toLocaleString("en-IN")}</p>
    </div>
  );
}

export default function SignatureServices() {
  const trackRef = useRef<HTMLDivElement>(null);
  const scrollPosRef = useRef(0);
  const rafRef = useRef<number>(0);
  const isDraggingRef = useRef(false);
  const startXRef = useRef(0);
  const startScrollRef = useRef(0);

  const setTransform = useCallback(() => {
    if (!trackRef.current) return;
    trackRef.current.style.transform = `translateX(${-scrollPosRef.current}px)`;
  }, []);

  const wrapPosition = useCallback((pos: number) => {
    if (!trackRef.current) return pos;
    const total = trackRef.current.scrollWidth;
    const setWidth = total / 3;
    if (setWidth <= 0) return pos;
    let p = pos % setWidth;
    if (p < 0) p += setWidth;
    return p;
  }, []);

  useEffect(() => {
    let last = 0;
    const tick = (t: number) => {
      rafRef.current = requestAnimationFrame(tick);
      if (isDraggingRef.current) return;
      const dt = t - last;
      last = t;
      const delta = AUTO_SPEED * (dt / 16);
      scrollPosRef.current = wrapPosition(scrollPosRef.current + delta);
      setTransform();
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [wrapPosition, setTransform]);

  const scrollBy = useCallback(
    (delta: number) => {
      scrollPosRef.current = wrapPosition(scrollPosRef.current + delta);
      setTransform();
    },
    [wrapPosition, setTransform]
  );

  const handleDown = useCallback((clientX: number) => {
    isDraggingRef.current = true;
    startXRef.current = clientX;
    startScrollRef.current = scrollPosRef.current;
  }, []);

  const handleMove = useCallback(
    (clientX: number) => {
      if (!isDraggingRef.current || !trackRef.current) return;
      const deltaX = startXRef.current - clientX;
      scrollPosRef.current = wrapPosition(startScrollRef.current + deltaX);
      setTransform();
    },
    [wrapPosition, setTransform]
  );

  const handleUp = useCallback(() => {
    isDraggingRef.current = false;
  }, []);

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => handleMove(e.clientX);
    const onMouseUp = () => handleUp();
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);
    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
    };
  }, [handleMove, handleUp]);

  const cardStep = CARD_WIDTH + CARD_GAP;

  return (
    <section id="signature-services" className="py-20 px-6 bg-[#121212]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-6 mb-10">
          <div className="max-w-xl">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white">
              Our signature services
            </h2>
            <p className="mt-3 text-[#A0A0A0] text-base leading-relaxed">
              Indulge in our exclusive, handpicked services designed to elevate your story and bring
              out your natural presence. Tailored to perfection, just for you.
            </p>
          </div>
          <div className="flex gap-2 shrink-0">
              <button
                type="button"
                onClick={() => scrollBy(-cardStep)}
                className="w-10 h-10 rounded-full border border-[#444] text-white/80 hover:border-[#E5B80B] hover:text-[#E5B80B] flex items-center justify-center transition-colors"
                aria-label="Previous"
              >
                <span className="sr-only">Previous</span>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                type="button"
                onClick={() => scrollBy(cardStep)}
                className="w-10 h-10 rounded-full border border-[#444] text-white/80 hover:border-[#E5B80B] hover:text-[#E5B80B] flex items-center justify-center transition-colors"
                aria-label="Next"
              >
                <span className="sr-only">Next</span>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
          </div>
        </div>

        <div
          className="overflow-hidden select-none cursor-grab active:cursor-grabbing"
          onMouseDown={(e) => {
            e.preventDefault();
            handleDown(e.clientX);
          }}
          onTouchStart={(e) => handleDown(e.touches[0].clientX)}
          onTouchMove={(e) => handleMove(e.touches[0].clientX)}
          onTouchEnd={handleUp}
          onTouchCancel={handleUp}
        >
          <div
            ref={trackRef}
            className="flex flex-nowrap gap-4 sm:gap-6 will-change-transform"
            style={{ width: "max-content" }}
          >
            {[SERVICES, SERVICES, SERVICES].flat().map((service, i) => (
              <ServiceCard key={`${service.id}-${i}`} {...service} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
