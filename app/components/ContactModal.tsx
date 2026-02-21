"use client";

import Image from "next/image";
import { createContext, useContext, useState, useCallback, useEffect } from "react";

type ContactModalContextType = {
  openModal: () => void;
};

const ContactModalContext = createContext<ContactModalContextType | null>(null);

export function useContactModal() {
  const ctx = useContext(ContactModalContext);
  if (!ctx) return { openModal: () => {} };
  return ctx;
}

const inputClass =
  "w-full px-4 py-3.5 rounded-lg bg-[#121212]/60 border border-[#333] text-white placeholder-[#666] focus:outline-none focus:border-[#E5B80B] focus:ring-1 focus:ring-[#E5B80B]/30 transition-all duration-200";

function ContactFormModal({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  function handleClose() {
    onClose();
    if (submitted) setSubmitted(false);
  }

  useEffect(() => {
    if (!isOpen) return;
    const onEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onEscape);
    return () => window.removeEventListener("keydown", onEscape);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
    >
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={handleClose}
      />
      <div className="relative z-10 w-full max-w-4xl rounded-2xl overflow-hidden bg-[#1E1E1E] border border-[#333] shadow-2xl flex flex-col md:flex-row min-h-[520px] md:min-h-[560px]">
        <button
          type="button"
          onClick={handleClose}
          className="absolute top-4 right-4 z-20 rounded-full p-2 bg-black/40 text-white/90 hover:bg-black/60 hover:text-white transition-colors"
          aria-label="Close"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Left: image */}
        <div className="relative w-full md:w-[44%] min-h-[200px] md:min-h-0">
          <Image
            src="/bg.png"
            alt=""
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 44vw"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
            <p className="font-serif text-lg opacity-90">pramod Wedding Digital Studio</p>
            <p className="text-sm text-white/70 mt-1">Capturing your most authentic self</p>
          </div>
        </div>

        {/* Right: form */}
        <div className="flex-1 flex flex-col justify-center p-8 md:p-10">
          {submitted ? (
            <div className="text-center py-8">
              <div className="w-14 h-14 rounded-full bg-[#E5B80B]/20 flex items-center justify-center mx-auto mb-4">
                <svg className="w-7 h-7 text-[#E5B80B]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="font-serif text-xl font-bold text-white mb-2">Request received</h3>
              <p className="text-[#A0A0A0] text-sm">We’ll be in touch within 24 hours.</p>
            </div>
          ) : (
            <>
              <h2 id="contact-modal-title" className="font-serif text-2xl md:text-3xl font-bold text-white mb-1">
                Book your session
              </h2>
              <p className="text-[#A0A0A0] text-sm mb-8">
                Tell us about your event. We’ll get back to you within 24 hours.
              </p>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label htmlFor="modal-name" className="block text-xs font-medium text-[#A0A0A0] uppercase tracking-wider mb-2">
                    Name
                  </label>
                  <input
                    id="modal-name"
                    name="name"
                    type="text"
                    required
                    className={inputClass}
                    placeholder="Your full name"
                  />
                </div>
                <div>
                  <label htmlFor="modal-eventType" className="block text-xs font-medium text-[#A0A0A0] uppercase tracking-wider mb-2">
                    Event type
                  </label>
                  <select
                    id="modal-eventType"
                    name="eventType"
                    className={inputClass + " cursor-pointer"}
                  >
                    <option value="">Choose an option</option>
                    <option value="wedding">Wedding</option>
                    <option value="portrait">Portrait / Headshots</option>
                    <option value="family">Family</option>
                    <option value="commercial">Commercial / Brand</option>
                    <option value="video">Video / Reels</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="modal-date" className="block text-xs font-medium text-[#A0A0A0] uppercase tracking-wider mb-2">
                    Preferred date
                  </label>
                  <input
                    id="modal-date"
                    name="date"
                    type="date"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="modal-message" className="block text-xs font-medium text-[#A0A0A0] uppercase tracking-wider mb-2">
                    Message <span className="text-[#666] normal-case">(optional)</span>
                  </label>
                  <textarea
                    id="modal-message"
                    name="message"
                    rows={3}
                    className={inputClass + " resize-none"}
                    placeholder="Any details we should know..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-4 rounded-lg bg-[#E5B80B] text-[#121212] font-semibold hover:bg-[#FFD700] transition-all duration-200 hover:shadow-lg hover:shadow-[#E5B80B]/20"
                >
                  Send request
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export function ContactModalProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const openModal = useCallback(() => setIsOpen(true), []);
  const closeModal = useCallback(() => setIsOpen(false), []);

  return (
    <ContactModalContext.Provider value={{ openModal }}>
      {children}
      <ContactFormModal isOpen={isOpen} onClose={closeModal} />
    </ContactModalContext.Provider>
  );
}
