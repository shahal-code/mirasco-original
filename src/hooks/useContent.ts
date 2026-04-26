import { useState, useEffect } from 'react';
import api from '../lib/api';
import { useDataContext, ContentItem } from '../context/DataContext';

export type { ContentItem };

export const useContent = () => {
  const { content: serverContent } = useDataContext();
  const [content, setContent] = useState<ContentItem[]>(serverContent);
  const [loading, setLoading] = useState(serverContent.length === 0);

  useEffect(() => {
    // If we already have server-rendered data, skip the fetch entirely
    if (serverContent.length > 0) {
      setContent(serverContent);
      setLoading(false);
      return;
    }
    // Fallback for pages without SSR (e.g. admin)
    const fetchContent = async () => {
      try {
        const res = await api.get('/content');
        setContent(res.data);
      } catch (error) {
        console.error('Error fetching content:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchContent();
  }, [serverContent]);

  const getContentValue = (key: string, defaultValue: string = '') => {
    const item = content.find(i => i.key === key);
    return item ? item.value : defaultValue;
  };

  return { content, loading, getContentValue };
};
