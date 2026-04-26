"use client";

import MainLayout from "../layouts/MainLayout";
import ServicesSection from "../components/ServicesSection";

const Services = () => {
  return (
    <MainLayout>
      <div className="pt-20 py-20">
        <ServicesSection />
      </div>
    </MainLayout>
  );
};

export default Services;
