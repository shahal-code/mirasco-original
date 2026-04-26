"use client";

import { useState, useEffect } from "react";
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

const INTRO_SHOWN_KEY = "mirasco_intro_shown";

const Index = () => {
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Only show loading animation on very first visit per session
    const alreadyShown = sessionStorage.getItem(INTRO_SHOWN_KEY);
    if (!alreadyShown) {
      setLoading(true);
      sessionStorage.setItem(INTRO_SHOWN_KEY, "1");
      const timer = setTimeout(() => setLoading(false), 2800);
      return () => clearTimeout(timer);
    }
  }, []);

  return (
    <>
      <LoadingScreen visible={loading} />
      <MainLayout>
        <div className="flex flex-col">
          {/* Cinematic Video Hero (Direct Landing) */}
          <HeroSection />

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
    </>
  );
};

export default Index;
