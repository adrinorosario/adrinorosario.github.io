import { LandingHero } from "@/components/LandingHero";
import { Seo } from "@/components/Seo";

const Index = () => {
  return (
    <>
      <Seo
        title="Adrino Rosario"
        description="Adrino Rosario's website"
        path="/"
      />
      <LandingHero />
    </>
  );
};

export default Index;
