// components/layout.tsx
import React from "react";
import Image from "next/image";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="space-y-4">
      {/* Header */}
      <header className="p-4 bg-white-800">
        <h1 className="text-2xl"> À propos de E-pharma</h1>
      </header>

      {/* Main Content */}
      <main className="container mx-auto">{children}</main>

      {/* Footer */}
      <footer className=" bg-white-800 text-gray text-center">
        <Accordion type="single" collapsible className="border rounded-xl">
          <AccordionItem value="item-1" className="w-full p-5">
            <div className="flex justify-between items-center">
              <h3 className="text-l font-semibold mb-2 ">E-pharma Web</h3>
            </div>
            <div className="flex items-center">
              <h3 className="text-l font-semibold mb-2 ">
                © 2024 <a href="https://mouadmouasseif.netlify.app/">Mouad mouasseif</a>&&<a href="https://mservice.netlify.app/">Mouasseif Service</a>.. Tous droits réservés.
              </h3>

              {/* Contenu du formulaire de modification des paramètres */}
            </div>
            <div className="flex items-center">
              <h3 className="text-l font-semibold mb-2 ">
                {" "}
                E-pharma fonctionne grâce au projet Mouasseif Service à d'autres{" "}
                <a href="#" className="text-blue-700 hover:text-blue-400">
                  logiciels libres
                </a>
                .
              </h3>
            </div>
            <div className="flex items-center">
              <h3 className="text-l font-semibold mb-2 ">
                <a href="#" className="text-blue-700 hover:text-blue-400">
                  Conditions d'utilisation
                </a>{" "}
              </h3>
            </div>
          </AccordionItem>
        </Accordion>
      </footer>
    </div>
  );
};

export default Layout;
