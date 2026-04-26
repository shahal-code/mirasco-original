"use client";

import MainLayout from "../layouts/MainLayout";
import AboutSection from "../components/AboutSection";
import StatsSection from "../components/StatsSection";

const About = () => {
  return (
    <MainLayout>
      <div className="pt-20 min-h-screen bg-background text-foreground px-6 py-20">
        <AboutSection />
        <StatsSection />
        {/* Additional full-page about content can go here */}
      </div>
    </MainLayout>
  );
};

export default About;
