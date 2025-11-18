"use client"
import { createContext, useContext, useState, ReactNode } from "react";

// Création du contexte
const DrugsContext = createContext(null);

export const useDrugsContext = () => {
  const context = useContext(DrugsContext);
  if (!context) {
    throw new Error("useDrugContext must be used within a DrugProvider");
  }
  return context;
};

// Fournisseur de contexte
export const DrugsProvider = ({ children }: { children: ReactNode }) => {
  const [drugs, setDrugs] = useState([
    {
      id: "INV001",
      name: "DOLIPRANE",
      form: "COMPRIME",
      dosage: "500mg",
      ppv: "10.00",
      nbrOfSells: 50,
      dateExpiry: "12/03/2025",
      note: "",
    },
  ]);

  return (
    <DrugsContext.Provider value={{ drugs, setDrugs }}>
      {children}
    </DrugsContext.Provider>
  );
};

