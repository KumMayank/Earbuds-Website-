import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { SAMPLE_SPECIFICATIONS } from '../data/productData';

export default function SpecsSection() {
  return (
    <section
      id="scene-10"
      className="bg-[#E8E8E4] px-6 py-28 text-[#171918] sm:px-12 lg:px-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-8 border-b border-[#171918]/15 pb-12 md:flex-row md:items-end">
          <div>
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.3em] text-[#171918]/60">
              10 / SPECIFICATIONS
            </p>
            <h2 className="font-display text-4xl font-semibold leading-[1.03] sm:text-6xl">
              Pure Precision.
            </h2>
          </div>

          <div className="flex flex-col items-start gap-3 md:items-end">
            <span className="rounded-full border border-[#171918]/20 bg-[#F5F3ED] px-3.5 py-1 text-[11px] font-medium text-[#171918]/80">
              Sample Content Notice: Configurable illustrative specifications
            </span>
            <Link
              to="/specifications"
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#171918] hover:opacity-70"
            >
              Dedicated Spec Route <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {/* Clean Editorial Hairline Table */}
        <div className="divide-y divide-[#171918]/12">
          {SAMPLE_SPECIFICATIONS.map((spec, idx) => (
            <motion.div
              key={spec.label}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: idx * 0.04 }}
              className="grid gap-3 py-6 md:grid-cols-12 md:items-center"
            >
              <div className="md:col-span-4">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#171918]/55">
                  {spec.label}
                </p>
              </div>
              <div className="md:col-span-5">
                <p className="font-display text-lg font-medium text-[#171918] sm:text-xl">
                  {spec.value}
                </p>
              </div>
              <div className="md:col-span-3 md:text-right">
                <p className="text-xs text-[#171918]/60">{spec.note}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
