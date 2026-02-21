"use client";

import Image from "next/image";
import { useState } from "react";
import { useContactModal } from "./ContactModal";

const guilds = [
  {
    title: "The Portrait Society",
    subtitle: "Headshots & Personal Branding",
    description: "Professional headshots and personal branding sessions that capture your essence.",
    content: "Ideal for professionals, entrepreneurs, and creatives. We bring out your best with lighting, direction, and a relaxed environment so your personality shines through every frame.",
    id: "portrait",
  },
  {
    title: "The Wedding Collective",
    subtitle: "Family & Weddings",
    description: "Full-day wedding coverage and family sessions. Your story, beautifully told.",
    content: "From pre-wedding shoots to the big day and beyond. Candid moments, family portraits, and cinematic coverage that you’ll revisit for years.",
    id: "wedding",
  },
  {
    title: "The Motion Studio",
    subtitle: "Video & Reels",
    description: "Cinematic video, reels, and motion content for social and events.",
    content: "Short-form reels, event highlights, and branded video content. We shoot and edit for impact so your story moves people.",
    id: "motion",
  },
  {
    title: "The Commercial Studio",
    subtitle: "Brand & Product",
    description: "Product photography and brand campaigns for businesses.",
    content: "Lookbooks, product shots, and campaign imagery that elevate your brand. Clean, consistent, and ready for print and digital.",
    id: "commercial",
  },
];

export default function Services() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const { openModal } = useContactModal();

  return (
    <section id="guilds" className="relative py-24 px-6 overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="/bg.png"
          alt=""
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-[#121212]/80" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">
        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white text-center mb-4">
          Our Guilds
        </h2>
        <p className="text-[#E5B80B] text-center mb-16 max-w-2xl mx-auto">
          Choose your experience. Each guild is crafted for a distinct need.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {guilds.map((guild) => (
            <div
              key={guild.id}
              onMouseEnter={() => setHoveredId(guild.id)}
              onMouseLeave={() => setHoveredId(null)}
              className="relative group border border-[#2a2a2a] rounded-lg overflow-hidden transition-all duration-300 hover:border-[#E5B80B]/60 hover:shadow-[0_0_40px_-10px_rgba(229,184,11,0.3)]"
            >
              <div className="absolute inset-0">
                <Image
                  src="/bg.png"
                  alt=""
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-[#121212]/85" />
              </div>
              <div className="relative z-10 p-8 sm:p-10">
                <h3 className="font-serif text-2xl font-bold text-white">
                  {guild.title}
                </h3>
                <p className="text-[#E5B80B] text-sm font-medium mt-1">{guild.subtitle}</p>
                <p className="text-[#A0A0A0] mt-4 text-sm leading-relaxed">
                  {guild.description}
                </p>
                <p className="text-[#A0A0A0] mt-4 text-sm leading-relaxed">
                  {guild.content}
                </p>
                <div
                  className={`mt-6 flex flex-wrap items-center gap-4 transition-all duration-300 ${
                    hoveredId === guild.id ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
                  }`}
                >
                  <button
                    type="button"
                    onClick={openModal}
                    className="inline-flex items-center justify-center px-5 py-2.5 rounded-md bg-[#E5B80B] text-[#121212] font-medium hover:bg-[#FFD700] transition-colors"
                  >
                    Book Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
