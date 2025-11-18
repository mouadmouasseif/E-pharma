"use client";
import { createContext, useContext, useState, ReactNode } from "react";

// Création du contexte patient
const PatientContext = createContext(null);

export const usePatientContext = () => {
  const context = useContext(PatientContext);
  if (!context) {
    throw new Error("usePatientContext must be used within a PatientProvider");
  }
  return context;
};

// Fournisseur de contexte
export const PatientProvider = ({ children }: { children: ReactNode }) => {
  const [patient, setPatient] = useState([
    {
      id: 1,
      name: "mouad mouasseif",
      email: "mouad@email.com",
      phone: "0677577845",
      NumbreOrders: "10",
      DateFirstConnect: "25-10-2024",
      MeanDistance: "2 km",
      TotalAmount: "100.00",
      note: "",
    },
  ]);

  return (
    <PatientContext.Provider value={{ patient, setPatient }}>
      {children}
    </PatientContext.Provider>
  );
};
