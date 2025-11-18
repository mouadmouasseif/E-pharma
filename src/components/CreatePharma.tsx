// CreatePharmacy.tsx
"use client"
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { usePharmaContext } from "@/app/context/PharmaContext"; // Utilisation du contexte

export function CreatePharma() {
  const { setPharma } = usePharmaContext(); // Utilisation du setter du contexte pour ajouter des médicaments
  const [formData, setFormData] = useState({
    id: "",
    name: "",
    Email: "",
    Phone: "",
    Pharmacy_Name	: "",
    Pharmacy_Patient_ID	: "",
    Number_of_Connect: "",
    Total_Amout: "",
    note: "",
  });

  // Fonction pour gérer la soumission du formulaire
  const handleSubmit = () => {
    setPharma((prevPharma) => [...prevPharma, formData]); // Ajoute le nouveau médicament au tableau
  };

  // Fonction pour gérer les changements dans le formulaire
  const handleInputChange = (e: any) => {
    const { id, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [id]: value,
    }));
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button className="rounded-full bg-green-600 text-white px-4 py-2 hover:bg-white hover:text-black">
          Create
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Create a new Pharmacy</DialogTitle>
          <DialogDescription>
            Fill in the form below to add a new Pharmacy to the list.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="id" className="text-right">
              ID
            </Label>
            <Input
              id="id"
              type="number"
              value={formData.id}
              onChange={handleInputChange}
              className="col-span-3"
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="name" className="text-right">
              Name
            </Label>
            <Input
              id="name"
              type="text"
              value={formData.name}
              onChange={handleInputChange}
              className="col-span-3"
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="Email" className="text-right">
              Email
            </Label>
            <Input
              id="Email"
              type="text"
              value={formData.Email}
              onChange={handleInputChange}
              className="col-span-3"
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="Phone" className="text-right">
              Phone
            </Label>
            <Input
              id="Phone"
              type="number"
              value={formData.Phone}
              onChange={handleInputChange}
              className="col-span-3"
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="Pharmacy_Name" className="text-right">
            Pharmacy Name
            </Label>
            <Input
              id="Pharmacy_Name"
              type="number"
              value={formData.Pharmacy_Name}
              onChange={handleInputChange}
              className="col-span-3"
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="Pharmacy_Patient_ID" className="text-right">
            Pharmacy Patient ID
            </Label>
            <Input
              id="Pharmacy_Patient_ID"
              value={formData.Pharmacy_Patient_ID}
              onChange={handleInputChange}
              className="col-span-3"
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="Number_of_Connect" className="text-right">
            Number of Connect
                        </Label>
            <Input
              id="Number_of_Connect"
              type="number"
              value={formData.Number_of_Connect}
              onChange={handleInputChange}
              className="col-span-3"
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="Total_Amout" className="text-right">
            Total Amount
            </Label>
            <Input
              id="Total_Amout"
              type="number"
              value={formData.Total_Amout}
              onChange={handleInputChange}
              className="col-span-3"
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="note" className="text-right">
              Note
            </Label>
            <Input
              id="note"
              type="text"
              value={formData.note}
              onChange={handleInputChange}
              className="col-span-3"
            />
          </div>
        </div>
        <DialogFooter>
        <Button className="rounded-full bg-green-600 text-white px-4 py-2 hover:bg-white hover:text-black"
        onClick={handleSubmit}>
            Add Pharmacy
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
