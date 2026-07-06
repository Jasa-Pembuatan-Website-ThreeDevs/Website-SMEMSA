"use client";

import React from "react";
import {
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Award,
} from "lucide-react";

interface HeroSectionProps {
  setPpdbModalOpen: (open: boolean) => void;
}

export function HeroSection({ setPpdbModalOpen }: HeroSectionProps) {
  return (
    <section
      id="hero-section"
      className="relative bg-gradient-to-b from-blue-50/50 via-white to-white pt-10 pb-24 overflow-hidden"
    >
      {/* Abstract Background Curves */}
      <div className="absolute top-0 right-0 w-[50vw] h-[50vw] bg-blue-900/5 rounded-full blur-3xl -z-10 transform translate-x-1/3 -translate-y-1/3" />
      <div className="absolute bottom-0 left-0 w-[40vw] h-[40vw] bg-amber-500/5 rounded-full blur-3xl -z-10 transform -translate-x-1/4 translate-y-1/4" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Subtitle */}
        <div className="text-center max-w-4xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-blue-900 font-semibold text-xs tracking-wide uppercase">
            <Sparkles className="w-4 h-4 text-amber-500" />
            SMK Rujukan Nasional Berbasis Digital
          </div>

          <h1 className="font-heading font-extrabold text-4xl sm:text-5xl lg:text-6xl text-slate-900 tracking-tight leading-tight">
            Sekolah Vokasi Islami, Berkemajuan & Berwawasan Digital
          </h1>

          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Mendidik generasi cerdas digital dengan dasar akhlak mulia dan
            kompetensi vokasi unggul siap kerja global.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <button
              id="hero-primary-cta"
              onClick={() => setPpdbModalOpen(true)}
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-blue-900 text-white font-bold text-base shadow-lg shadow-blue-900/20 hover:bg-blue-800 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              Daftar PPDB Online
            </button>
            <a
              href="#konsentrasi-keahlian"
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-white text-slate-700 hover:text-blue-950 font-bold text-base border border-slate-200 hover:border-slate-300 shadow-sm hover:shadow transition-all flex items-center justify-center gap-2"
            >
              Eksplor Jurusan <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* MAIN HERO IMAGE & OVERLAPPING GRAPHIC */}
        <div className="relative mt-16 max-w-5xl mx-auto">
          {/* Background Arch/Curve behind student cutout */}
          <div className="absolute inset-x-0 bottom-0 top-12 bg-gradient-to-t from-blue-900 to-blue-800 rounded-3xl -z-10 shadow-2xl shadow-blue-900/30 overflow-hidden">
            {/* Islamic Pattern Overlay */}
            <div className="absolute inset-0 opacity-10 mix-blend-overlay">
              <svg
                width="100%"
                height="100%"
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  <pattern
                    id="grid"
                    width="40"
                    height="40"
                    patternUnits="userSpaceOnUse"
                  >
                    <rect width="40" height="40" fill="none" />
                    <path
                      d="M 40 0 L 0 0 0 40"
                      fill="none"
                      stroke="white"
                      strokeWidth="1"
                    />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#grid)" />
              </svg>
            </div>
            <div className="absolute bottom-0 inset-x-0 h-48 bg-gradient-to-t from-blue-950/80 to-transparent" />
          </div>

          {/* School Activity / Students High-Fidelity Placeholder Illustration */}
          <div className="relative pt-8 px-6 sm:px-12 flex justify-center items-end min-h-[300px] sm:min-h-[420px]">
            {/* Interactive Virtual Avatar Stage showing modern vocational students */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6 max-w-4xl w-full text-white/95 pb-16 z-10 relative">
              {/* Student Avatar 1 */}
              <div className="flex flex-col items-center text-center p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 shadow-lg hover:bg-white/15 transition-all">
                <div className="w-16 h-16 rounded-full bg-amber-400 border-2 border-white flex items-center justify-center text-slate-900 text-xl font-black mb-3">
                  🎓
                </div>
                <h3 className="font-heading font-bold text-sm">
                  Ahmad Fathan
                </h3>
                <p className="text-xs text-amber-300 font-semibold mt-1">
                  Lulusan RPL - PT. Hummatech
                </p>
              </div>

              {/* Student Avatar 2 */}
              <div className="flex flex-col items-center text-center p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 shadow-lg hover:bg-white/15 transition-all">
                <div className="w-16 h-16 rounded-full bg-sky-400 border-2 border-white flex items-center justify-center text-slate-900 text-xl font-black mb-3">
                  💻
                </div>
                <h3 className="font-heading font-bold text-sm">Siti Rahma</h3>
                <p className="text-xs text-sky-200 font-semibold mt-1">
                  Siswa Aktif DKV - Kreator Video
                </p>
              </div>

              {/* Student Avatar 3 - Hidden on Mobile */}
              <div className="hidden md:flex flex-col items-center text-center p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 shadow-lg hover:bg-white/15 transition-all col-span-2 md:col-span-1">
                <div className="w-16 h-16 rounded-full bg-emerald-400 border-2 border-white flex items-center justify-center text-slate-900 text-xl font-black mb-3">
                  ⚙️
                </div>
                <h3 className="font-heading font-bold text-sm">
                  Bagas Saputra
                </h3>
                <p className="text-xs text-emerald-300 font-semibold mt-1">
                  Siswa Aktif TKJ - Cisco Certified
                </p>
              </div>
            </div>

            {/* Decorative High contrast tags */}
            <div className="absolute top-16 left-6 sm:left-12 bg-amber-400 text-slate-900 px-4 py-2 rounded-2xl font-bold text-xs sm:text-sm shadow-lg flex items-center gap-2 transform -rotate-2 hover:rotate-0 transition-transform">
              <CheckCircle2 className="w-4 h-4 text-slate-900" /> Vokasi
              Unggulan Kemendikbud
            </div>
            <div className="absolute top-24 right-6 sm:right-12 bg-white/95 text-blue-900 px-4 py-2 rounded-2xl font-bold text-xs sm:text-sm shadow-lg flex items-center gap-2 transform rotate-2 hover:rotate-0 transition-transform">
              <Award className="w-4 h-4 text-amber-500" /> Akreditasi A
              (Unggul)
            </div>
          </div>

          {/* FLOATING COMPONENT - OVERLAPPING STATISTICS BAR */}
          <div
            id="stat-bar"
            className="absolute bottom-0 inset-x-0 transform translate-y-1/2 px-4 sm:px-12"
          >
            <div className="bg-blue-900 border-2 border-blue-800 rounded-2xl shadow-xl shadow-blue-950/20 py-6 sm:py-8 px-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-center divide-y md:divide-y-0 md:divide-x divide-blue-800/60">
              {/* Stat item 1 */}
              <div className="pt-4 md:pt-0">
                <div className="text-3xl sm:text-4xl font-heading font-extrabold text-amber-400">
                  7
                </div>
                <div className="text-xs sm:text-sm text-blue-100 font-medium mt-1">
                  Konsentrasi Keahlian
                </div>
              </div>

              {/* Stat item 2 */}
              <div className="pt-4 md:pt-0">
                <div className="text-3xl sm:text-4xl font-heading font-extrabold text-amber-400">
                  50+
                </div>
                <div className="text-xs sm:text-sm text-blue-100 font-medium mt-1">
                  Mitra DUDIKA Aktif
                </div>
              </div>

              {/* Stat item 3 */}
              <div className="pt-4 md:pt-0">
                <div className="text-3xl sm:text-4xl font-heading font-extrabold text-amber-400">
                  1.500+
                </div>
                <div className="text-xs sm:text-sm text-blue-100 font-medium mt-1">
                  Siswa Berprestasi
                </div>
              </div>

              {/* Stat item 4 */}
              <div className="pt-4 md:pt-0">
                <div className="text-3xl sm:text-4xl font-heading font-extrabold text-amber-400">
                  94%
                </div>
                <div className="text-xs sm:text-sm text-blue-100 font-medium mt-1">
                  Tingkat Serapan Kerja
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
