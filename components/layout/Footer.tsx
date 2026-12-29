"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { contactInfo } from "@/lib/data";

const links = [
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  const [isHovered, setIsHovered] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const handleMouseEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setIsHovered(false);
    }, 250);
  };

  return (
    <footer className="relative overflow-hidden border-t border-dark-border bg-dark-bg">
      <motion.div
        className="pointer-events-none absolute -bottom-20 left-0 right-0 text-center font-bebas text-[18vw] leading-none text-white/[0.02]"
        initial={{ x: "0%" }}
        whileInView={{ x: "-10%" }}
        viewport={{ once: false }}
        transition={{ duration: 20, repeat: Infinity, repeatType: "reverse" }}
      >
        GAIT ENGINEERS
      </motion.div>

      <div className="container-gait relative py-20">
        <div className="flex flex-col gap-12 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <Link href="/" className="inline-block">
              <Image
                src="/no-bg-logo-main.png"
                alt="GAIT Engineers"
                width={160}
                height={94}
                className="mb-6 h-24 w-auto"
              />
            </Link>
            <p className="anime-reveal-left max-w-xs font-dm text-sm text-muted">
              Precision non-ferrous castings & SPM — Bangalore, India.
            </p>
          </div>

          <nav className="anime-stagger flex flex-wrap gap-x-12 gap-y-4">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="anime-reveal anime-magnetic group flex items-center gap-1 font-mono text-xs uppercase tracking-widest text-muted transition-colors hover:text-primary"
              >
                {link.label}
                <ArrowUpRight
                  size={12}
                  className="opacity-0 transition-all group-hover:opacity-100"
                />
              </Link>
            ))}
          </nav>

          <div className="font-mono text-xs text-muted">
            <a href={`tel:${contactInfo.phone}`} className="block hover:text-primary">
              {contactInfo.phone}
            </a>
            <a
              href={`mailto:${contactInfo.email}`}
              className="mt-2 block hover:text-primary"
            >
              {contactInfo.email}
            </a>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-dark-border pt-8 sm:flex-row">
          <p className="font-mono text-[10px] text-[#4a4a4a]">
            <span className="font-dm text-[10px]">©</span>{new Date().getFullYear()} Gait Engineering Works
          </p>
          <div
            className="relative inline-flex"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            <AnimatePresence>
              {isHovered && (
                <motion.div
                  initial={{ opacity: 0, y: 14, scale: 0.92, filter: "blur(10px)" }}
                  animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: 8, scale: 0.94, filter: "blur(6px)" }}
                  transition={{
                    type: "spring",
                    stiffness: 300,
                    damping: 24,
                    mass: 0.8,
                  }}
                  className="pointer-events-auto absolute bottom-full right-0 mb-4 z-50 w-72 sm:w-80 rounded-2xl border border-white/20 bg-[#0c1017]/95 p-5 backdrop-blur-2xl shadow-[0_20px_50px_rgba(0,0,0,0.8),0_0_30px_rgba(255,255,255,0.08)]"
                  onMouseEnter={handleMouseEnter}
                  onMouseLeave={handleMouseLeave}
                >
                  <div className="absolute -top-px left-8 right-8 h-px bg-gradient-to-r from-transparent via-primary to-transparent" />
                  
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-sans text-sm font-semibold text-white leading-snug">
                      Want a website like this?
                    </p>
                    <Sparkles className="h-4 w-4 shrink-0 text-primary/80" />
                  </div>
                  <p className="mt-1.5 font-dm text-xs text-muted leading-relaxed">
                    We design & build ultra-smooth, high-performance web applications tailored for your brand.
                  </p>

                  <a
                    href="https://dotwork.nivet2006.in/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/btn mt-4 flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-2.5 font-mono text-xs font-semibold text-black transition-all hover:bg-primary hover:text-black hover:shadow-[0_0_20px_rgba(255,255,255,0.3)]"
                  >
                    <span>Visit Dot Work</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                  </a>
                </motion.div>
              )}
            </AnimatePresence>

            <motion.a
              href="https://dotwork.nivet2006.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="relative inline-flex"
              aria-label="Dot Work"
              initial="rest"
              whileHover="hover"
              whileTap="tap"
            >
              <motion.span
                className="pointer-events-none absolute inset-0 -inset-x-8 -inset-y-4 rounded-full blur-2xl"
                style={{
                  background:
                    "radial-gradient(circle, rgba(255, 255, 255, 0.45) 0%, rgba(255, 255, 255, 0.1) 40%, transparent 70%)",
                }}
                variants={{
                  rest: { opacity: 0.5, scale: 1 },
                  hover: { opacity: 1, scale: 1.2 },
                  tap: { opacity: 0.8, scale: 1.05 },
                }}
                transition={{ type: "spring", stiffness: 300, damping: 22 }}
              />
              <motion.span
                variants={{
                  rest: {
                    scale: 1,
                    filter: "drop-shadow(0 0 8px rgba(255,255,255,0.2))",
                  },
                  hover: {
                    scale: 1.05,
                    filter:
                      "drop-shadow(0 0 10px rgba(255,255,255,0.95)) drop-shadow(0 0 20px rgba(255,255,255,0.6)) drop-shadow(0 0 35px rgba(255,255,255,0.3))",
                  },
                  tap: { scale: 0.98 },
                }}
                transition={{ type: "spring", stiffness: 380, damping: 24 }}
              >
                <Image
                  src="/dot-work-white.png"
                  alt="Dot Work"
                  width={240}
                  height={160}
                  className="relative z-10 h-20 w-auto sm:h-24"
                />
              </motion.span>
            </motion.a>
          </div>
        </div>
      </div>
    </footer>
  );
}
