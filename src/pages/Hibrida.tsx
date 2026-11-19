import { useEffect } from "react";
import HeroSection from "@/components/hibrida/HeroSection";
import IdentificationSection from "@/components/turma2026/IdentificationSection";
import AboutCourseSection from "@/components/turma2026/AboutCourseSection";
import InstructorSection from "@/components/turma2026/InstructorSection";
import TestimonialsSection from "@/components/turma2026/TestimonialsSection";
import PreparationSection from "@/components/turma2026/PreparationSection";
import PillarsSection from "@/components/turma2026/PillarsSection";
import ConsciousnessSection from "@/components/turma2026/ConsciousnessSection";
import ModulesSection from "@/components/hibrida/ModulesSection";
import JourneySection from "@/components/turma2026/JourneySection";
import ApplicationSection from "@/components/hibrida/ApplicationSection";
import FaqSection from "@/components/turma2026/FaqSection";
import CtaSection from "@/components/hibrida/CtaSection";

const Hibrida = () => {
  useEffect(() => {
    const url = "https://cienciasistemica.com.br/hibrida";
    const originalTitle = document.title;
    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    const ogUrl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    const originalCanonical = canonical?.href;
    const originalOgUrl = ogUrl?.content;

    document.title = "Formação em Ciência Sistêmica · Turma Híbrida 2027";
    if (canonical) canonical.href = url;
    if (ogUrl) ogUrl.content = url;

    return () => {
      document.title = originalTitle;
      if (canonical && originalCanonical !== undefined) canonical.href = originalCanonical;
      if (ogUrl && originalOgUrl !== undefined) ogUrl.content = originalOgUrl;
    };
  }, []);

  return (
    <main className="min-h-screen page-hibrida">
      <HeroSection />
      <IdentificationSection />
      <AboutCourseSection />
      <InstructorSection />
      <TestimonialsSection />
      <PreparationSection />
      <PillarsSection />
      <ConsciousnessSection />
      <ModulesSection />
      <JourneySection />
      <ApplicationSection />
      <FaqSection />
      <CtaSection />
    </main>
  );
};

export default Hibrida;