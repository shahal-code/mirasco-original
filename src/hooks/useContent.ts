import { useState, useEffect } from 'react';
import api from '../lib/api';

export interface ContentItem {
  key: string;
  value: any;
  section: string;
}

export const useContent = () => {
  const [content, setContent] = useState<ContentItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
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
  }, []);

  const getContentValue = (key: string, defaultValue: string = '') => {
    const item = content.find(i => i.key === key);
    return item ? item.value : defaultValue;
  };

  return { content, loading, getContentValue };
};
