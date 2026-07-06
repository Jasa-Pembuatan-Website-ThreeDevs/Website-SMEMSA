"use client";

import React from "react";
import { ChevronRight } from "lucide-react";
import { FACILITIES } from "@/lib/data";

interface FasilitasSectionProps {
  setPpdbModalOpen: (open: boolean) => void;
}

export function FasilitasSection({ setPpdbModalOpen }: FasilitasSectionProps) {
  return (
    <section
      id="keunggulan"
      className="py-24 bg-slate-50/70 border-y border-slate-100"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16 items-start">
          {/* Header left stacked */}
          <div className="lg:col-span-4 space-y-4 lg:sticky lg:top-24">
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight leading-tight">
              Fasilitas Premium untuk Menunjang Kompetensi Belajar Anda
            </h2>

            <p className="text-slate-600 leading-relaxed">
              Kami menyediakan sarana pembelajaran kelas satu standar
              profesional industri agar proses transfer keahlian berjalan
              optimal dan efisien.
            </p>

            <div className="pt-4">
              <button
                onClick={() => setPpdbModalOpen(true)}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-900 text-white font-bold text-sm hover:bg-blue-800 transition-all shadow-md shadow-blue-900/10 hover:shadow-lg hover:shadow-blue-900/20 active:scale-95"
              >
                Daftar PPDB Sekarang <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Grid 3x2 on the right */}
          <div className="lg:col-span-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {FACILITIES.map((fac) => {
                const IconComp = fac.icon;
                // Bento Grid Background Diversity
                let cardStyle =
                  "bg-white p-6 rounded-2xl border border-slate-100 hover:border-blue-900/10 shadow-sm hover:shadow-md transition-all group";
                let iconBgStyle =
                  "w-12 h-12 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center mb-4 transition-colors group-hover:bg-blue-900 group-hover:text-amber-400";
                let titleStyle =
                  "font-heading font-bold text-lg text-slate-900 group-hover:text-blue-900 transition-colors";
                let descStyle = "text-slate-500 text-sm mt-2 leading-relaxed";

                if (fac.id === 3) {
                  // Soft blue/navy theme for Islamic & religious
                  cardStyle =
                    "bg-gradient-to-br from-blue-900 to-blue-950 p-6 rounded-2xl border border-blue-950/20 text-white shadow-md hover:shadow-lg transition-all group";
                  iconBgStyle =
                    "w-12 h-12 rounded-xl bg-white/10 text-amber-400 flex items-center justify-center mb-4 transition-colors group-hover:bg-white/20";
                  titleStyle =
                    "font-heading font-bold text-lg text-white group-hover:text-amber-400 transition-colors";
                  descStyle = "text-blue-100 text-sm mt-2 leading-relaxed";
                } else if (fac.id === 5) {
                  // Creative amber / yellow theme for DKV studio
                  cardStyle =
                    "bg-gradient-to-br from-amber-400 to-amber-500 p-6 rounded-2xl border border-amber-500/20 text-slate-900 shadow-md hover:shadow-lg transition-all group";
                  iconBgStyle =
                    "w-12 h-12 rounded-xl bg-white/20 text-slate-900 flex items-center justify-center mb-4 transition-colors group-hover:bg-white/30";
                  titleStyle =
                    "font-heading font-bold text-lg text-slate-900 transition-colors";
                  descStyle = "text-slate-800 text-sm mt-2 leading-relaxed";
                }

                return (
                  <div key={fac.id} className={cardStyle}>
                    <div className={iconBgStyle}>
                      <IconComp className="w-6 h-6" strokeWidth={1.75} />
                    </div>

                    <h3 className={titleStyle}>{fac.title}</h3>

                    <p className={descStyle}>{fac.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
