"use client"
import React, { useState } from "react";
import { Button } from "@/components/ui/button";

export default function Layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>)  {
  const [isEditing, setIsEditing] = useState(false);

  return (
    <div className="container mx-auto ">
      
      <main className="bg-white shadow-sm ">
      {children}
        </main> 
  </div>
  );
}
