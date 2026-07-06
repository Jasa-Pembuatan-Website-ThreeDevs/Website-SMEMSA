"use client";

import React from "react";
import Image from "next/image";
import { ChevronRight, Clock } from "lucide-react";
import { NEWS } from "@/lib/data";

export function BeritaSection() {
  return (
    <section id="berita" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight leading-tight">
            Berita & Agenda Kegiatan Terbaru
          </h2>

          <p className="text-slate-600">
            Ikuti terus kabar prestasi, liputan aktivitas, serta informasi
            penting seputar SMKS Muhammadiyah 1 Genteng.
          </p>
        </div>

        {/* Grid of 3 Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {NEWS.map((item) => (
            <article
              key={item.id}
              className="bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col group"
            >
              {/* Thumbnail */}
              <div className="relative aspect-[3/2] bg-slate-100 overflow-hidden">
                <Image
                  src={item.image}
                  alt={`Gambar berita seputar ${item.title}`}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />

                {/* Category Stamp */}
                <span className="absolute top-4 left-4 px-3 py-1.5 bg-amber-400 text-slate-900 font-bold text-[10px] uppercase tracking-wider rounded-lg shadow-md">
                  {item.category}
                </span>
              </div>

              {/* Content */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  {/* Date */}
                  <div className="flex items-center gap-2 text-slate-400 text-xs font-semibold mb-3">
                    <Clock className="w-3.5 h-3.5" /> {item.date}
                  </div>

                  {/* Title */}
                  <h3 className="font-heading font-bold text-lg text-slate-900 group-hover:text-blue-900 transition-colors leading-snug">
                    {item.title}
                  </h3>

                  {/* Excerpt */}
                  <p className="text-slate-500 text-xs mt-3 leading-relaxed">
                    {item.excerpt}
                  </p>
                </div>

                {/* Read More link */}
                <div className="pt-6 mt-6 border-t border-slate-50 flex items-center gap-2 text-blue-900 font-bold text-xs group-hover:text-amber-500 transition-colors">
                  Selengkapnya <ChevronRight className="w-4 h-4" />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
