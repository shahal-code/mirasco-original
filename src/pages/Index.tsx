import { useState, useCallback, useRef } from "react";
import HeroSection from "@/components/HeroSection";
import LoadingScreen from "@/components/LoadingScreen";
import TrustCore from "@/components/TrustCore";
import StatsSection from "@/components/StatsSection";
import AboutSection from "@/components/AboutSection";
import WorksShowcase from "@/components/WorksShowcase";
import ServicesSection from "@/components/ServicesSection";
import ProductionSection from "@/components/ProductionSection";
import Testimonials from "@/components/Testimonials";
import SocialFeed from "@/components/SocialFeed";
import ContactSection from "@/components/ContactSection";
import PhilosophySection from "@/components/PhilosophySection";
import MainLayout from "@/layouts/MainLayout";

const Index = () => {
  const [loading, setLoading] = useState(true);
  const safetyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Called by HeroSection the moment the video fires canplay
  const handleVideoReady = useCallback(() => {
    // Clear the safety fallback timer if video loaded in time
    if (safetyTimerRef.current) clearTimeout(safetyTimerRef.current);
    setLoading(false);
  }, []);

  // Safety net: never show loading screen for more than 4 seconds
  // in case the video URL is slow or blocked
  if (loading && !safetyTimerRef.current) {
    safetyTimerRef.current = setTimeout(() => setLoading(false), 4000);
  }

  if (loading) return <LoadingScreen visible={true} />;

  return (
    <MainLayout>
      <div className="flex flex-col">
        {/* Cinematic Video Hero (Direct Landing) */}
        <HeroSection onVideoReady={handleVideoReady} />

        {/* Core Values / Hygiene / Professionalism (Bar) */}
        <TrustCore />

        {/* Top Priority Trust Signals (Stats) */}
        <StatsSection />

        {/* Professional Presence Preview (About Us) */}
        <AboutSection />

        {/* Detailed Service Portfolio (What We Do) */}
        <ServicesSection />

        {/* Technical Mastery / Production & SFX */}
        <ProductionSection />

        {/* Social Proof / Reels & Highlights */}
        <SocialFeed />

        {/* Global Testimonials */}
        <Testimonials />

        {/* Event Portfolio / Stage Gallery */}
        <WorksShowcase />

        {/* Philosophy & Trust Section */}
        <PhilosophySection />

        {/* Final Action / Inquiry */}
        <ContactSection />
      </div>
    </MainLayout>
  );
};

export default Index;
