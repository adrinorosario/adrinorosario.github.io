import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { SelectedWork } from "@/components/SelectedWork";
import { Publications } from "@/components/Publications";
import { PhilosophyQuote } from "@/components/PhilosophyQuote";
import { AboutBlock } from "@/components/AboutBlock";
import { ResearchInterests } from "@/components/ResearchInterests";
import { SkillsBlock } from "@/components/SkillsBlock";
// import { InsightsTeaser } from "@/components/InsightsTeaser";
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
        title="AI / Systems Engineer — Portfolio"
        description="Engineer working at the intersection of machine learning and high-performance systems. Selected work, writing, and case studies."
        path="/"
      />
      <Navbar />
      <main>
        <Hero onProjectsClick={scrollToWork} />
        <SelectedWork />
        <Publications />
        <PhilosophyQuote />
        <AboutBlock />
        <ResearchInterests />
        <SkillsBlock />
        {/* <InsightsTeaser /> */}
        <ContactSection />
      </main>
      <Footer />
    </>
  );
};

export default Index;
