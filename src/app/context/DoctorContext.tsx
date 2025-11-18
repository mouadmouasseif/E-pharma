"use client";
import { createContext, useContext, useState, ReactNode } from "react";

// Création du contexte Doctor
const DoctorContext = createContext(null);

export const useDoctorContext = () => {
  const context = useContext(DoctorContext);
  if (!context) {
    throw new Error("usePatientContext must be used within a PatientProvider");
  }
  return context;
};

// Fournisseur de contexte
export const DoctorProvider = ({ children }: { children: ReactNode }) => {
  const [doctor, setDoctor] = useState([
    {
      id: 1,
      name: "Amine benchakroun",
      email: "Amineben@email.com",
      phone: "0677577845",
      Speciality: "",
      note: "",
    },
  ]);

  return (
    <DoctorContext.Provider value={{ doctor, setDoctor }}>
      {children}
    </DoctorContext.Provider>
  );
};
