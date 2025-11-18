// app/context/OrdersContext.tsx
"use client";
import { createContext, useContext, useState, ReactNode } from "react";
import { Checkbox } from "@/components/ui/checkbox";

// Création du contexte orders
const OrdersContext = createContext(null);

export const useOrdersContext = () => {
  const context = useContext(OrdersContext);
  if (!context) {
    throw new Error("useOrdersContext must be used within an OrdersProvider");
  }
  return context;
};

export const OrdersProvider = ({ children }: { children: ReactNode }) => {
  const [orders, setOrders] = useState([
    {
      id: "1",
      reception_Date: "09/09/2024",
      reply_Date: "09/09/2024",
      patient_ID: "135273",
      user_ID: "256391",
      status: "pending",
      operator: "sara",
      amount: "100.00",
      doctor_ID: "25252",
      note: "",
      actionChecked: false, // ajout de l'état checked pour l'action
    },
  ]);

  const toggleAction = (id: string, isChecked: boolean) => {
    setOrders((prevOrders) =>
      prevOrders.map((order) =>
        order.id === id ? { ...order, actionChecked: isChecked } : order
      )
    );
  };

  return (
    <OrdersContext.Provider value={{ orders, setOrders, toggleAction }}>
      {children}
    </OrdersContext.Provider>
  );
};
