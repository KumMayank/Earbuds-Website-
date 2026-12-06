import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Navbar from '../components/Navbar';
import SpecsSection from '../components/SpecsSection';
import Footer from '../components/Footer';

export default function SpecificationsPage() {
  return (
    <div className="min-h-screen bg-[#E8E8E4] text-[#171918]">
      <Navbar isLightScene isAtTop={false} />
      <div className="mx-auto max-w-7xl px-6 pt-28 sm:px-12 lg:px-20">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#171918]/70 hover:text-[#171918]"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Interactive Experience
        </Link>
      </div>
      <SpecsSection />
      <Footer />
    </div>
  );
}
