"use client";

import Link from "next/link";
import { useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Users,
  BellIcon,
  EllipsisVertical,
} from "lucide-react";

export default function Header() {
  const [notifications, setNotifications] = useState([
    {
      text: "this is a notification",
      date: "02-01-2023",
      read: true,
    },
    {
      text: "this is another notification",
      date: "02-01-2023",
      read: false,
    },
  ]);

  return (
    <header className="flex items-center justify-between p-4 border-b bg-white">
      {/* Left: Logo */}
      <div className="flex items-center">
        <Image
          src="/Image/logo.png"
          alt="Logo"
          width={40}
          height={40}
        />
      </div>

      {/* Right: Buttons / Actions */}
      <div className="flex items-center space-x-4">
        {/* Users Menu */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="icon">
              <Users className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuLabel>My Account</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <Link href="/profil">Profile</Link>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Link href="/SwitchO">Switch Operator</Link>
            </DropdownMenuItem>
            <DropdownMenuItem>Log Out</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Notifications */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="icon" className="relative">
              <div
                className={`absolute -top-1 -right-1 h-3 w-3 rounded-full ${
                  notifications.find((x) => x.read) ? "bg-green-500" : "bg-gray-300"
                }`}
              />
              <BellIcon className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            {notifications.map((item, idx) => (
              <DropdownMenuItem key={idx} className="flex flex-col items-start">
                <span className="text-sm">{item.text}</span>
                <span className="text-xs text-gray-500">{item.date}</span>
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>

        {/* More Options */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="icon">
              <EllipsisVertical className="h-5 w-5" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem>
              <Link href="/settings">Settings</Link>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Link href="/apropo">About</Link>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Link href="/Terms">Terms</Link>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Link href="/Help">Help</Link>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
