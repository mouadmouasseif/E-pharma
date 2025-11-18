import React from "react";
import Link from "next/link";
import Headrer from "@/components/Headrer";
import { CommandDemo } from "@/components/Command";

export default function PatientInfoLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col">
      {/* Main Content */}
      <div className="flex-1 p-6 bg-gray-100">
        {/* Header */}
        <header className="bg-white shadow-sm p-4 mb-4 flex justify-between items-center">
          <div className="flex-1">
            <h1 className="text-2xl">Patient Info</h1>
          </div>{/*
          <div className="flex items-center space-x-4">
            <button className="rounded-full bg-green-600 text-white px-4 py-2">
              Create
            </button>
            <button className="rounded-full bg-green-600 text-white px-4 py-2">
              Edite
            </button>
            <CommandDemo />
            <button className="rounded-full bg-green-600 text-white px-4 py-2">
              Filter
            </button>
            <button className="rounded-full bg-green-600 text-white px-4 py-2">
              View
            </button>
          </div>*/}
        </header>
        {children}
      </div>
    </div>
  );
}
