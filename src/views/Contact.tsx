"use client";

import MainLayout from "../layouts/MainLayout";
import ContactSection from "../components/ContactSection";

const Contact = () => {

  return (
    <MainLayout>
      <div className="pt-20">
        <ContactSection />
      </div>
    </MainLayout>
  );
};

export default Contact;
