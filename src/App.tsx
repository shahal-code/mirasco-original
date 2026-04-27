import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index";
import About from "./pages/About";
import Stages from "./pages/Stages";
import Sound from "./pages/Sound";
import Lights from "./pages/Lights";
import Contact from "./pages/Contact";
import ProductionDetails from "./pages/ProductionDetails";
import Maintenance from "./pages/Maintenance";
import BookingPage from "./pages/BookingPage";
import NotFound from "./pages/NotFound.tsx";
import ScrollToTop from "./components/ScrollToTop";
import ProtectedRoute from "./components/ProtectedRoute";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";

import AdminLayout from "./layouts/AdminLayout";
import Login from "./pages/admin/Login";
import Dashboard from "./pages/admin/Dashboard";
import Bookings from "./pages/admin/Bookings";
import Settings from "./pages/admin/Settings";
import ManageHome from "./pages/admin/ManageHome.tsx";
import ManageServices from "./pages/admin/ManageServices.tsx";
import ManageTestimonials from "./pages/admin/ManageTestimonials.tsx";
import ManageReels from "./pages/admin/ManageReels.tsx";
import ManageAbout from "./pages/admin/ManageAbout.tsx";
import ManageProduction from "./pages/admin/ManageProduction.tsx";
import ManageStages from "./pages/admin/ManageStages.tsx";
import ManageSound from "./pages/admin/ManageSound.tsx";
import ManageLights from "./pages/admin/ManageLights.tsx";
import Security from "./pages/admin/Security.tsx";

import { ThemeProvider } from "./context/ThemeContext";

const queryClient = new QueryClient();

const isAdminSubdomain = window.location.hostname === 'adminpanel.mirasco.in';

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
                <Route path="sound" element={<ManageSound />} />
                <Route path="lights" element={<ManageLights />} />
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
