"use client";
import { Switch } from "@headlessui/react"; // For toggles, or you can create your own component.
import SettingLayout from "./layout";
import { useState } from "react";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
export default function SettingsPage() {
  const [darkMode, setDarkMode] = useState(false);
  const [emailNotifications, setEmailNotifications] = useState(false);
  const [pushNotifications, setPushNotifications] = useState(false);
  return (
    <div className="space-y-8">
      {/* Notifications */}
      <Accordion type="single" collapsible className="border rounded-xl">
        <AccordionItem value="item-1" className="p-5 w-full hover:bg-gray-200">
          <div className="flex justify-between items-center">
            <h2 className=" text-lg font-semibold">Dark Mode </h2>
            <div className="flex justify-between items-center ">
              {/* Title on the left */}

              {/* Switch on the right */}
              <Switch
                checked={darkMode}
                onChange={setDarkMode}
                className={` ${
                  darkMode ? "bg-green-500" : "bg-gray-200"
                } relative inline-flex items-center h-6 rounded-full w-11`}
              >
                <span className="sr-only">Enable dark mode</span>
                <span
                  className={`${
                    darkMode ? "translate-x-6" : "translate-x-1"
                  } inline-block w-4 h-4 transform bg-white rounded-full`}
                />
              </Switch>
            </div>
          </div>
        </AccordionItem>
        <AccordionItem value="item-2" className="p-5 w-full hover:bg-gray-200">
          <div className="flex justify-between items-center ">
            <h2 className=" text-lg font-semibold">Location</h2>

            <div className="flex justify-between items-center">
              {/* Title (Location) on the left */}

              {/* Span (Rabat, Ma) on the right */}
              <span className="text-gray-500">Rabat, Ma</span>
            </div>
          </div>
        </AccordionItem>
        <AccordionItem value="item-3">
          <AccordionTrigger className="p-5 w-full hover:bg-gray-200">
            <h2 className=" text-lg font-semibold">Notifications</h2>
          </AccordionTrigger>
          <AccordionContent>
            <div className="p-5 space-y-4 ">
              {/* Email Notifications */}
              <div className="flex justify-between items-center">
                <div className="flex items-center space-x-2">
                  <span>Email Notifications</span>
                </div>
                <Switch
                  checked={emailNotifications}
                  onChange={setEmailNotifications}
                  className={`${
                    emailNotifications ? "bg-green-500" : "bg-gray-200"
                  } relative inline-flex items-center h-6 rounded-full w-11`}
                >
                  <span className="sr-only">Enable email notifications</span>
                  <span
                    className={`${
                      emailNotifications ? "translate-x-6" : "translate-x-1"
                    } inline-block w-4 h-4 transform bg-white rounded-full`}
                  />
                </Switch>
              </div>

              {/* Push Notifications */}
              <div className="flex justify-between items-center">
                <div className="flex items-center space-x-2">
                  <span>Push Notifications</span>
                </div>
                <Switch
                  checked={pushNotifications}
                  onChange={setPushNotifications}
                  className={`${
                    pushNotifications ? "bg-green-500" : "bg-gray-200"
                  } relative inline-flex items-center h-6 rounded-full w-11`}
                >
                  <span className="sr-only">Enable push notifications</span>
                  <span
                    className={`${
                      pushNotifications ? "translate-x-6" : "translate-x-1"
                    } inline-block w-4 h-4 transform bg-white rounded-full`}
                  />
                </Switch>
              </div>
            </div>
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-4">
          <AccordionTrigger className="p-5 w-full hover:bg-gray-200">
            <h2 className="text-lg font-semibold ">Your Activity</h2>
          </AccordionTrigger>
          <AccordionContent className="space-y-5 p-5">
            <div className="flex justify-between items-center">
              <span className="text-gray-500"> Notifications History</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-500"> Favorite Patient</span>
            </div>
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-5">
          <AccordionTrigger className="p-5 w-full hover:bg-gray-200">
            {" "}
            <h2 className="text-lg font-semibold">Others</h2>
          </AccordionTrigger>
          <AccordionContent className="space-y-5 p-5">
            <div className="flex justify-between items-center">
              <span className="text-gray-500"> Recommend</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-500">Help</span>
            </div>
            <div className="flex justify-between items-center">
              <span>Feedback</span>
            </div>
          </AccordionContent>
        </AccordionItem>
        <AccordionItem
          value="item-6"
          className="  p-5 w-full hover:bg-gray-200"
        >
          <div className="flex justify-between items-center">
            <h2 className="text-lg font-semibold">Langage</h2>

            <Select>
              <SelectTrigger className="w-[180px] ">
                <SelectValue placeholder="Select a Langage" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectLabel></SelectLabel>
                  <SelectItem value="apple">Francais</SelectItem>
                  <SelectItem value="banana">Arabe</SelectItem>
                  <SelectItem value="blueberry">English</SelectItem>
                  <SelectItem value="grapes">Espagnol</SelectItem>
                  <SelectItem value="pineapple">Russe</SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>
        </AccordionItem>
      </Accordion>
    </div>
  );
}
