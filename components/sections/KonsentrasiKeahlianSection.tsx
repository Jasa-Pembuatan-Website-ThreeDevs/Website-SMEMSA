"use client";

import React from "react";
import Image from "next/image";
import { BookOpen, Briefcase, Compass } from "lucide-react";
import { MAJORS, MajorDetails, PpdbFormData } from "@/lib/data";

interface KonsentrasiKeahlianSectionProps {
  activeMajor: string;
  setActiveMajor: (id: string) => void;
  setPpdbModalOpen: (open: boolean) => void;
  setPpdbFormData: React.Dispatch<React.SetStateAction<PpdbFormData>>;
  quizStep: number;
  setQuizStep: (step: number) => void;
  quizAnswers: string[];
  quizResult: MajorDetails | null;
  handleQuizAnswer: (answer: string) => void;
  resetQuiz: () => void;
}

export function KonsentrasiKeahlianSection({
  activeMajor,
  setActiveMajor,
  setPpdbModalOpen,
  setPpdbFormData,
  quizStep,
  setQuizStep,
  quizAnswers,
  quizResult,
  handleQuizAnswer,
  resetQuiz,
}: KonsentrasiKeahlianSectionProps) {
  const selectedMajorObj =
    MAJORS.find((m) => m.id === activeMajor) || MAJORS[0];

  return (
    <section id="konsentrasi-keahlian" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight leading-tight">
            7 Konsentrasi Keahlian Pilihan Masa Depan
          </h2>

          <p className="text-slate-600">
            Temukan minat terbaikmu dan bentuk kompetensi andalan untuk meraih
            kesuksesan di dunia profesional.
          </p>
        </div>

        {/* Interactive Navigation Grid for Majors */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3 mb-10">
          {MAJORS.map((m) => {
            const TabIcon = m.icon;
            const isSelected = activeMajor === m.id;
            return (
              <button
                key={m.id}
                onClick={() => setActiveMajor(m.id)}
                className={`flex flex-col items-center justify-center p-4 rounded-xl border transition-all text-center group cursor-pointer ${isSelected
                  ? "bg-blue-900 border-blue-900 text-white shadow-lg shadow-blue-900/10"
                  : "bg-slate-50 border-slate-100 text-slate-600 hover:bg-white hover:border-blue-900/30"
                  }`}
              >
                <TabIcon
                  className={`w-6 h-6 mb-2 ${isSelected ? "text-amber-400" : "text-slate-400 group-hover:text-blue-900"}`}
                />
                <span className="text-xs font-bold uppercase tracking-tight block">
                  {m.code}
                </span>
              </button>
            );
          })}
        </div>

        {/* Major Details Board Layout (Overlapping layout) */}
        <div className="bg-slate-50 rounded-3xl border border-slate-100 overflow-hidden shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left side detail texts */}
            <div className="lg:col-span-7 p-8 sm:p-12 space-y-6">
              <div
                className={`inline-block px-3 py-1 rounded-md bg-blue-100 text-blue-900 font-bold text-xs uppercase`}
              >
                Jurusan {selectedMajorObj.code}
              </div>

              <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-slate-900 tracking-tight leading-none">
                {selectedMajorObj.name}
              </h3>

              <p className="text-amber-600 font-semibold text-base italic">
                &quot;{selectedMajorObj.tagline}&quot;
              </p>

              <p className="text-slate-600 leading-relaxed text-sm">
                {selectedMajorObj.description}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                {/* Materi Pembelajaran */}
                <div className="space-y-3">
                  <h4 className="font-heading font-bold text-slate-900 text-sm flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-amber-500" /> Materi
                    Unggulan:
                  </h4>
                  <ul className="space-y-1.5">
                    {selectedMajorObj.subjects.map((sub, idx) => (
                      <li
                        key={idx}
                        className="text-xs text-slate-600 flex items-start gap-2"
                      >
                        <span className="text-amber-500 mt-0.5">•</span> {sub}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Prospek Karir */}
                <div className="space-y-3">
                  <h4 className="font-heading font-bold text-slate-900 text-sm flex items-center gap-2">
                    <Briefcase className="w-4 h-4 text-blue-900" /> Prospek
                    Karier:
                  </h4>
                  <ul className="space-y-1.5">
                    {selectedMajorObj.careers.map((car, idx) => (
                      <li
                        key={idx}
                        className="text-xs text-slate-600 flex items-start gap-2"
                      >
                        <span className="text-blue-900 mt-0.5">•</span> {car}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Mitra DUDIKA */}
              <div className="pt-6 border-t border-slate-200">
                <h4 className="text-xs text-slate-400 font-semibold uppercase tracking-wider mb-3">
                  Mitra Industri Utama Jurusan:
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedMajorObj.partners.map((pt, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-bold text-slate-700 shadow-sm"
                    >
                      {pt}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right side background visual card with overlay gradient */}
            <div className="lg:col-span-5 relative min-h-[300px] lg:min-h-auto">
              <Image
                src={selectedMajorObj.image}
                alt={`Representasi visual jurusan ${selectedMajorObj.name}`}
                fill
                className="object-cover"
                referrerPolicy="no-referrer"
              />
              <div
                className={`absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-l from-blue-950/90 via-blue-900/60 to-transparent`}
              />

              {/* Highlight Label */}
              <div className="absolute bottom-6 left-6 right-6 p-6 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl text-white">
                <div className="text-amber-400 text-xs font-bold uppercase tracking-widest mb-1">
                  Daftar PPDB
                </div>
                <h4 className="font-heading font-bold text-lg">
                  Pilih Jurusan {selectedMajorObj.code}
                </h4>
                <p className="text-xs text-slate-200 mt-1">
                  Kuota Terbatas untuk Gelombang Utama!
                </p>
                <button
                  onClick={() => {
                    setPpdbFormData((prev) => ({
                      ...prev,
                      pilihanJurusan: selectedMajorObj.id,
                    }));
                    setPpdbModalOpen(true);
                  }}
                  className="mt-4 px-4 py-2 bg-amber-400 hover:bg-amber-500 text-slate-900 rounded-xl font-bold text-xs transition-colors cursor-pointer"
                >
                  Pilih & Daftar Sekarang
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* INTEREST MATCHMAKER WIDGET */}
        <div className="mt-16 bg-gradient-to-r from-blue-900 to-blue-950 rounded-3xl p-8 sm:p-12 text-white relative overflow-hidden shadow-lg shadow-blue-950/20">
          {/* Background elements */}
          <div className="absolute -top-12 -right-12 w-48 h-48 bg-amber-400/10 rounded-full blur-2xl" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-4">
              <div className="inline-block px-3 py-1 rounded-md bg-amber-400 text-slate-900 font-bold text-xs tracking-wider uppercase">
                Kuis Cepat Jurusan
              </div>
              <h3 className="font-heading font-extrabold text-2xl sm:text-3xl tracking-tight leading-none">
                Masih Bingung Memilih Jurusan?
              </h3>
              <p className="text-slate-200 text-sm leading-relaxed">
                Ikuti kuis pemetaan minat singkat kami untuk merekomendasikan
                jurusan yang paling sesuai dengan hobi dan bakatmu!
              </p>
            </div>

            {/* Interactive Quiz Box */}
            <div className="lg:col-span-7 bg-white/5 border border-white/10 backdrop-blur-md p-6 sm:p-8 rounded-2xl">
              {quizStep === 0 && (
                <div className="text-center py-6 space-y-4">
                  <Compass className="w-12 h-12 text-amber-400 mx-auto" />
                  <h4 className="font-heading font-bold text-lg">
                    Mulai Cari Tahu Jurusanmu
                  </h4>
                  <p className="text-xs text-slate-300">
                    Hanya membutuhkan waktu kurang dari satu menit.
                  </p>
                  <button
                    onClick={() => setQuizStep(1)}
                    className="px-6 py-2.5 bg-amber-400 text-slate-900 font-bold rounded-xl text-sm hover:bg-amber-500 transition-colors cursor-pointer"
                  >
                    Mulai Kuis Cek Minat
                  </button>
                </div>
              )}

              {quizStep === 1 && (
                <div className="space-y-4">
                  <div className="text-xs text-amber-400 font-bold">
                    Pertanyaan 1 dari 3
                  </div>
                  <h4 className="font-heading font-bold text-base">
                    Apa minat atau bidang yang paling membuatmu tertarik?
                  </h4>
                  <div className="grid grid-cols-1 gap-2.5">
                    <button
                      onClick={() => handleQuizAnswer("it")}
                      className="p-3 text-left bg-white/5 hover:bg-white/15 border border-white/10 rounded-xl text-sm transition-colors"
                    >
                      Teknologi, Gadget, & Desain Visual
                    </button>
                    <button
                      onClick={() => handleQuizAnswer("bisnis")}
                      className="p-3 text-left bg-white/5 hover:bg-white/15 border border-white/10 rounded-xl text-sm transition-colors"
                    >
                      Bisnis, Manajemen Organisasi, & Uang
                    </button>
                    <button
                      onClick={() => handleQuizAnswer("hospitality")}
                      className="p-3 text-left bg-white/5 hover:bg-white/15 border border-white/10 rounded-xl text-sm transition-colors"
                    >
                      Keramahtamahan, Komunikasi, & Layanan Publik
                    </button>
                  </div>
                </div>
              )}

              {quizStep === 2 && (
                <div className="space-y-4">
                  <div className="text-xs text-amber-400 font-bold">
                    Pertanyaan 2 dari 3
                  </div>
                  <h4 className="font-heading font-bold text-base">
                    Saat mengisi waktu luang, kegiatan apa yang paling kamu
                    sukai?
                  </h4>
                  <div className="grid grid-cols-1 gap-2.5">
                    {quizAnswers[0] === "it" && (
                      <>
                        <button
                          onClick={() => handleQuizAnswer("code")}
                          className="p-3 text-left bg-white/5 hover:bg-white/15 border border-white/10 rounded-xl text-sm transition-colors"
                        >
                          Mengulik baris kode & program software
                        </button>
                        <button
                          onClick={() => handleQuizAnswer("network")}
                          className="p-3 text-left bg-white/5 hover:bg-white/15 border border-white/10 rounded-xl text-sm transition-colors"
                        >
                          Mengatur router internet & hardware pc
                        </button>
                        <button
                          onClick={() => handleQuizAnswer("design")}
                          className="p-3 text-left bg-white/5 hover:bg-white/15 border border-white/10 rounded-xl text-sm transition-colors"
                        >
                          Menggambar digital & mengedit klip video
                        </button>
                      </>
                    )}
                    {quizAnswers[0] === "bisnis" && (
                      <>
                        <button
                          onClick={() => handleQuizAnswer("marketing")}
                          className="p-3 text-left bg-white/5 hover:bg-white/15 border border-white/10 rounded-xl text-sm transition-colors"
                        >
                          Membuat konten marketing & jualan online
                        </button>
                        <button
                          onClick={() => handleQuizAnswer("admin")}
                          className="p-3 text-left bg-white/5 hover:bg-white/15 border border-white/10 rounded-xl text-sm transition-colors"
                        >
                          Merapikan data file & menulis dokumen
                        </button>
                        <button
                          onClick={() => handleQuizAnswer("accounting")}
                          className="p-3 text-left bg-white/5 hover:bg-white/15 border border-white/10 rounded-xl text-sm transition-colors"
                        >
                          Menghitung laporan kas & mengaudit uang
                        </button>
                      </>
                    )}
                    {quizAnswers[0] === "hospitality" && (
                      <>
                        <button
                          onClick={() =>
                            handleQuizAnswer("hospitality_service")
                          }
                          className="p-3 text-left bg-white/5 hover:bg-white/15 border border-white/10 rounded-xl text-sm transition-colors"
                        >
                          Menyambut tamu, memasak, & melayani jasa
                        </button>
                      </>
                    )}
                  </div>
                </div>
              )}

              {quizStep === 3 && (
                <div className="space-y-4">
                  <div className="text-xs text-amber-400 font-bold">
                    Pertanyaan 3 dari 3
                  </div>
                  <h4 className="font-heading font-bold text-base">
                    Apa tujuan karier utamamu setelah lulus sekolah nanti?
                  </h4>
                  <div className="grid grid-cols-1 gap-2.5">
                    <button
                      onClick={() => handleQuizAnswer("work")}
                      className="p-3 text-left bg-white/5 hover:bg-white/15 border border-white/10 rounded-xl text-sm transition-colors"
                    >
                      Langsung bekerja di perusahaan multinasional
                    </button>
                    <button
                      onClick={() => handleQuizAnswer("entrepreneur")}
                      className="p-3 text-left bg-white/5 hover:bg-white/15 border border-white/10 rounded-xl text-sm transition-colors"
                    >
                      Membangun bisnis mandiri atau jadi freelancer
                    </button>
                  </div>
                </div>
              )}

              {quizStep === 4 && quizResult && (
                <div className="text-center py-4 space-y-4">
                  <div className="w-14 h-14 rounded-full bg-amber-400 flex items-center justify-center text-slate-900 font-bold text-xl mx-auto">
                    🎉
                  </div>
                  <h4 className="font-heading font-bold text-lg">
                    Rekomendasi Jurusan Terbaik Untukmu:
                  </h4>
                  <div className="p-4 bg-white/10 border border-white/15 rounded-xl max-w-md mx-auto">
                    <div className="text-amber-300 font-black text-xl uppercase tracking-wider">
                      {quizResult.code}
                    </div>
                    <div className="text-white font-bold text-base mt-1">
                      {quizResult.name}
                    </div>
                    <p className="text-xs text-slate-200 mt-2 leading-relaxed">
                      {quizResult.tagline}
                    </p>
                  </div>
                  <div className="flex justify-center gap-3 pt-2">
                    <button
                      onClick={() => {
                        setPpdbFormData((prev) => ({
                          ...prev,
                          pilihanJurusan: quizResult.id,
                        }));
                        setPpdbModalOpen(true);
                      }}
                      className="px-5 py-2 bg-amber-400 text-slate-900 font-bold rounded-xl text-xs hover:bg-amber-500 transition-all cursor-pointer"
                    >
                      Daftar PPDB dengan Jurusan Ini
                    </button>
                    <button
                      onClick={resetQuiz}
                      className="px-5 py-2 bg-white/10 text-white font-semibold rounded-xl text-xs hover:bg-white/20 transition-all cursor-pointer"
                    >
                      Coba Lagi
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
