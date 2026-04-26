import { useState, useEffect } from 'react';
import api from '../lib/api';
import { useDataContext, Settings } from '../context/DataContext';

export type { Settings };

export const useSettings = () => {
  const { settings: serverSettings } = useDataContext();
  const [settings, setSettings] = useState<Settings | null>(serverSettings);
  const [loading, setLoading] = useState(!serverSettings);

  useEffect(() => {
    // If we already have server-rendered data, skip the fetch entirely
    if (serverSettings) {
      setSettings(serverSettings);
      setLoading(false);
      return;
    }
    // Fallback for pages without SSR (e.g. admin)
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
  }, [serverSettings]);

  const getFullWhatsAppNumber = () => {
    if (!settings) return '';
    const cleanCC = settings.whatsappCountryCode.replace(/\D/g, '');
    const cleanNum = settings.whatsappNumber.replace(/\D/g, '');
    return `${cleanCC}${cleanNum}`;
  };

  return { settings, loading, getFullWhatsAppNumber };
};
