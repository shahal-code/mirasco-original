"use client";

import React, { createContext, useContext } from "react";

export interface Settings {
  whatsappNumber: string;
  whatsappCountryCode: string;
  whatsappMessageTemplate: string;
  heroVideoUrl: string;
  heroVideoRotation: 0 | 90 | 180 | 270;
}

export interface ContentItem {
  key: string;
  value: any;
  section: string;
}

interface DataContextValue {
  settings: Settings | null;
  content: ContentItem[];
}

const DataContext = createContext<DataContextValue>({
  settings: null,
  content: [],
});

export function DataProvider({
  children,
  initialSettings,
  initialContent,
}: {
  children: React.ReactNode;
  initialSettings: Settings | null;
  initialContent: ContentItem[];
}) {
  return (
    <DataContext.Provider value={{ settings: initialSettings, content: initialContent }}>
      {children}
    </DataContext.Provider>
  );
}

export function useDataContext() {
  return useContext(DataContext);
}
