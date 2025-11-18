import React from "react";
import { OrdersProvider } from "@/app/context/OrdersContext";

export default function OrdersLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <OrdersProvider>
      <div className="flex flex-col h-screen overflow-hidden bg-gray-100">
        {/* Header */}
        <header className="bg-white shadow-sm p-4 flex items-center">
          <h1 className="text-3xl font-bold">Orders</h1>
        </header>

        {/* Content area (scrollable) */}
        <main className="flex-1 overflow-auto p-4">{children}</main>
      </div>
    </OrdersProvider>
  );
}
