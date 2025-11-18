import React from "react";
import Link from "next/link";
import Headrer from "@/components/Headrer";
import { CommandDemo } from "@/components/Command";
import { DrugsProvider } from "@/app/context/DrugContext"; // Import du DrugProvider
import { Button } from "@/components/ui/button";
import { CreateDrugDialog } from "@/components/CreateDrugDialog"; // Import du composant CreateDrugDialog

export default function DrugsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <DrugsProvider>
      {" "}
      {/* Le DrugProvider englobe tout le contenu */}
      <div className="flex flex-col">
        {/* Main Content */}
        <div className="flex-1 p-6 bg-gray-100">
          {/* Header */}
          <header className="bg-white shadow-sm p-4 mb-4 flex justify-between items-center">
            <div className="flex-1">
              <h1 className="text-2xl">Drugs</h1>
            </div>
           
          </header>
          {children}
        </div>
      </div>
    </DrugsProvider>
  );
}
