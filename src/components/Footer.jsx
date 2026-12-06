import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="border-t border-[#F5F3ED]/10 bg-[#171918] px-6 pb-24 pt-16 text-[#C9CBC7] sm:px-12 md:pb-16 lg:px-20">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-10 md:flex-row md:items-end">
        <div>
          <div className="flex items-center gap-2.5 text-[#F5F3ED]">
            <span className="h-2.5 w-2.5 rounded-full bg-[#B9DCCD]" />
            <span className="font-display text-lg font-bold tracking-[0.22em]">
              MayankK
            </span>
          </div>
          <p className="mt-3 text-xs uppercase tracking-[0.24em] text-[#C9CBC7]/70">
            Beyond Sound. Beyond Ordinary.
          </p>
          <p className="mt-4 max-w-md text-xs leading-relaxed text-[#C9CBC7]/60">
            MayankK Air Pro is a fictional luxury consumer electronics showcase created as an
            interactive 3D product storytelling experience. Pricing, specifications, and
            checkout flows are illustrative demonstrations only.
          </p>
        </div>

        <div className="flex flex-wrap gap-6 text-xs uppercase tracking-[0.18em]">
          <Link to="/" className="hover:text-[#F5F3ED]">
            Experience
          </Link>
          <Link to="/product" className="hover:text-[#F5F3ED]">
            3D Studio
          </Link>
          <Link to="/specifications" className="hover:text-[#F5F3ED]">
            Specifications
          </Link>
        </div>
      </div>
    </footer>
  );
}
