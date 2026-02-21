"use client";

import { useState } from "react";

const INITIAL_COUNT = 6;
const LOAD_MORE_COUNT = 6;

const placeholderImages = [
  { id: 1, w: 1, h: 1 },
  { id: 2, w: 1, h: 2 },
  { id: 3, w: 1, h: 1 },
  { id: 4, w: 1, h: 2 },
  { id: 5, w: 1, h: 1 },
  { id: 6, w: 1, h: 2 },
  { id: 7, w: 1, h: 1 },
  { id: 8, w: 1, h: 1 },
  { id: 9, w: 1, h: 2 },
  { id: 10, w: 1, h: 1 },
  { id: 11, w: 1, h: 2 },
  { id: 12, w: 1, h: 1 },
  { id: 13, w: 1, h: 1 },
  { id: 14, w: 1, h: 2 },
  { id: 15, w: 1, h: 1 },
  { id: 16, w: 1, h: 2 },
  { id: 17, w: 1, h: 1 },
  { id: 18, w: 1, h: 1 },
];

export default function Portfolio() {
  const [visibleCount, setVisibleCount] = useState(INITIAL_COUNT);
  const visible = placeholderImages.slice(0, visibleCount);
  const hasMore = visibleCount < placeholderImages.length;

  function loadMore() {
    setVisibleCount((prev) => Math.min(prev + LOAD_MORE_COUNT, placeholderImages.length));
  }

  return (
    <section id="portfolio" className="py-24 px-6 bg-[#1E1E1E]">
      <div className="max-w-6xl mx-auto">
        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white text-center mb-4">
          Our Work
        </h2>
        <p className="text-[#E5B80B] text-center mb-16">
          A curated selection of our finest moments
        </p>
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {visible.map((img) => (
            <div key={img.id} className="break-inside-avoid">
              <div
                className={`rounded-lg overflow-hidden bg-[#2a2a2a] border border-[#333] ${
                  img.h === 2 ? "aspect-[3/4]" : "aspect-square"
                }`}
              >
                <div className="w-full h-full flex items-center justify-center text-[#555] text-sm">
                  Portfolio {img.id}
                </div>
              </div>
            </div>
          ))}
        </div>
        {hasMore && (
          <div className="mt-12 text-center">
            <button
              type="button"
              onClick={loadMore}
              className="inline-flex items-center justify-center px-8 py-3.5 rounded-lg border border-[#E5B80B] text-[#E5B80B] font-medium hover:bg-[#E5B80B] hover:text-[#121212] transition-colors"
            >
              Load more
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
