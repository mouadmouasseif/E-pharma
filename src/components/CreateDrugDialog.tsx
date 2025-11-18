// CreateDrug.tsx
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
import { useDrugsContext } from "@/app/context/DrugContext"; // Utilisation du contexte

export function CreateDrugDialog() {
  const { setDrugs } = useDrugsContext(); // Utilisation du setter du contexte pour ajouter des médicaments
  const [formData, setFormData] = useState({
    id: "",
    name: "",
    form: "",
    dosage: "",
    ppv: "",
    nbrOfSells: "",
    dateExpiry: "",
    note: "",
  });

  // Fonction pour gérer la soumission du formulaire
  const handleSubmit = () => {
    setDrugs((prevDrugs) => [...prevDrugs, formData]); // Ajoute le nouveau médicament au tableau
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
          <DialogTitle>Create a new drug</DialogTitle>
          <DialogDescription>
            Fill in the form below to add a new drug to the list.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="id" className="text-right">
              ID
            </Label>
            <Input
              id="id"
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
              value={formData.name}
              onChange={handleInputChange}
              className="col-span-3"
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="form" className="text-right">
              Form
            </Label>
            <Input
              id="form"
              value={formData.form}
              onChange={handleInputChange}
              className="col-span-3"
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="dosage" className="text-right">
              Dosage
            </Label>
            <Input
              id="dosage"
              value={formData.dosage}
              onChange={handleInputChange}
              className="col-span-3"
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="ppv" className="text-right">
              PPV
            </Label>
            <Input
              id="ppv"
              value={formData.ppv}
              onChange={handleInputChange}
              className="col-span-3"
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="nbrOfSells" className="text-right">
              Nbr of Sells
            </Label>
            <Input
              id="nbrOfSells"
              value={formData.nbrOfSells}
              onChange={handleInputChange}
              className="col-span-3"
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="dateExpiry" className="text-right">
              Date Expiry
            </Label>
            <Input
              id="dateExpiry"
              type="date"
              value={formData.dateExpiry}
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
              value={formData.note}
              onChange={handleInputChange}
              className="col-span-3"
            />
          </div>
        </div>
        <DialogFooter>
        <Button className="rounded-full bg-green-600 text-white px-4 py-2 hover:bg-white hover:text-black"
        onClick={handleSubmit}>
            Add Drug
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
