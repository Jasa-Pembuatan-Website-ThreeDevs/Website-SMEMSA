"use client";

import React, { useRef } from "react";
import { Building2 } from "lucide-react";
import { PARTNERS } from "@/lib/data";

export function MitraIndustriSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const doubled = [...PARTNERS, ...PARTNERS].map((p) => ({
    ...p,
    featured: p.highlight,
  }));

  return (
    <section id="mitra-industri" className="py-20 bg-[#0a2463] overflow-hidden relative">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PHBhdGggZD0iTTM2IDE0YzAgMi0xLjYgMy42LTMuNiAzLjZTMjguOCAxNiAyOC44IDE0czEuNi0zLjYgMy42LTMuNlMzNiAxMiAzNiAxNHoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-30" />

      <div className="max-w-7xl mx-auto px-6 mb-10 text-center relative z-10">
        <div className="inline-flex items-center gap-2 text-[#f5c518] text-sm font-semibold font-[Poppins] mb-3">
          <div className="w-8 h-0.5 bg-[#f5c518]" />
          MITRA INDUSTRI / DUDIKA
          <div className="w-8 h-0.5 bg-[#f5c518]" />
        </div>
        <h2 className="font-[Poppins] font-black text-3xl text-white">
          Dipercaya Puluhan Perusahaan Ternama
        </h2>
      </div>

      {/* Featured partner */}
      <div className="flex justify-center mb-10 relative z-10">
        <div className="bg-[#f5c518] text-[#0a2463] rounded-2xl px-8 py-4 flex items-center gap-3 shadow-xl shadow-yellow-500/20">
          <Building2 className="w-6 h-6" />
          <div>
            <div className="font-[Poppins] font-black text-lg">PT. HUMMATECH</div>
            <div className="font-[Inter] text-xs font-medium opacity-70">Mitra Utama — Jurusan IT</div>
          </div>
          <div className="ml-4 bg-[#0a2463] text-[#f5c518] text-xs font-bold px-3 py-1 rounded-full font-[Poppins]">
            MITRA UTAMA
          </div>
        </div>
      </div>

      {/* Scrolling carousel */}
      <div className="relative overflow-hidden">
        <div
          ref={trackRef}
          className="flex gap-6 w-max"
          style={{ animation: "scroll-left 30s linear infinite" }}
        >
          {doubled.map((p, i) => (
            <div
              key={i}
              className={`flex-shrink-0 rounded-xl px-6 py-3 flex items-center gap-3 font-[Poppins] font-semibold text-sm ${
                p.featured
                  ? "bg-[#f5c518]/20 border border-[#f5c518]/40 text-[#f5c518]"
                  : "bg-white/10 border border-white/15 text-white"
              }`}
            >
              <Building2 className="w-4 h-4 opacity-60" />
              {p.name}
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800;900&display=swap');
        
        #mitra-industri {
          font-family: 'Poppins', sans-serif;
        }

        @keyframes scroll-left {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
}
