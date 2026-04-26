import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "@/views/Index";
import About from "@/views/About";
import Stages from "@/views/Stages";
import Sound from "@/views/Sound";
import Lights from "@/views/Lights";
import Contact from "@/views/Contact";
import ProductionDetails from "@/views/ProductionDetails";
import Maintenance from "@/views/Maintenance";
import BookingPage from "@/views/BookingPage";
import NotFound from "@/views/NotFound";
import ScrollToTop from "@/components/ScrollToTop";
import ProtectedRoute from "@/components/ProtectedRoute";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";

import AdminLayout from "@/layouts/AdminLayout";
import Login from "@/views/admin/Login";
import Dashboard from "@/views/admin/Dashboard";
import Bookings from "@/views/admin/Bookings";
import Settings from "@/views/admin/Settings";
import ManageHome from "@/views/admin/ManageHome";
import ManageServices from "@/views/admin/ManageServices";
import ManageTestimonials from "@/views/admin/ManageTestimonials";
import ManageReels from "@/views/admin/ManageReels";
import ManageAbout from "@/views/admin/ManageAbout";
import ManageProduction from "@/views/admin/ManageProduction";
import ManageStages from "@/views/admin/ManageStages";
import Security from "@/views/admin/Security";

import { ThemeProvider } from "@/context/ThemeContext";

const queryClient = new QueryClient();

const isAdminSubdomain = typeof window !== 'undefined' && window.location.hostname === 'adminpanel.mirasco.in';

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <Analytics />
        <SpeedInsights />
        <BrowserRouter>
          <ScrollToTop />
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
                <Route path="settings" element={<Settings />} />
                <Route path="security" element={<Security />} />
                <Route path="home" element={<ManageHome />} />
                <Route path="about" element={<ManageAbout />} />
                <Route path="production" element={<ManageProduction />} />
                <Route path="stages" element={<ManageStages />} />
                <Route path="services" element={<ManageServices />} />
                <Route path="testimonials" element={<ManageTestimonials />} />
                <Route path="reels" element={<ManageReels />} />
              </Route>
            </Route>

            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
