// app/layout.tsx
import React from "react";

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="flex flex-col min-h-screen">
       <header className="bg-white shadow-sm p-4 flex justify-between items-center">
       <h1 className="text-3xl font-bold mb-4">Terms and Conditions</h1>
        </header>
        <main className="bg-white shadow-sm p-4">{children}</main>
        <footer className="bg-white shadow-sm p-4 flex justify-end items-center">
          {/* Footer content */}
        </footer>
      <footer>
        <p>&copy; {new Date().getFullYear()} Company Name. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Layout;
