"use client";
import { useState } from "react";

export default function SettingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [lang, setLang] = useState("en"); // State for language switcher

  const handleLanguageChange = (
    event: React.ChangeEvent<HTMLSelectElement>
  ) => {
    setLang(event.target.value);
  };

  return (
    <div className="min-h-screen bg-white-100 space-y-4">
      {/* Header or Language switcher */}
      <header className="bg-white shadow p-4 flex justify-between items-center">
        <h1 className="text-xl font-bold">Settings</h1>
      </header>

      {/* Content */}
      <main>{children}</main>

      {/* Footer if needed */}
      <footer className="p-4 text-center">
        <p>&copy; 2024 E-pharma. All rights reserved.</p>
      </footer>
    </div>
  );
}
