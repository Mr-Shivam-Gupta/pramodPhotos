import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative pt-20 pb-10 px-6 bg-[#0F0F0F] border-t border-[#2a2a2a]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-12 lg:gap-20 mb-16">
          {/* Part 1: Big Logo */}
          <div className="flex-shrink-0">
            <div className="w-[320px] sm:w-[450px]">
              <Image
                src="/logo.png"
                alt="pramod Wedding Digital Studio"
                width={450}
                height={115}
                className="w-full h-auto object-contain brightness-110"
              />
            </div>
          </div>

          {/* Part 2: Content/Description */}
          <div className="flex-grow max-w-md">
            <p className="text-[#A0A0A0] text-base leading-relaxed mb-6">
              Capturing life's most precious moments with artistry and precision.
              From cinematic wedding films to premium portrait photography, we turn your
              shared stories into timeless visual legacies that will be cherished for generations.
            </p>
            <div className="flex gap-4">
              <Link href="#" className="w-10 h-10 rounded-full border border-[#333] flex items-center justify-center text-[#E5B80B] hover:text-[#FFD700] hover:border-[#E5B80B] transition-all" aria-label="Instagram">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </Link>
              <Link href="#" className="w-10 h-10 rounded-full border border-[#333] flex items-center justify-center text-[#E5B80B] hover:text-[#FFD700] hover:border-[#E5B80B] transition-all" aria-label="Facebook">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z" />
                </svg>
              </Link>
              <Link href="#" className="w-10 h-10 rounded-full border border-[#333] flex items-center justify-center text-[#E5B80B] hover:text-[#FFD700] hover:border-[#E5B80B] transition-all" aria-label="YouTube">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z" />
                </svg>
              </Link>
            </div>
          </div>

          {/* Part 3: Contact Details */}
          <div className="flex-shrink-0 min-w-[240px]">
            <h4 className="font-serif text-white font-bold mb-6 text-xl tracking-wider">Get In Touch</h4>
            <div className="flex flex-col gap-5 text-sm md:text-base text-[#A0A0A0]">
              <div className="flex flex-col gap-1">
                <span className="text-white font-medium uppercase text-xs tracking-widest text-[#E5B80B]">Location</span>
                <p>123 Studio Street, Creative Hub, City Name</p>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-white font-medium uppercase text-xs tracking-widest text-[#E5B80B]">Email</span>
                <p>hello@pramodstudio.com</p>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-white font-medium uppercase text-xs tracking-widest text-[#E5B80B]">Phone</span>
                <p>+91 98765 43210</p>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-[#2a2a2a] flex flex-col items-center gap-4 text-center">
          <p className="text-[#888] text-sm font-medium">
            © 2026 Developed by <Link href="https://newtab.in/" target="_blank" rel="noopener noreferrer" className="text-[#E5B80B] hover:text-[#FFD700] transition-colors">New Tab Software Solutions</Link>. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
