"use client"
import React, { useState } from "react";
import Image from "next/image";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

// Exemple de données patients
const patients = [
  {
    id: 1,
    name: "Adil Ohid",
    email: "alma.lawson@example.com",
    phone: "+21278678612",
    dateFirstConnect: "12/03/2024",
    meanDistance: "2 KM",
    totalAmount: 316,
    notes: "",
  },
  // Ajouter d'autres patients ici si nécessaire
];

export default function DoctInfoPage() {
  const [selectedPatient, setSelectedPatient] = useState(patients[0]); // Exemple d'affichage du premier patient

  return (
    <div className="bg-white p-6 rounded shadow">
      <header className="bg-white shadow-sm p-4 mb-4 flex justify-between items-center">
        <div className="flex-1">
          {/* Affichage dynamique du nom du patient dans le titre */}
          <h1 className="text-2xl">{selectedPatient.name}'s Info</h1>
        </div>
      </header>

      {/* Détails du patient */}
      <div className="flex justify-between">
        <div className="w-2/3 space-y-4">
          <div className="flex">
            <span className="font-bold w-1/4">Date first connection</span>
            <span>{selectedPatient.dateFirstConnect}</span>
          </div>
          <div className="flex">
            <span className="font-bold w-1/4">Name</span>
            <span>{selectedPatient.name}</span>
          </div>
          <div className="flex">
            <span className="font-bold w-1/4">Phone</span>
            <span>{selectedPatient.phone}</span>
          </div>
          <div className="flex">
            <span className="font-bold w-1/4">Email</span>
            <span>{selectedPatient.email}</span>
          </div>
          <div className="flex">
            <span className="font-bold w-1/4">Distance</span>
            <span>{selectedPatient.meanDistance}</span>
          </div>

          {/* Liens vers l'historique */}
          <div className="flex space-x-4">
            <div>
              <span className="font-bold block">History Of Orders:</span>
              <a href="#" className="text-blue-500 underline">
                Click Here
              </a>
            </div>
            <div>
              <span className="font-bold block">History Of Doctors:</span>
              <a href="#" className="text-blue-500 underline">
                Click Here
              </a>
            </div>
            <div>
              <span className="font-bold block">History Of Patients:</span>
              <a href="#" className="text-blue-500 underline">
                Click Here
              </a>
            </div>
          </div>
        </div>

        {/* Photo du profil */}
        <div className="w-1/3 space-y-7">
          <Image
            src="/Image/image.jpg"
            alt="Profil Doct"
            width={200}
            height={100}
            className="rounded"
          />
          <div className="">
            <Label htmlFor="Note" className="text-right mr-4">
              Note
            </Label>
            <Input id="Note" defaultValue={selectedPatient.notes} className="col-span-3" />
          </div>
        </div>
      </div>
    </div>
  );
}
