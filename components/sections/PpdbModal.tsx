"use client";

import React from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Send } from "lucide-react";
import { MAJORS, PpdbFormData } from "@/lib/data";

interface PpdbModalProps {
  ppdbModalOpen: boolean;
  setPpdbModalOpen: (open: boolean) => void;
  ppdbFormData: PpdbFormData;
  setPpdbFormData: React.Dispatch<React.SetStateAction<PpdbFormData>>;
  ppdbSuccess: boolean;
  setPpdbSuccess: (success: boolean) => void;
}

export function PpdbModal({
  ppdbModalOpen,
  setPpdbModalOpen,
  ppdbFormData,
  setPpdbFormData,
  ppdbSuccess,
  setPpdbSuccess,
}: PpdbModalProps) {
  const handlePpdbSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API registration call
    setPpdbSuccess(true);
    setTimeout(() => {
      setPpdbFormData({
        nama: "",
        asalSekolah: "",
        email: "",
        whatsapp: "",
        pilihanJurusan: "rpl",
      });
      setPpdbSuccess(false);
      setPpdbModalOpen(false);
    }, 3000);
  };

  return (
    <AnimatePresence>
      {ppdbModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPpdbModalOpen(false)}
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
          />

          {/* Modal Box */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            className="bg-white rounded-3xl w-full max-w-lg shadow-2xl relative overflow-hidden z-10 border border-slate-100"
          >
            {/* Decorative top border */}
            <div className="h-2 bg-gradient-to-r from-blue-900 to-amber-400" />

            {/* Close Button */}
            <button
              onClick={() => setPpdbModalOpen(false)}
              className="absolute top-4 right-4 p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-50 transition-colors"
              aria-label="Tutup modal"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="p-8">
              <div className="space-y-2 mb-6">
                <div className="text-amber-500 font-bold text-xs uppercase tracking-wider">
                  PPDB Online TA. 2026/2027
                </div>
                <h3 className="font-heading font-extrabold text-2xl text-slate-950 tracking-tight leading-none">
                  Formulir Registrasi Awal
                </h3>
                <p className="text-xs text-slate-500">
                  Isi data diri Anda di bawah ini secara lengkap. Tim PPDB
                  kami akan segera menghubungi Anda.
                </p>
              </div>

              {ppdbSuccess ? (
                <div className="text-center py-10 space-y-4">
                  <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-3xl mx-auto shadow-md">
                    ✓
                  </div>
                  <h4 className="font-heading font-bold text-lg text-slate-900">
                    Pendaftaran Berhasil Terkirim!
                  </h4>
                  <p className="text-xs text-slate-500 max-w-sm mx-auto leading-relaxed">
                    Terima kasih atas kepercayaan Anda. Kami telah merekam
                    data pendaftaran Anda. Bukti pendaftaran dikirimkan ke
                    email dan nomor whatsapp terdaftar. Mohon tunggu kabar
                    dari kami.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={handlePpdbSubmit}
                  className="space-y-4 text-sm text-slate-700"
                >
                  {/* Nama Lengkap */}
                  <div className="space-y-1.5">
                    <label
                      htmlFor="nama"
                      className="font-semibold text-slate-900 text-xs"
                    >
                      Nama Lengkap Siswa *
                    </label>
                    <input
                      type="text"
                      id="nama"
                      required
                      value={ppdbFormData.nama}
                      onChange={(e) =>
                        setPpdbFormData({
                          ...ppdbFormData,
                          nama: e.target.value,
                        })
                      }
                      placeholder="Masukkan nama lengkap Anda"
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-blue-900 focus:ring-1 focus:ring-blue-900 transition-all text-xs"
                    />
                  </div>

                  {/* Asal Sekolah */}
                  <div className="space-y-1.5">
                    <label
                      htmlFor="asalSekolah"
                      className="font-semibold text-slate-900 text-xs"
                    >
                      Sekolah Asal (SMP / MTs) *
                    </label>
                    <input
                      type="text"
                      id="asalSekolah"
                      required
                      value={ppdbFormData.asalSekolah}
                      onChange={(e) =>
                        setPpdbFormData({
                          ...ppdbFormData,
                          asalSekolah: e.target.value,
                        })
                      }
                      placeholder="Misal: SMP Negeri 1 Genteng"
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-blue-900 focus:ring-1 focus:ring-blue-900 transition-all text-xs"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Email */}
                    <div className="space-y-1.5">
                      <label
                        htmlFor="email"
                        className="font-semibold text-slate-900 text-xs"
                      >
                        Alamat Email *
                      </label>
                      <input
                        type="email"
                        id="email"
                        required
                        value={ppdbFormData.email}
                        onChange={(e) =>
                          setPpdbFormData({
                            ...ppdbFormData,
                            email: e.target.value,
                          })
                        }
                        placeholder="nama@email.com"
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-blue-900 focus:ring-1 focus:ring-blue-900 transition-all text-xs"
                      />
                    </div>

                    {/* Whatsapp */}
                    <div className="space-y-1.5">
                      <label
                        htmlFor="whatsapp"
                        className="font-semibold text-slate-900 text-xs"
                      >
                        No. Whatsapp (Aktif) *
                      </label>
                      <input
                        type="tel"
                        id="whatsapp"
                        required
                        value={ppdbFormData.whatsapp}
                        onChange={(e) =>
                          setPpdbFormData({
                            ...ppdbFormData,
                            whatsapp: e.target.value,
                          })
                        }
                        placeholder="08xxxxxxxxxx"
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-blue-900 focus:ring-1 focus:ring-blue-900 transition-all text-xs"
                      />
                    </div>
                  </div>

                  {/* Pilihan Jurusan */}
                  <div className="space-y-1.5">
                    <label
                      htmlFor="pilihanJurusan"
                      className="font-semibold text-slate-900 text-xs"
                    >
                      Konsentrasi Keahlian Pilihan *
                    </label>
                    <select
                      id="pilihanJurusan"
                      required
                      value={ppdbFormData.pilihanJurusan}
                      onChange={(e) =>
                        setPpdbFormData({
                          ...ppdbFormData,
                          pilihanJurusan: e.target.value,
                        })
                      }
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white focus:outline-none focus:border-blue-900 focus:ring-1 focus:ring-blue-900 transition-all text-xs"
                    >
                      {MAJORS.map((m) => (
                        <option key={m.id} value={m.id}>
                          {m.code} - {m.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="pt-4 flex justify-between items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setPpdbModalOpen(false)}
                      className="w-1/3 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold transition-all text-xs text-center"
                    >
                      Batalkan
                    </button>
                    <button
                      type="submit"
                      className="w-2/3 py-2.5 rounded-xl bg-blue-900 hover:bg-blue-800 text-white font-bold transition-all text-xs flex items-center justify-center gap-2"
                    >
                      Kirim Pendaftaran <Send className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
