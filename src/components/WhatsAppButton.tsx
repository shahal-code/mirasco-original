"use client";

import { MessageCircle } from "lucide-react";
import { useSettings } from "../hooks/useSettings";

const WhatsAppButton = () => {
  const { settings, loading, getFullWhatsAppNumber } = useSettings();

  if (loading || !settings) return null;

  const fullNumber = getFullWhatsAppNumber();
  const message = encodeURIComponent(settings.whatsappMessageTemplate);

  return (
    <a
      href={`https://wa.me/${fullNumber}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-4 right-4 z-50 hidden md:flex h-12 w-12 animate-whatsapp-pulse items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-110 md:bottom-6 md:right-6 md:h-14 md:w-14"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle size={26} color="currentColor" />
    </a>
  );
};

export default WhatsAppButton;
