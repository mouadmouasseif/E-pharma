"use client"
import { createContext, useContext, useState, ReactNode } from "react";

// Création du contexte
const PharmaContext = createContext(null);

export const usePharmaContext = () => {
  const context = useContext(PharmaContext);
  if (!context) {
    throw new Error("useDrugContext must be used within a DrugProvider");
  }
  return context;
};

// Fournisseur de contexte
export const PharmaProvider = ({ children }: { children: ReactNode }) => {
  const [pharma, setPharma] = useState([
    {
      id: "PHA001",
      name: "Ahmed Ahmadi",
      Email: "mouad@gmail.com",
      Phone: "Phone",
      Pharmacy_Name	: "Ibn Sina	",
      Pharmacy_Patient_ID	: "1638352850",
      Number_of_Connect: "788",
      Total_Amout: "100.00 DH",
      note: "",
    },
  ]);

  return (
    <PharmaContext.Provider value={{ pharma, setPharma }}>
      {children}
    </PharmaContext.Provider>
  );
};

