"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/sections/Navbar";
import { HeroSection } from "@/components/sections/HeroSection";
import { SambutanSection } from "@/components/sections/SambutanSection";
import { FasilitasSection } from "@/components/sections/FasilitasSection";
import { KonsentrasiKeahlianSection } from "@/components/sections/KonsentrasiKeahlianSection";
import { MitraIndustriSection } from "@/components/sections/MitraIndustriSection";
import { BeritaSection } from "@/components/sections/BeritaSection";
import { Footer } from "@/components/sections/Footer";
import { PpdbModal } from "@/components/sections/PpdbModal";
import { MAJORS, MajorDetails, PpdbFormData } from "@/lib/data";

export default function LandingPage() {
  const [activeMajor, setActiveMajor] = useState<string>("rpl");
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [ppdbModalOpen, setPpdbModalOpen] = useState<boolean>(false);

  // Custom Interest Quiz State
  const [quizStep, setQuizStep] = useState<number>(0);
  const [quizAnswers, setQuizAnswers] = useState<string[]>([]);
  const [quizResult, setQuizResult] = useState<MajorDetails | null>(null);

  // PPDB Form State
  const [ppdbFormData, setPpdbFormData] = useState<PpdbFormData>({
    nama: "",
    asalSekolah: "",
    email: "",
    whatsapp: "",
    pilihanJurusan: "rpl",
  });
  const [ppdbSuccess, setPpdbSuccess] = useState<boolean>(false);

  // Handler for interest test questions
  const handleQuizAnswer = (answer: string) => {
    const newAnswers = [...quizAnswers, answer];
    setQuizAnswers(newAnswers);

    if (quizStep < 3) {
      setQuizStep(quizStep + 1);
    } else {
      // Calculate result based on options chosen
      const choice = newAnswers[0];
      let recommendedMajor = MAJORS[0]; // Default RPL

      if (choice === "it") {
        if (newAnswers[1] === "code")
          recommendedMajor = MAJORS.find((m) => m.id === "rpl")!;
        else if (newAnswers[1] === "network")
          recommendedMajor = MAJORS.find((m) => m.id === "tkj")!;
        else recommendedMajor = MAJORS.find((m) => m.id === "dkv")!;
      } else if (choice === "bisnis") {
        if (newAnswers[1] === "marketing")
          recommendedMajor = MAJORS.find((m) => m.id === "bd")!;
        else if (newAnswers[1] === "admin")
          recommendedMajor = MAJORS.find((m) => m.id === "mp")!;
        else recommendedMajor = MAJORS.find((m) => m.id === "ak")!;
      } else {
        recommendedMajor = MAJORS.find((m) => m.id === "ph")!;
      }

      setQuizResult(recommendedMajor);
      setQuizStep(4);
    }
  };

  const resetQuiz = () => {
    setQuizStep(0);
    setQuizAnswers([]);
    setQuizResult(null);
  };

  return (
    <div
      id="school-landing"
      className="min-h-screen flex flex-col selection:bg-amber-400 selection:text-slate-900 overflow-x-hidden font-sans"
    >
      <Navbar
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
        setPpdbModalOpen={setPpdbModalOpen}
      />

      <HeroSection setPpdbModalOpen={setPpdbModalOpen} />

      <SambutanSection />

      <FasilitasSection setPpdbModalOpen={setPpdbModalOpen} />

      <KonsentrasiKeahlianSection
        activeMajor={activeMajor}
        setActiveMajor={setActiveMajor}
        setPpdbModalOpen={setPpdbModalOpen}
        setPpdbFormData={setPpdbFormData}
        quizStep={quizStep}
        setQuizStep={setQuizStep}
        quizAnswers={quizAnswers}
        quizResult={quizResult}
        handleQuizAnswer={handleQuizAnswer}
        resetQuiz={resetQuiz}
      />

      <MitraIndustriSection />

      <BeritaSection />

      <Footer setActiveMajor={setActiveMajor} />

      <PpdbModal
        ppdbModalOpen={ppdbModalOpen}
        setPpdbModalOpen={setPpdbModalOpen}
        ppdbFormData={ppdbFormData}
        setPpdbFormData={setPpdbFormData}
        ppdbSuccess={ppdbSuccess}
        setPpdbSuccess={setPpdbSuccess}
      />
    </div>
  );
}
