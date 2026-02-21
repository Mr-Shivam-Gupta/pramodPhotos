"use client";

import Image from "next/image";
import { useRef, useEffect, useCallback } from "react";

const HERO_GRID_IMAGES = 12;
const AUTO_SPEED = 0.6;

const heroGridSources: (string | null)[] = Array(HERO_GRID_IMAGES).fill(null);

function HeroGridRow({ reverse }: { reverse: boolean }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const scrollPosRef = useRef(0);
  const rafRef = useRef<number>(0);
  const isDraggingRef = useRef(false);
  const startXRef = useRef(0);
  const startScrollRef = useRef(0);

  const setTransform = useCallback(() => {
    if (!trackRef.current) return;
    const pos = scrollPosRef.current;
    // Both rows use translateX(-pos) so we always show track content (no blank). Row 1: pos increases = scroll left. Row 2: pos decreases = scroll right.
    trackRef.current.style.transform = `translateX(${(-pos)}px)`;
  }, []);

  const wrapPosition = useCallback((pos: number) => {
    if (!trackRef.current) return pos;
    const totalWidth = trackRef.current.scrollWidth;
    const setWidth = totalWidth / 4;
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
      if (reverse) {
        scrollPosRef.current = wrapPosition(scrollPosRef.current - delta);
      } else {
        scrollPosRef.current = wrapPosition(scrollPosRef.current + delta);
      }
      setTransform();
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [reverse, wrapPosition, setTransform]);

  const handleDown = useCallback((clientX: number) => {
    isDraggingRef.current = true;
    startXRef.current = clientX;
    startScrollRef.current = scrollPosRef.current;
  }, []);

  const handleMove = useCallback(
    (clientX: number) => {
      if (!isDraggingRef.current || !trackRef.current) return;
      const deltaX = clientX - startXRef.current;
      const deltaScroll = reverse ? deltaX : -deltaX;
      const pos = startScrollRef.current + deltaScroll;
      scrollPosRef.current = wrapPosition(pos);
      setTransform();
    },
    [reverse, wrapPosition, setTransform]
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

  const onMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    handleDown(e.clientX);
  };

  const onTouchStart = (e: React.TouchEvent) => {
    handleDown(e.touches[0].clientX);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    handleMove(e.touches[0].clientX);
  };

  const onTouchEnd = () => handleUp();

  const items = Array.from({ length: HERO_GRID_IMAGES }, (_, i) => {
    const src = heroGridSources[i];
    return (
      <div
        key={i}
        className="shrink-0 w-[160px] sm:w-[200px] md:w-[240px] aspect-[3/4] rounded-xl overflow-hidden bg-[#1E1E1E]/80 border border-white/10 backdrop-blur-sm"
      >
        {src ? (
          <Image
            src={src}
            alt=""
            width={240}
            height={320}
            className="w-full h-full object-cover pointer-events-none"
            sizes="240px"
          />
        ) : (
          <div className="w-full h-full bg-[#1E1E1E]/60 flex items-center justify-center text-white/40 text-xs">
            {i + 1}
          </div>
        )}
      </div>
    );
  });

  return (
    <div
      className="flex gap-3 sm:gap-4 py-2 sm:py-3 overflow-hidden select-none cursor-grab active:cursor-grabbing w-full"
      onMouseDown={onMouseDown}
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
      onTouchCancel={onTouchEnd}
    >
      <div ref={trackRef} className="flex flex-nowrap gap-3 sm:gap-4 will-change-transform shrink-0">
        {items}
        {items}
        {items}
        {items}
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden">
      {/* Single hero with bg.png covering everything including grid */}
      <div className="absolute inset-0">
        <Image
          src="/bg.png"
          alt=""
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
      </div>
      <div className="absolute inset-0 bg-[#121212]/70" />
      <div className="absolute inset-0 bg-linear-to-r from-[#121212]/85 from-20% via-[#121212]/50 via-50% to-transparent" />

      <div className="relative z-10 flex flex-col min-h-screen pt-24 sm:pt-28 pb-8">
        {/* Top section: left = content, right = logo */}
        <div className="flex flex-col sm:flex-row items-start justify-between gap-8 px-6 sm:px-8 max-w-7xl mx-auto w-full">
          <div className="flex-1 max-w-2xl">
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white leading-tight">
              Capturing Your Most Authentic Self
            </h1>
            <p className="mt-6 text-white/85 text-base sm:text-lg leading-relaxed">
              Experience the pinnacle of visual storytelling, crafted for you. Step into a world
              where precision, care, and artistry come together to capture your most meaningful
              moments—from weddings to portraits—and redefine how you see yourself.
            </p>
          </div>
          <a href="#" className="shrink-0">
            <Image
              src="/logo.png"
              alt="pramod Wedding Digital Studio"
              width={220}
              height={124}
              className="w-[280px] sm:w-[420px] h-auto object-contain"
              priority
            />
          </a>
        </div>

        {/* Below: two grid rows scrolling in opposite directions */}
        <div className="w-full mt-8 sm:mt-12">
          <HeroGridRow reverse={false} />
          <HeroGridRow reverse={true} />
        </div>
      </div>
    </section>
  );
}
