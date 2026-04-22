import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { SelectedWork } from "@/components/SelectedWork";
import { PhilosophyQuote } from "@/components/PhilosophyQuote";
import { AboutBlock } from "@/components/AboutBlock";
import { SkillsBlock } from "@/components/SkillsBlock";
import { InsightsTeaser } from "@/components/InsightsTeaser";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { Seo } from "@/components/Seo";

const Index = () => {
  const location = useLocation();

  useEffect(() => {
    const state = location.state as { scrollTo?: string } | null;
    if (state?.scrollTo) {
      requestAnimationFrame(() => {
        document
          .getElementById(state.scrollTo!)
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }
  }, [location.state]);

  const scrollToWork = () =>
    document.getElementById("work")?.scrollIntoView({ behavior: "smooth" });

  return (
    <>
      <Seo
        title="Adrino Rosario — AI Research & ML Engineer"
        description="Final-year BCA Honours student at CHRIST University specialising in machine learning, computer vision, and AI research. Building models that don't just perform but expose why they perform."
        path="/"
      />
      <Navbar />
      <main>
        <Hero onProjectsClick={scrollToWork} />
        <SelectedWork />
        <PhilosophyQuote />
        <AboutBlock />
        <SkillsBlock />
        <InsightsTeaser />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
};

export default Index;
