import React from "react";
import Image from "next/image";
import DoctinfoLayout from "./layout";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
export default function DoctInfoPage() {
  return (
    <div className="bg-white p-6 rounded shadow">
      {/* Order Details */}
      <div className="flex justify-between">
        <div className="w-2/3 space-y-4">
          <div className="flex">
            <span className="font-bold w-1/4">Date first connection </span>
            <span>12/03/2024</span>
          </div>
          <div className="flex">
            <span className="font-bold w-1/4">name </span>
            <span>Amine Amini</span>
          </div>
          <div className="flex">
            <span className="font-bold w-1/4">Phone</span>
            <span>+21278678612</span>
          </div>
          <div className="flex">
            <span className="font-bold w-1/4">Email</span>
            <span>------</span>
          </div>

          {/* History Links */}
          <div className="flex space-x-4">
            <div>
              <span className="font-bold block">History Of Orders:</span>
              <a href="#" className="text-blue-500 underline">
                Click Here
              </a>
            </div>
            <div>
              <span className="font-bold block">History Of Doctors:</span>
              <a href="#" className="text-blue-500 underline">
                Click Here
              </a>
            </div>
            <div>
              <span className="font-bold block">History Of Patients:</span>
              <a href="#" className="text-blue-500 underline">
                Click Here
              </a>
            </div>
          </div>
        </div>

        {/* Drug Photo */}
        <div className="w-1/3">
          <Image
            src="/Image/doct.jpeg"
            alt="Profil Doct"
            width={200}
            height={100}
            className="rounded"
          />
          <div className="">
            <Label htmlFor="Note" className="text-right mr-4">
              Note
            </Label>
            <Input id="Note" defaultValue=" " className="col-span-3" />
          </div>
        </div>
      </div>
    </div>
  );
}
