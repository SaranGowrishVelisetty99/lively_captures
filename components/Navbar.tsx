"use client";

import React, { useEffect, useState } from "react";
import { X, Menu } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [isOpen]);

  const navItems = ["Home", "Services", "About", "Contact"];

  const handleScroll = (
    e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement | HTMLDivElement>,
    id: string
  ) => {
    e.preventDefault();
    const element = document.getElementById(id);

    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
    setIsOpen(false);
  };

  return (
    <>
      <nav
        className={`
          fixed top-0 left-0 w-full z-[60]
          transition-all duration-500 ease-in-out flex justify-center
          ${
            scrolled || isOpen
              ? "h-20 bg-white/90 backdrop-blur-2xl border-b border-zinc-100 shadow-sm"
              : "h-28 bg-transparent"
          }
        `}
      >
        <div className="relative w-full max-w-7xl h-full px-6 flex items-center justify-between lg:justify-center">
          
          <div className="flex items-center lg:gap-12">
            
            {/* Logo */}
            <div
              onClick={(e) => handleScroll(e, "home")}
              className="text-2xl md:text-3xl font-serif tracking-tight text-zinc-900 cursor-pointer flex-shrink-0"
            >
              Lively<span className="font-light italic">Captures</span>
            </div>

            {/* Desktop-only Links and Button */}
            <div className="hidden lg:flex items-center gap-12">
              <div className="flex items-center gap-8 border-x border-zinc-200 px-12">
                {navItems.map((item) => (
                  <a
                    key={item}
                    href={`#${item.toLowerCase()}`}
                    onClick={(e) => handleScroll(e, item.toLowerCase())}
                    className="text-[11px] uppercase tracking-[0.25em] font-bold text-zinc-500 hover:text-zinc-900 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {item}
                  </a>
                ))}
              </div>

              {/* Updated CTA Button: Wider and Title Case */}
              <button
                onClick={(e) => handleScroll(e, "contact")}
                className="min-w-[180px] px-8 py-3.5 rounded-full bg-zinc-900 text-white text-[13px] font-medium hover:bg-zinc-700 transition-all shadow-md active:scale-95 flex-shrink-0"
              >
                Book Session
              </button>
            </div>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden text-zinc-900 z-[70] p-2"
            aria-label="Toggle Menu"
          >
            {isOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        className={`
          fixed inset-0 z-[55] lg:hidden
          bg-white transition-transform duration-500 ease-in-out
          ${isOpen ? "translate-y-0" : "-translate-y-full"}
        `}
      >
        <div className="flex flex-col items-center justify-center h-full space-y-10 px-6">
          {navItems.map((item, index) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={(e) => handleScroll(e, item.toLowerCase())}
              className={`
                text-3xl font-serif text-zinc-900 transition-all duration-700
                ${isOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}
              `}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {item}
            </a>
          ))}

          {/* Mobile CTA: Also updated to Title Case for consistency */}
          <button
            onClick={(e) => handleScroll(e, "contact")}
            className="mt-10 w-full max-w-[300px] py-6 rounded-full bg-zinc-900 text-white text-[16px] font-medium"
          >
            Book Session
          </button>
        </div>
      </div>
    </>
  );
}