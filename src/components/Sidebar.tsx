"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Image from "next/image";
import {
  Menu,
  CircleArrowLeft,
  House,
  LayoutDashboard,
  FileText,
  User,
  Stethoscope,
  Pill,
  LogOut ,
} from "lucide-react";

import {
  Command,
  CommandGroup,
  CommandItem,
  CommandList,
} from "@/components/ui/command";

export default function Sidebar({ onToggle }) {
  const [collapsed, setCollapsed] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const router = useRouter();

  const toggleSidebar = () => {
    const newState = !collapsed;
    setCollapsed(newState);
    onToggle?.(newState);
  };

  const toggleResponsiveSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const menuList = [
    {
      group: "",
      items: [
        { onClick: toggleSidebar, icon: <Menu className="text-green-600"/>, text: "Menu" },
        { onClick: () => router.back(), icon: <CircleArrowLeft className="text-green-600"/>, text: "Back" },
        { href: "/", icon: <House className="text-green-600"/>, text: "Home" },
        { href: "/dashboard", icon: <LayoutDashboard className="text-green-600"/>, text: "Dashboard" },
        { href: "/orders", icon: <FileText className="text-green-600"/>, text: "Orders" },
        { href: "/patients", icon: <User className="text-green-600"/>, text: "Patients" },
        { href: "/doctors", icon: <Stethoscope className="text-green-600"/>, text: "Doctors" },
        { href: "/drugs", icon: <Pill className="text-green-600"/>, text: "Drugs " },
        { href: "/logout", icon: <LogOut className="text-red-600"/>, text: "Logout" },
      ],
    },
  ];

  return (
    <>
      {/* Mobile toggle button */}
      <button
        className="sm:hidden p-4 fixed top-4 left-4 z-50 bg-white rounded-full shadow"
        onClick={toggleResponsiveSidebar}
        aria-label="Toggle menu"
      >
        <Menu />
      </button>

      {/* Sidebar */}
      <div
        className={`fixed top-0 bottom-0 left-0  border-r z-40 
        transition-all duration-300 flex flex-col p-4
        ${collapsed ? "w-[80px]" : "w-[200px]"}
        ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}
        sm:translate-x-0 sm:static sm:h-screen`}
      >
        {/* Close on mobile */}
        <button
          className="sm:hidden self-end p-2 mb-2"
          onClick={toggleResponsiveSidebar}
          aria-label="Fermer le menu"
        >
          ✕
        </button>

       

        {/* Navigation */}
        <Command className="overflow-visible">
          <CommandList className="overflow-visible">
            {menuList.map((menu, i) => (
              <CommandGroup key={i} heading={!collapsed ? menu.group : ""}>
                {menu.items.map((item, j) => {
                  const key = `item-${i}-${j}`;
                  const content = (
                    <>
                      {item.icon}
                      {!collapsed && <span>{item.text}</span>}
                    </>
                  );

                  return item.href ? (
                    <Link href={item.href} key={key}>
                      <CommandItem className="flex items-center gap-2 cursor-pointer">
                        {content}
                      </CommandItem>
                    </Link>
                  ) : (
                    <CommandItem
                      key={key}
                      onSelect={item.onClick}
                      className="flex items-center gap-2 cursor-pointer"
                    >
                      {content}
                    </CommandItem>
                  );
                })}
              </CommandGroup>
            ))}
          </CommandList>
        </Command>
      </div>

      {/* Mobile overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-30 sm:hidden z-30"
          onClick={toggleResponsiveSidebar}
        />
      )}
    </>
  );
}
