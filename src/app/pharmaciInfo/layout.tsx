import React from "react";
import Link from "next/link";
import Headrer from "@/components/Headrer";
import { CommandDemo } from "@/components/Command";

export default function PatientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex">
      {/* Main Content */}
      <div className="flex-1 p-6 bg-gray-100">
        {/* Header */}
        
        {children}
      </div>
    </div>
  );
}
