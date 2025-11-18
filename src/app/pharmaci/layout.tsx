import React from "react";
import Link from "next/link";
import Headrer from "@/components/Headrer";
import { CommandDemo } from "@/components/Command";
import { PharmaProvider } from "@/app/context/PharmaContext"; // Assure-toi que le chemin est correct

export default function PharmaLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <PharmaProvider>
    <div className="flex flex-col">
      {/* Main Content */}
      <div className="flex-1 p-2 bg-gray-100">
        {/* Header */}
        <header className="bg-white shadow-sm p-4 mb-4 flex justify-between items-center">
        <div className="flex-1">
            <h1 className="text-3xl">Pharmacy</h1>
          </div>
          
        </header>
        {children}
      </div>
    </div>
    </PharmaProvider>
  );
}
