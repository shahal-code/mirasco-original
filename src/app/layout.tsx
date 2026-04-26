import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "../index.css";
import { ThemeProvider } from "../context/ThemeContext";
import { DataProvider } from "../context/DataContext";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import dbConnect from "@/lib/mongodb";
import Setting from "@/models/Setting";
import SiteContent from "@/models/SiteContent";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Catering Events & Luxury Management | Mirasco Events",
  description:
    "Mirasco Events: The leaders in luxury catering events, bespoke weddings, and premium corporate experiences across Kerala, Dubai, and London.",
};

// Cache the page for 60 seconds on Vercel's CDN — instant loads after first visit
export const revalidate = 60;

async function getInitialData() {
  try {
    await dbConnect();
    const [settingsDoc, contentDocs] = await Promise.all([
      Setting.findOne().lean(),
      SiteContent.find({}).lean(),
    ]);
    return {
      settings: settingsDoc ? JSON.parse(JSON.stringify(settingsDoc)) : null,
      content: JSON.parse(JSON.stringify(contentDocs)),
    };
  } catch (e) {
    console.error("SSR data fetch failed:", e);
    return { settings: null, content: [] };
  }
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { settings, content } = await getInitialData();

  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider>
          <DataProvider initialSettings={settings} initialContent={content}>
            <TooltipProvider>
              {children}
              <Toaster />
              <Sonner />
            </TooltipProvider>
          </DataProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
