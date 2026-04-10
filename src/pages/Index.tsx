import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import CursorSpotlight from "@/components/CursorSpotlight";
import HeroSection from "@/components/HeroSection";
import LoadingScreen from "@/components/LoadingScreen";
import SceneVision from "@/components/SceneVision";
import SceneEnergy from "@/components/SceneEnergy";
import SceneMoments from "@/components/SceneMoments";
import WorksShowcase from "@/components/WorksShowcase";
import ServicesSection from "@/components/ServicesSection";
import BookingSection from "@/components/BookingSection";
import WhatsAppButton from "@/components/WhatsAppButton";
import Footer from "@/components/Footer";

const Index = () => {
  const [loading, setLoading] = useState(true);
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative min-h-screen bg-background">
      <LoadingScreen visible={loading} />
      <CursorSpotlight />
      <HeroSection visible={!entered && !loading} onEnter={() => setEntered(true)} />

      {entered && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          <SceneVision />
          <SceneEnergy />
          <SceneMoments />
          <WorksShowcase />
          <ServicesSection />
          <BookingSection />
          <Footer />
          <WhatsAppButton />
        </motion.div>
      )}
    </div>
  );
};

export default Index;
