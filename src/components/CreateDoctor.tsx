// CreateDoctor.tsx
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
import { useDoctorContext } from "@/app/context/DoctorContext"; // Utilisation du contexte

export function CreateDoctor() {
  const { setDoctor } = useDoctorContext(); // Utilisation du setter du contexte pour ajouter des médicaments
  const [formData, setFormData] = useState({
    id: "",
    name: "",
    email: "",
    phone: "",
    Speciality: "",
    note: "",
  });

  // Fonction pour gérer la soumission du formulaire
  const handleSubmit = () => {
    setDoctor((prevDoctor) => [...prevDoctor, formData]); // Ajoute le nouveau médicament au tableau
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
          <DialogTitle>Create a new Patient</DialogTitle>
          <DialogDescription>
            Fill in the form below to add a new Patient to the list.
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
            <Label htmlFor="email" className="text-right">
              Email
            </Label>
            <Input
              id="email"
              type="text"
              value={formData.email}
              onChange={handleInputChange}
              className="col-span-3"
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="phone" className="text-right">
              Phone
            </Label>
            <Input
              id="Phone"
              type="number"
              value={formData.phone}
              onChange={handleInputChange}
              className="col-span-3"
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="Speciality" className="text-right">
            Speciality
            </Label>
            <Input
              id="Speciality"
              type="number"
              value={formData.Speciality}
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
            Add Doctor
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
