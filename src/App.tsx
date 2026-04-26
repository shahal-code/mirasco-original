import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "next-themes";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";
import { Suspense, lazy } from "react";
import { Loader2 } from "lucide-react";

import ScrollToTop from "./components/ScrollToTop";
import ProtectedRoute from "./components/ProtectedRoute";

// --- LAZY LOADING ROUTES (Improves Mobile Speed) ---
const Index = lazy(() => import("./pages/Index"));
const About = lazy(() => import("./pages/About"));
const Stages = lazy(() => import("./pages/Stages"));
const Sound = lazy(() => import("./pages/Sound"));
const Lights = lazy(() => import("./pages/Lights"));
const Contact = lazy(() => import("./pages/Contact"));
const ProductionDetails = lazy(() => import("./pages/ProductionDetails"));
const BookingPage = lazy(() => import("./pages/BookingPage"));
const Maintenance = lazy(() => import("./pages/Maintenance"));

// Admin Pages
const AdminLayout = lazy(() => import("./layouts/AdminLayout"));
const Dashboard = lazy(() => import("./pages/admin/Dashboard"));
const Bookings = lazy(() => import("./pages/admin/Bookings"));
const ManageServices = lazy(() => import("./pages/admin/ManageServices"));
const ManageStages = lazy(() => import("./pages/admin/ManageStages"));
const ManageAbout = lazy(() => import("./pages/admin/ManageAbout"));
const ManageHome = lazy(() => import("./pages/admin/ManageHome"));
const ManageProduction = lazy(() => import("./pages/admin/ManageProduction"));
const ManageReels = lazy(() => import("./pages/admin/ManageReels"));
const ManageTestimonials = lazy(() => import("./pages/admin/ManageTestimonials"));
const Settings = lazy(() => import("./pages/admin/Settings"));
const Security = lazy(() => import("./pages/admin/Security"));
const Login = lazy(() => import("./pages/admin/Login"));

const LoadingFallback = () => (
  <div className="h-screen w-full flex items-center justify-center bg-black">
    <Loader2 className="animate-spin text-primary" size={40} />
  </div>
);

const App = () => {
  const hostname = window.location.hostname;
  const isAdminSubdomain = hostname.startsWith('admin.');

  return (
    <ThemeProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <Analytics />
        <SpeedInsights />
        <BrowserRouter>
          <ScrollToTop />
          <Suspense fallback={<LoadingFallback />}>
            <Routes>
              <Route path="/" element={isAdminSubdomain ? <Navigate to="/admin/login" replace /> : <Maintenance />} />
              <Route path="/home" element={<Maintenance />} />
              <Route path="/preview" element={<Index />} />
              <Route path="/about" element={<About />} />
              <Route path="/stages" element={<Stages />} />
              <Route path="/sound" element={<Sound />} />
              <Route path="/lights" element={<Lights />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/production" element={<ProductionDetails />} />
              <Route path="/book" element={<BookingPage />} />

              {/* Admin Routes */}
              <Route path="/admin/login" element={<Login />} />
              <Route element={<ProtectedRoute />}>
                <Route path="/admin" element={<AdminLayout />}>
                  <Route path="dashboard" element={<Dashboard />} />
                  <Route path="bookings" element={<Bookings />} />
                  <Route path="services" element={<ManageServices />} />
                  <Route path="stages" element={<ManageStages />} />
                  <Route path="about" element={<ManageAbout />} />
                  <Route path="home" element={<ManageHome />} />
                  <Route path="production" element={<ManageProduction />} />
                  <Route path="reels" element={<ManageReels />} />
                  <Route path="testimonials" element={<ManageTestimonials />} />
                  <Route path="settings" element={<Settings />} />
                  <Route path="security" element={<Security />} />
                </Route>
              </Route>
            </Routes>
          </Suspense>
        </BrowserRouter>
      </TooltipProvider>
    </ThemeProvider>
  );
};

export default App;
