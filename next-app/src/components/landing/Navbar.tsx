"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useApp } from "@/context/AppContext";
import { Logo } from "../shared/Logo";
import { Menu, X, Smartphone } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export const Navbar: React.FC = () => {
  const { isAuthenticated, logout } = useApp();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Services", href: "/services" },
    { label: "About", href: "/about" },
    { label: "Security", href: "/security" },
    { label: "Support", href: "/support" },
    { label: "FAQ", href: "/support#faq" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-white/98 backdrop-blur-md border-b border-gray-100 py-3 shadow-sm"
            : "bg-transparent py-5"
        }`}
      >
        <div className="container mx-auto px-6 flex items-center justify-between gap-4">
          
          {/* Left Logo + Links */}
          <div className="flex items-center gap-8 shrink-0">
            <Logo size="md" />
            <nav className="hidden xl:flex items-center gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="font-sans text-xs font-bold uppercase tracking-wider text-gray-500 hover:text-[#010203] transition-colors duration-150"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Right Actions */}
          <div className="hidden md:flex items-center gap-5 shrink-0">
            {isAuthenticated ? (
              <>
                <Link
                  href="/dashboard"
                  className="font-body text-xs font-semibold uppercase tracking-wider text-[#010203] hover:text-[#D8524B] transition-colors"
                >
                  Dashboard
                </Link>
                <button
                  onClick={logout}
                  className="font-body text-xs font-semibold uppercase tracking-wider text-gray-500 hover:text-[#010203] transition-colors cursor-pointer"
                >
                  Log out
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="font-body text-xs font-semibold uppercase tracking-wider text-gray-600 hover:text-[#010203] px-2 py-1.5 transition-colors"
                >
                  Log in
                </Link>
                <Link
                  href="/signup"
                  className="font-body text-xs font-semibold uppercase tracking-wider bg-[#D8524B] text-white hover:bg-[#c0433d] px-5 py-2.5 rounded-full shadow-lg shadow-[#D8524B]/15 hover:shadow-xl hover:shadow-[#D8524B]/20 transition-all duration-200"
                >
                  Get Started
                </Link>
              </>
            )}
          </div>

          {/* Mobile Toggler */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-1.5 text-gray-700 hover:text-[#010203] focus:outline-none"
            aria-label="Toggle Menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="fixed top-[60px] left-0 right-0 bg-white border-b border-gray-100 shadow-lg z-40 md:hidden overflow-hidden"
          >
            <div className="container mx-auto px-6 py-6 flex flex-col gap-5">
              
              {/* Links */}
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="font-body text-sm font-semibold uppercase tracking-wider text-gray-700 hover:text-[#010203] py-1"
                >
                  {link.label}
                </Link>
              ))}
              
              <hr className="border-gray-100" />
              
              {/* Authentication */}
              <div className="flex flex-col gap-3">
                {isAuthenticated ? (
                  <>
                    <Link
                      href="/dashboard"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="w-full text-center font-body text-xs font-semibold uppercase tracking-wider border-2 border-[#D8524B] text-[#D8524B] py-3 rounded-full"
                    >
                      Dashboard
                    </Link>
                    <button
                      onClick={() => {
                        logout();
                        setIsMobileMenuOpen(false);
                      }}
                      className="w-full text-center font-body text-xs font-semibold uppercase tracking-wider border border-gray-200 text-gray-500 py-3 rounded-full cursor-pointer"
                    >
                      Log out
                    </button>
                  </>
                ) : (
                  <>
                    <Link
                      href="/login"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="w-full text-center font-body text-xs font-semibold uppercase tracking-wider border border-gray-200 text-gray-700 py-3 rounded-full hover:bg-gray-50"
                    >
                      Log in
                    </Link>
                    <Link
                      href="/signup"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="w-full text-center font-body text-xs font-semibold uppercase tracking-wider bg-[#D8524B] text-white hover:bg-[#c0433d] py-3.5 rounded-full shadow-lg shadow-[#D8524B]/15 transition-all duration-200"
                    >
                      Get Started
                    </Link>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
export default Navbar;
