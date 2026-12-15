import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import horizontalLogo from '../assets/brand/vorqix-logo-horizontal.png';

export default function PageLoader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), 650);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-white pointer-events-none"
          aria-hidden="true"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, y: -8, transition: { duration: 0.3 } }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center gap-4 px-6"
          >
            <img
              src={horizontalLogo}
              alt="VORQIX"
              className="h-14 sm:h-16 w-auto object-contain"
            />
            <div className="h-[3px] w-36 overflow-hidden rounded-full bg-[#F2F7FF]">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '100%' }}
                transition={{ duration: 0.6, ease: 'easeInOut' }}
                className="h-full w-full bg-gradient-to-r from-[#02123B] via-[#0060FF] to-[#0099FF]"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
