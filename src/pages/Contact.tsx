import { useState } from "react";
import MainLayout from "../layouts/MainLayout";
import ContactSection from "../components/ContactSection";
import BookingModal from "../components/BookingModal";

const Contact = () => {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  return (
    <MainLayout>
      <div className="pt-20">
        <ContactSection onBookClick={() => setIsBookingOpen(true)} />
        <BookingModal 
          isOpen={isBookingOpen} 
          onClose={() => setIsBookingOpen(false)} 
        />
      </div>
    </MainLayout>
  );
};

export default Contact;
