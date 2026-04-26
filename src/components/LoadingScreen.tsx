"use client";

import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import logo from "@/assets/mirasco-logo-transparent.png";

interface LoadingScreenProps {
  visible: boolean;
}

const LoadingScreen = ({ visible }: LoadingScreenProps) => {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[60] flex flex-col items-center justify-center bg-background"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        >
          {/* Radial glow behind logo */}
          <motion.div
            className="absolute h-80 w-80 rounded-full"
            style={{
              background: "radial-gradient(circle, hsl(42 50% 54% / 0.12) 0%, transparent 70%)",
            }}
            animate={{ scale: [1, 1.3, 1], opacity: [0.4, 0.8, 0.4] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          />

          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="relative z-10"
          >
            <Image
              src={logo}
              alt="Mirasco Events"
              width={140}
              height={140}
              className="object-contain"
              priority
            />
          </motion.div>

          <motion.span
            className="relative z-10 mt-6 font-body text-xs uppercase tracking-[0.4em] font-medium text-white/70 ml-2"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            Mirasco Events
          </motion.span>
          {/* Loading bar */}
          <motion.div
            className="relative z-10 mt-8 h-px w-32 overflow-hidden rounded-full bg-border"
          >
            <motion.div
              className="h-full bg-primary"
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: 2.2, ease: [0.25, 0.46, 0.45, 0.94] }}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default LoadingScreen;
