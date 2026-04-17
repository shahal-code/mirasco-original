import { useState, useEffect } from 'react';
import api from '../lib/api';

export interface Settings {
  whatsappNumber: string;
  whatsappCountryCode: string;
  whatsappMessageTemplate: string;
}

// Default fallback settings used when backend is unavailable (e.g. on Vercel)
const DEFAULT_SETTINGS: Settings = {
  whatsappNumber: "0000000000",
  whatsappCountryCode: "+91",
  whatsappMessageTemplate: "Hello, I would like to inquire about your event services.",
};

export const useSettings = () => {
  const [settings, setSettings] = useState<Settings>(DEFAULT_SETTINGS);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const res = await api.get('/settings');
        if (res.data) {
          setSettings(res.data);
        }
      } catch (error) {
        // Backend unavailable (e.g. on Vercel without deployed backend)
        // Keep using DEFAULT_SETTINGS silently
        console.warn('Settings API unavailable, using defaults.');
      } finally {
        setLoading(false);
      }
    };

    fetchSettings();
  }, []);

  const getFullWhatsAppNumber = () => {
    if (!settings) return '';
    // Strip everything except digits
    const cleanCC = settings.whatsappCountryCode.replace(/\D/g, '');
    const cleanNum = settings.whatsappNumber.replace(/\D/g, '');
    return `${cleanCC}${cleanNum}`;
  };

  return { settings, loading, getFullWhatsAppNumber };
};
