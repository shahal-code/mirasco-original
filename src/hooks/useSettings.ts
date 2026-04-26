import { useState, useEffect } from 'react';
import api from '../lib/api';

export interface Settings {
  whatsappNumber: string;
  whatsappCountryCode: string;
  whatsappMessageTemplate: string;
  heroVideoUrl: string;
  heroVideoRotation: 0 | 90 | 180 | 270;
}

export const useSettings = () => {
  const [settings, setSettings] = useState<Settings | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const res = await api.get('/settings');
        setSettings(res.data);
      } catch (error) {
        console.error('Error fetching settings:', error);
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
