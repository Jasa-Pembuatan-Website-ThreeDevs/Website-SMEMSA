"use client";

import React from "react";
import {
  MapPin,
  Phone,
  Mail,
  Facebook,
  Instagram,
  Youtube,
  Globe,
} from "lucide-react";

interface FooterProps {
  setActiveMajor: (major: string) => void;
}

export function Footer({ setActiveMajor }: FooterProps) {
  return (
    <footer
      id="main-footer"
      className="bg-[#051A2E] text-slate-300 pt-20 pb-10 border-t border-blue-950"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-blue-950">
          {/* Column 1: School Identity */}
          <div className="lg:col-span-4 space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-900 flex items-center justify-center text-white shrink-0">
                <svg
                  viewBox="0 0 100 100"
                  className="w-7 h-7 fill-amber-400"
                  aria-hidden="true"
                >
                  <circle cx="50" cy="50" r="16" className="fill-amber-400" />
                  {Array.from({ length: 12 }).map((_, i) => (
                    <path
                      key={i}
                      d="M50 8 L54 26 L46 26 Z"
                      transform={`rotate(${i * 30} 50 50)`}
                      className="fill-amber-400"
                    />
                  ))}
                </svg>
              </div>
              <div>
                <h4 className="font-heading font-bold text-base text-white uppercase tracking-tight leading-none">
                  SMKS Muhammadiyah 1
                </h4>
                <p className="text-[10px] text-amber-400 font-bold tracking-widest uppercase mt-1">
                  Genteng - Banyuwangi
                </p>
              </div>
            </div>

            <div className="space-y-3.5 text-xs text-slate-400">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>
                  Jl. KH Hasyim Asy&apos;ari, Dusun Kopen, Genteng Kulon, Kec.
                  Genteng, Kabupaten Banyuwangi, Jawa Timur 68465
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                <span>(0333) 845131</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                <span>info@smkmuh1genteng.sch.id</span>
              </div>
            </div>

            {/* Social links */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href="#"
                className="w-9 h-9 rounded-xl bg-white/5 hover:bg-white/10 flex items-center justify-center text-slate-300 hover:text-white transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-xl bg-white/5 hover:bg-white/10 flex items-center justify-center text-slate-300 hover:text-white transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-xl bg-white/5 hover:bg-white/10 flex items-center justify-center text-slate-300 hover:text-white transition-colors"
                aria-label="Youtube"
              >
                <Youtube className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-xl bg-white/5 hover:bg-white/10 flex items-center justify-center text-slate-300 hover:text-white transition-colors"
                aria-label="Website"
              >
                <Globe className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="font-heading font-bold text-white text-sm uppercase tracking-wider">
              Tautan Cepat
            </h4>
            <nav className="flex flex-col gap-2.5 text-xs text-slate-400">
              <a
                href="#hero-section"
                className="hover:text-amber-400 transition-colors"
              >
                Beranda
              </a>
              <a
                href="#sambutan-kepala"
                className="hover:text-amber-400 transition-colors"
              >
                Sambutan Kepala
              </a>
              <a
                href="#keunggulan"
                className="hover:text-amber-400 transition-colors"
              >
                Fasilitas Sekolah
              </a>
              <a
                href="#konsentrasi-keahlian"
                className="hover:text-amber-400 transition-colors"
              >
                Konsentrasi Keahlian
              </a>
              <a
                href="#mitra-industri"
                className="hover:text-amber-400 transition-colors"
              >
                Mitra Industri
              </a>
              <a
                href="#berita"
                className="hover:text-amber-400 transition-colors"
              >
                Berita & Informasi
              </a>
            </nav>
          </div>

          {/* Column 3: Pilihan Jurusan */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="font-heading font-bold text-white text-sm uppercase tracking-wider">
              Konsentrasi Keahlian
            </h4>
            <nav className="flex flex-col gap-2.5 text-xs text-slate-400">
              <a
                href="#konsentrasi-keahlian"
                onClick={() => setActiveMajor("rpl")}
                className="hover:text-amber-400 transition-colors"
              >
                Rekayasa Perangkat Lunak
              </a>
              <a
                href="#konsentrasi-keahlian"
                onClick={() => setActiveMajor("tkj")}
                className="hover:text-amber-400 transition-colors"
              >
                Teknik Komputer & Jaringan
              </a>
              <a
                href="#konsentrasi-keahlian"
                onClick={() => setActiveMajor("dkv")}
                className="hover:text-amber-400 transition-colors"
              >
                Desain Komunikasi Visual
              </a>
              <a
                href="#konsentrasi-keahlian"
                onClick={() => setActiveMajor("bd")}
                className="hover:text-amber-400 transition-colors"
              >
                Bisnis Digital
              </a>
              <a
                href="#konsentrasi-keahlian"
                onClick={() => setActiveMajor("mp")}
                className="hover:text-amber-400 transition-colors"
              >
                Manajemen Perkantoran
              </a>
              <a
                href="#konsentrasi-keahlian"
                onClick={() => setActiveMajor("ak")}
                className="hover:text-amber-400 transition-colors"
              >
                Akuntansi
              </a>
              <a
                href="#konsentrasi-keahlian"
                onClick={() => setActiveMajor("ph")}
                className="hover:text-amber-400 transition-colors"
              >
                Perhotelan
              </a>
            </nav>
          </div>

          {/* Column 4: Maps Embed with Rounded Corners */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="font-heading font-bold text-white text-sm uppercase tracking-wider">
              Lokasi Sekolah
            </h4>
            <div className="w-full h-44 rounded-2xl overflow-hidden border border-blue-950/60 shadow-lg relative bg-slate-900">
              {/* Embed Map of SMK Muhammadiyah 1 Genteng */}
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3946.529815469502!2d114.15421571478235!3d-8.447814293925235!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd153ee047817cf%3A0xe54dfbe42b8e3a2c!2sSMK%20Muhammadiyah%201%20Genteng!5e0!3m2!1sid!2sid!4v1688537552945!5m2!1sid!2sid"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Peta Lokasi SMKS Muhammadiyah 1 Genteng"
              />
            </div>
          </div>
        </div>

        {/* Copyright Area */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>
            © 2026 SMKS Muhammadiyah 1 Genteng Banyuwangi. Hak Cipta
            Dilindungi Undang-Undang.
          </p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-slate-300">
              Kebijakan Privasi
            </a>
            <a href="#" className="hover:text-slate-300">
              Ketentuan Layanan
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
