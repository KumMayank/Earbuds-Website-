import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function LoadingScreen({ isLoaded }) {
  return (
    <AnimatePresence>
      {!isLoaded && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#171918] text-[#F5F3ED]"
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="flex flex-col items-center gap-5"
          >
            <div className="flex items-center gap-3">
              <span className="inline-flex h-2.5 w-2.5 rounded-full bg-[#B9DCCD] animate-pulse" />
              <span className="font-display text-2xl font-semibold tracking-[0.24em]">
                MayankK
              </span>
            </div>
            <p className="text-xs uppercase tracking-[0.3em] text-[#C9CBC7]/70">
              Preparing Studio Stage
            </p>
            <div className="h-[1px] w-44 overflow-hidden bg-[#F5F3ED]/15">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '100%' }}
                transition={{ repeat: Infinity, duration: 1.25, ease: 'easeInOut' }}
                className="h-full w-1/2 bg-[#B9DCCD]"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
