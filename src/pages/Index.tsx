import { LandingHero } from "@/components/LandingHero";
import { Seo } from "@/components/Seo";

const Index = () => {
  return (
    <>
      <Seo
        title="Adrino Rosario — AI/ML Researcher & Engineer"
        description="Final-year BCA Honours student at CHRIST University specialising in machine learning, computer vision, and AI research. Building applied ML systems. Internship-ready for 2026–27."
        path="/"
      />
      <LandingHero />
    </>
  );
};

export default Index;
