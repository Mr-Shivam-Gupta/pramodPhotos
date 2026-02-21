"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";

const testimonials = [
  {
    quote: "Pramod didn’t just photograph our wedding—he captured our story. Every frame felt like a scene from a film.",
    author: "Priya & Rahul",
    context: "Wedding",
  },
  {
    quote: "The headshots were exactly what I needed for my brand. Professional, elegant, and authentically me.",
    author: "Anita K.",
    context: "Portrait Society",
  },
  {
    quote: "From the first meeting to the final delivery, the experience was seamless and the results beyond our expectations.",
    author: "The Sharma Family",
    context: "Family Session",
  },
  {
    quote: "We hired them for our product launch. The images were stunning and delivered on time. Couldn’t ask for more.",
    author: "Rajesh M.",
    context: "Commercial Studio",
  },
  {
    quote: "The pre-wedding shoot was so much fun. Pramod made us feel at ease and the photos turned out magical.",
    author: "Kavya & Arjun",
    context: "Wedding",
  },
  {
    quote: "Our family portrait session was perfect. The kids actually enjoyed it, and we got frames we’ll treasure forever.",
    author: "Neha S.",
    context: "Family Session",
  },
  {
    quote: "The reels they made for our event went viral. Professional, creative, and exactly what we wanted.",
    author: "Events Co.",
    context: "Motion Studio",
  },
  {
    quote: "Best investment we made for our wedding. Every moment was captured with such care and artistry.",
    author: "Divya & Vikram",
    context: "Wedding",
  },
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const total = testimonials.length;
  const t = testimonials[index];

  const go = useCallback((dir: number) => {
    setIndex((i) => (i + dir + total) % total);
  }, [total]);

  useEffect(() => {
    const id = setInterval(() => go(1), 6000);
    return () => clearInterval(id);
  }, [go]);

  return (
    <section id="reviews" className="relative py-28 px-6 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/bg.png"
          alt=""
          fill
          className="object-cover"
          sizes="100vw"
          priority
        />
        <div className="absolute inset-0 bg-[#0d0d0d]/90" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto">
        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white text-center mb-3">
          Reviews
        </h2>
        <p className="text-[#E5B80B] text-xs font-medium uppercase tracking-[0.2em] mb-8 text-center">
          Don’t Take Our Word For It
        </p>

        <div className="relative min-h-[320px] flex flex-col justify-center">
          <blockquote className="text-center">
            <span className="block font-serif text-6xl sm:text-7xl md:text-8xl text-[#E5B80B]/20 leading-none mb-6 select-none">
              “
            </span>
            <p className="font-serif text-2xl sm:text-3xl md:text-4xl text-white leading-snug mb-10">
              {t.quote}
            </p>
            <div className="h-px w-16 bg-[#E5B80B]/50 mx-auto mb-6" />
            <div className="flex justify-center gap-1 mb-6" aria-hidden="true">
              {[1, 2, 3, 4, 5].map((i) => (
                <svg key={i} className="w-5 h-5 text-[#E5B80B]" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <footer>
              <cite className="not-italic text-white font-medium">{t.author}</cite>
              <span className="text-[#666] text-sm ml-2">— {t.context}</span>
            </footer>
          </blockquote>
        </div>

        <div className="flex items-center justify-center gap-8 mt-12">
          <button
            type="button"
            onClick={() => go(-1)}
            className="text-[#666] hover:text-[#E5B80B] text-sm font-medium uppercase tracking-wider transition-colors"
          >
            Previous
          </button>
          <span className="text-[#555] text-sm tabular-nums">
            {index + 1} / {total}
          </span>
          <button
            type="button"
            onClick={() => go(1)}
            className="text-[#666] hover:text-[#E5B80B] text-sm font-medium uppercase tracking-wider transition-colors"
          >
            Next
          </button>
        </div>
      </div>
    </section>
  );
}
