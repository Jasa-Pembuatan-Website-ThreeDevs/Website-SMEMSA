"use client";

import React from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X } from "lucide-react";

interface NavbarProps {
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
  setPpdbModalOpen: (open: boolean) => void;
}

export function Navbar({
  mobileMenuOpen,
  setMobileMenuOpen,
  setPpdbModalOpen,
}: NavbarProps) {
  return (
    <header
      id="main-nav"
      className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-100 transition-all"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Logo Brand */}
        <div className="flex items-center gap-3">
          {/* Styled Sun Crest of Muhammadiyah */}
          <Image
            src="/Logo.png"
            alt="Muhammadiyah Logo"
            width={50}
            height={50}
            className="object-contain"
          />
          <div>
            <h1 className="font-heading font-extrabold text-lg text-blue-900 tracking-tight leading-none uppercase">
              SMKS MUHAMMADIYAH 1
            </h1>
            <p className="text-xs text-amber-500 font-semibold tracking-widest uppercase mt-1">
              Genteng - Banyuwangi
            </p>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <nav
          id="desktop-links"
          className="hidden lg:flex items-center gap-8 font-medium text-slate-600"
        >
          <a
            href="#hero-section"
            className="hover:text-blue-900 transition-colors"
          >
            Beranda
          </a>
          <a
            href="#sambutan-kepala"
            className="hover:text-blue-900 transition-colors"
          >
            Tentang Kami
          </a>
          <a
            href="#keunggulan"
            className="hover:text-blue-900 transition-colors"
          >
            Fasilitas
          </a>
          <a
            href="#konsentrasi-keahlian"
            className="hover:text-blue-900 transition-colors"
          >
            Keahlian
          </a>
          <a
            href="#mitra-industri"
            className="hover:text-blue-900 transition-colors"
          >
            Kemitraan
          </a>
          <a href="#berita" className="hover:text-blue-900 transition-colors">
            Berita
          </a>
        </nav>

        {/* Call To Action Buttons */}
        <div className="hidden lg:flex items-center gap-4">
          <button
            id="cta-ppdb-nav"
            onClick={() => setPpdbModalOpen(true)}
            className="px-6 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-900 font-semibold text-sm transition-all hover:shadow-lg hover:shadow-amber-500/20 active:scale-95"
          >
            PPDB Online
          </button>
        </div>

        {/* Mobile Menu Toggle Button */}
        <button
          id="mobile-nav-toggle"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 rounded-xl text-slate-600 hover:text-blue-900 hover:bg-slate-50 transition-colors"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <Menu className="w-6 h-6" />
          )}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-t border-slate-100 overflow-hidden"
          >
            <div className="px-4 py-6 space-y-4 max-w-7xl mx-auto">
              <a
                href="#hero-section"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-4 py-2 rounded-lg text-slate-700 hover:bg-slate-50 hover:text-blue-900 font-medium"
              >
                Beranda
              </a>
              <a
                href="#sambutan-kepala"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-4 py-2 rounded-lg text-slate-700 hover:bg-slate-50 hover:text-blue-900 font-medium"
              >
                Tentang Kami
              </a>
              <a
                href="#keunggulan"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-4 py-2 rounded-lg text-slate-700 hover:bg-slate-50 hover:text-blue-900 font-medium"
              >
                Fasilitas
              </a>
              <a
                href="#konsentrasi-keahlian"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-4 py-2 rounded-lg text-slate-700 hover:bg-slate-50 hover:text-blue-900 font-medium"
              >
                Keahlian
              </a>
              <a
                href="#mitra-industri"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-4 py-2 rounded-lg text-slate-700 hover:bg-slate-50 hover:text-blue-900 font-medium"
              >
                Kemitraan
              </a>
              <a
                href="#berita"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-4 py-2 rounded-lg text-slate-700 hover:bg-slate-50 hover:text-blue-900 font-medium"
              >
                Berita
              </a>
              <div className="pt-2">
                <button
                  id="cta-ppdb-mobile"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setPpdbModalOpen(true);
                  }}
                  className="w-full py-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold transition-all text-center"
                >
                  PPDB / Daftar Sekarang
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
