import MainLayout from "../layouts/MainLayout";
import BookingSection from "../components/BookingSection";

const BookingPage = () => {
  return (
    <MainLayout>
      <div className="bg-black">
        <BookingSection isModal={false} />
      </div>
    </MainLayout>
  );
};

export default BookingPage;
