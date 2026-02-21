"use client";

import Image from "next/image";
import { useState } from "react";
import { useContactModal } from "./ContactModal";

const links = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#signature-services" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const { openModal } = useContactModal();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#121212]/90 backdrop-blur-md border-b border-[#2a2a2a]">
      <div className="max-w-6xl mx-auto px-3 py-4 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2">
          <div className="w-20 h-auto relative">
            <Image src="/icon.png" alt="pramod" width={100} height={100} className="object-contain" />
          </div>
        </a>
        <button
          type="button"
          className="md:hidden text-white p-2"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? "✕" : "☰"}
        </button>
        <div
          className={`absolute top-full left-0 right-0 bg-[#121212] border-b border-[#2a2a2a] md:static md:border-0 md:flex md:gap-8 ${open ? "block" : "hidden"}`}
        >
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="block py-3 px-6 md:py-0 md:px-0 text-[#A0A0A0] hover:text-[#E5B80B] transition-colors"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}
          {/* <button
            type="button"
            onClick={() => {
              setOpen(false);
              openModal();
            }}
            className="block py-3 px-6 md:py-0 md:px-0 text-[#A0A0A0] hover:text-[#E5B80B] transition-colors text-left md:text-left w-full md:w-auto"
          >
            Book
          </button> */}
        </div>
      </div>
    </nav>
  );
}
