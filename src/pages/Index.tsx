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
import ErrorBoundary from "@/components/ErrorBoundary";

const Index = () => {
  const [loading, setLoading] = useState(true);
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {/* Loading screen overlays the page — exits smoothly via AnimatePresence */}
      <LoadingScreen visible={loading} />

      {/* Always render the page below so it's ready when loading ends */}
      {!loading && (
        <ErrorBoundary>
          <MainLayout>
            <div className="flex flex-col">
              <HeroSection />
              <TrustCore />
              <StatsSection />
              <AboutSection />
              <ServicesSection />
              <ProductionSection />
              <SocialFeed />
              <Testimonials />
              <WorksShowcase />
              <ContactSection onBookClick={() => setIsBookingOpen(true)} />
              <BookingModal
                isOpen={isBookingOpen}
                onClose={() => setIsBookingOpen(false)}
              />
            </div>
          </MainLayout>
        </ErrorBoundary>
      )}
    </>
  );
};

export default Index;
