"use client";

import MainLayout from "../layouts/MainLayout";
import BookingSection from "../components/BookingSection";

const BookingPage = () => {
  return (
    <MainLayout>
      <div className="pt-20 lg:pt-32 min-h-screen bg-black">
        <BookingSection isModal={false} />
      </div>
    </MainLayout>
  );
};

export default BookingPage;
