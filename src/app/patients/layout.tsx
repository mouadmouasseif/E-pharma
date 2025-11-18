import React from "react";
import { PatientProvider } from "@/app/context/PatientContext"; // Assure-toi que le chemin est correct
import { CreatePatient } from "@/components/CreatPatient"; // Import du composant CreatePatient
import { Button } from "@/components/ui/button";

export default function PatientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <PatientProvider> {/* Encapsule ton layout avec le Provider */}
      <div className="flex flex-col">
        {/* Main Content */}
        <div className="flex-1 bg-gray-100 p-2">
          {/* Header */}
          <header className="bg-white shadow-sm p-4 mb-4 flex justify-between items-center">
            <div>
              <h1 className="text-3xl">Patient</h1>
            </div>
            
            

          </header>
          {children}
        </div>
      </div>
    </PatientProvider>
  );
}
