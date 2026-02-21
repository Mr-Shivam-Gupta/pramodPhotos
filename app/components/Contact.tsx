"use client";

import { useState } from "react";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <section id="contact" className="py-24 px-6 bg-[#1E1E1E]">
      <div className="max-w-xl mx-auto">
        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white text-center mb-4">
          Secure Your Session
        </h2>
        <p className="text-[#A0A0A0] text-center mb-12">
          Tell us about your event and we’ll get back to you within 24 hours.
        </p>
        {submitted ? (
          <p className="text-center text-[#E5B80B] font-medium">
            Thank you. We’ll be in touch soon.
          </p>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-[#A0A0A0] mb-2">
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                className="w-full px-4 py-3 rounded-md bg-[#121212] border border-[#333] text-white placeholder-[#666] focus:outline-none focus:border-[#E5B80B] transition-colors"
                placeholder="Your name"
              />
            </div>
            <div>
              <label htmlFor="eventType" className="block text-sm font-medium text-[#A0A0A0] mb-2">
                Event Type
              </label>
              <select
                id="eventType"
                name="eventType"
                className="w-full px-4 py-3 rounded-md bg-[#121212] border border-[#333] text-white focus:outline-none focus:border-[#E5B80B] transition-colors"
              >
                <option value="">Select</option>
                <option value="wedding">Wedding</option>
                <option value="portrait">Portrait / Headshots</option>
                <option value="family">Family</option>
                <option value="commercial">Commercial / Brand</option>
                <option value="video">Video / Reels</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div>
              <label htmlFor="date" className="block text-sm font-medium text-[#A0A0A0] mb-2">
                Preferred Date
              </label>
              <input
                id="date"
                name="date"
                type="date"
                className="w-full px-4 py-3 rounded-md bg-[#121212] border border-[#333] text-white focus:outline-none focus:border-[#E5B80B] transition-colors"
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-[#A0A0A0] mb-2">
                Message (optional)
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                className="w-full px-4 py-3 rounded-md bg-[#121212] border border-[#333] text-white placeholder-[#666] focus:outline-none focus:border-[#E5B80B] transition-colors resize-none"
                placeholder="Any details we should know..."
              />
            </div>
            <button
              type="submit"
              className="w-full py-4 rounded-md bg-[#E5B80B] text-[#121212] font-semibold hover:bg-[#FFD700] transition-colors"
            >
              Send Request
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
