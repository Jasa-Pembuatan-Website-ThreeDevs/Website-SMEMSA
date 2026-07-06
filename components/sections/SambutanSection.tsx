"use client";

import React from "react";
import Image from "next/image";
import { Quote } from "lucide-react";

export function SambutanSection() {
  return (
    <section id="sambutan-kepala" className="pt-32 pb-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left side: Masked Photo with accents */}
          <div className="lg:col-span-5 flex justify-center relative">
            {/* Dynamic Frame Ornaments */}
            <div className="absolute -top-4 -left-4 w-24 h-24 border-t-4 border-l-4 border-blue-900 rounded-tl-3xl -z-10" />
            <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b-4 border-r-4 border-amber-500 rounded-br-3xl -z-10" />

            <div className="relative w-full max-w-[340px] aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white bg-slate-100">
              <Image
                src="/Wahid.png"
                alt="Foto Kepala Sekolah SMKS Muhammadiyah 1 Genteng"
                fill
                className="object-cover"
                referrerPolicy="no-referrer"
                unoptimized
              />

              {/* Name Label */}
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-blue-950 via-blue-900/90 to-transparent p-6 text-white text-center">
                <h3 className="font-heading font-bold text-lg leading-tight">
                  Wahid Wahyudi, S.E, M.M
                </h3>
                <p className="text-xs text-amber-400 font-medium mt-1">
                  Kepala Sekolah SMKS Muhammadiyah 1 Genteng
                </p>
              </div>
            </div>

            {/* Decorative Circle Accent */}
            <div className="absolute -bottom-6 -left-6 w-16 h-16 rounded-full bg-amber-100 flex items-center justify-center text-slate-800 font-bold shadow-md">
              ⭐
            </div>
          </div>

          {/* Right side: Sambutan details */}
          <div className="lg:col-span-7 space-y-6">
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight leading-tight">
              Mempersiapkan Generasi Unggul Siap Kerja dan Berakhlak Mulia
            </h2>

            <div className="text-slate-600 space-y-4 leading-relaxed">
              <p>Assalamu&apos;alaikum Warahmatullahi Wabarakatuh,</p>
              <p>
                Selamat datang di portal resmi SMKS Muhammadiyah 1 Genteng.
                Kami bangga mempersembahkan institusi pendidikan vokasi yang
                tidak hanya mengedepankan aspek keahlian teknis (hard skills),
                namun juga membina karakter berlandaskan keimanan serta
                keislaman yang kuat.
              </p>
              <p>
                Di era transformasi digital ini, kami menyelaraskan kurikulum
                dengan dinamika industri modern (DUDIKA) guna melahirkan
                lulusan yang adaptif, inovatif, dan berdaya saing global.
                Bersama sinergi guru profesional dan infrastruktur memadai,
                kami siap mendampingi putra-putri Anda menggapai karier impian
                mereka.
              </p>
            </div>

            {/* Styled Quote */}
            <div className="p-6 bg-slate-50 border-l-4 border-amber-500 rounded-r-2xl relative">
              <Quote className="absolute right-4 top-4 w-12 h-12 text-slate-200/50 transform -scale-y-100 rotate-180" />
              <p className="font-heading font-semibold text-slate-900 italic leading-relaxed text-sm">
                Komitmen kami bukan sekadar mendidik hingga lulus, melainkan
                membimbing karakter mereka hingga siap berkontribusi nyata
                bagi umat dan bangsa.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
