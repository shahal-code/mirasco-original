import MainLayout from "../layouts/MainLayout";
import AboutSection from "../components/AboutSection";
import StatsSection from "../components/StatsSection";

const About = () => {
  return (
    <MainLayout>
      <div className="min-h-screen bg-background">
        <AboutSection />
        <StatsSection />
      </div>
    </MainLayout>
  );
};

export default About;
