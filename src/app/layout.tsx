"use client";

import { Inter } from "next/font/google";
import "./globals.css";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Headrer"; // Vérifie que ce fichier s'appelle bien comme ça
import { useState } from "react";

const inter = Inter({ subsets: ["latin"] });

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <html lang="en">
      <body className={inter.className}>
        
        <div className="flex min-h-screen w-full">
          {/* Sidebar */}
          <Sidebar onToggle={setCollapsed} />

          {/* Content area */}
          <div
            className={`flex flex-col flex-1 transition-all duration-200 ${
              collapsed ? "ml-[40]" : "ml-[200]"
            }`}
          >
            <Header />
            <main className="p-1 flex-1">{children}</main>
          </div>
        </div>
      
      </body>
    </html>
  );
}
