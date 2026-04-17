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
import BookingModal from "@/components/BookingModal";
import MainLayout from "@/layouts/MainLayout";

const Index = () => {
  const [loading, setLoading] = useState(true);
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2800);
    return () => clearTimeout(timer);
  }, []);

  if (loading) return <LoadingScreen visible={true} />;

  return (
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
        
        {/* Final Action / Inquiry */}
        <ContactSection onBookClick={() => setIsBookingOpen(true)} />
        
        <BookingModal 
          isOpen={isBookingOpen} 
          onClose={() => setIsBookingOpen(false)} 
        />
      </div>
    </MainLayout>
  );
};

export default Index;
