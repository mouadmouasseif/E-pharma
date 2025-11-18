import React from "react";
import Image from "next/image";
import DruginfoLayout from "./layout";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
export default function DrugInfoPage() {
  return (
    <div className="bg-white p-6 rounded shadow">
      {/* Order Details */}
      <div className="flex justify-between">
        <div className="w-2/3 space-y-4">
          <div className="flex">
            <span className="font-bold w-1/4">Date Expiration:</span>
            <span>12/03/2025</span>
          </div>
          <div className="flex">
            <span className="font-bold w-1/4">Forme:</span>
            <span>COMPRIME</span>
          </div>
          <div className="flex">
            <span className="font-bold w-1/4">Dosage:</span>
            <span>500mg</span>
          </div>
          <div className="flex">
            <span className="font-bold w-1/4">PPV:</span>
            <span>10.00</span>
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
            src="/images/drug-box.png"
            alt="Drug Box"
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

      {/* Information Section */}
      <div className="mt-8 bg-gray-100 p-4 rounded">
        <h3 className="font-bold mb-2">Information</h3>
        <p>
          Here goes a paragraph about the information about the drug. For more
          information, please see VIDAL and other sources. Here goes a paragraph
          about the drug, how to use, dosage, and other relevant details.
        </p>
      </div>
    </div>
  );
}
