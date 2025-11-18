// CreateOrders.tsx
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
import { useOrdersContext } from "@/app/context/OrdersContext";

export function CreateOrders() {
  const { setOrders } = useOrdersContext();
  const [formData, setFormData] = useState({
    id: "",
    reception_Date: "",
    reply_Date: "",
    patient_ID: "",
    user_ID: "",
    status: "Delivered", // Valeur par défaut
    operator: "",
    amount: "",
    doctor_ID: "",
    note: "",
  });
  const [dialogOpen, setDialogOpen] = useState(false);

  // Fonction pour gérer la soumission du formulaire
  const handleSubmit = () => {
    if (formData.id && formData.reception_Date && formData.patient_ID) {
      setOrders((prevOrders) => [...prevOrders, formData]);
      setDialogOpen(false);
      setFormData({
        id: "",
        reception_Date: "",
        reply_Date: "",
        patient_ID: "",
        user_ID: "",
        status: "Delivered",
        operator: "",
        amount: "",
        doctor_ID: "",
        note: "",
      });
    } else {
      alert("Veuillez remplir les champs obligatoires.");
    }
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
    <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
      <DialogTrigger asChild>
        <Button className="rounded-full bg-white text-black px-4 py-2 hover:bg-white hover:text-black">
          Create
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Create a new Order</DialogTitle>
          <DialogDescription>
            Fill in the form below to add a new Order to the list.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="id" className="text-right">ID</Label>
            <Input
              id="id"
              type="number"
              value={formData.id}
              onChange={handleInputChange}
              className="col-span-3"
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="reception_Date" className="text-right">Reception Date</Label>
            <Input
              id="reception_Date"
              type="date"
              value={formData.reception_Date}
              onChange={handleInputChange}
              className="col-span-3"
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="reply_Date" className="text-right">Reply Date</Label>
            <Input
              id="reply_Date"
              type="date"
              value={formData.reply_Date}
              onChange={handleInputChange}
              className="col-span-3"
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="patient_ID" className="text-right">Patient ID</Label>
            <Input
              id="patient_ID"
              type="number"
              value={formData.patient_ID}
              onChange={handleInputChange}
              className="col-span-3"
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="user_ID" className="text-right">User ID</Label>
            <Input
              id="user_ID"
              type="number"
              value={formData.user_ID}
              onChange={handleInputChange}
              className="col-span-3"
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="status" className="text-right">Status</Label>
            <select
              id="status"
              value={formData.status}
              onChange={handleInputChange}
              className="col-span-3 border rounded-md p-2"
            >
              <option value="Delivered">Delivered</option>
              <option value="Received">Received</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="operator" className="text-right">Operator</Label>
            <select
              id="operator"
              value={formData.operator}
              onChange={handleInputChange}
              className="col-span-3 border rounded-md p-2"
            >
              <option value="Delivered">Ahmed</option>
              <option value="Received">Hamza</option>
              <option value="Rejected">Sara</option>
            </select>
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="amount" className="text-right">Amount</Label>
            <Input
              id="amount"
              type="number"
              value={formData.amount}
              onChange={handleInputChange}
              className="col-span-3"
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="doctor_ID" className="text-right">Doctor ID</Label>
            <Input
              id="doctor_ID"
              type="number"
              value={formData.doctor_ID}
              onChange={handleInputChange}
              className="col-span-3"
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="note" className="text-right">Note</Label>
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
          <Button
            className="rounded-full bg-white text-black px-4 py-2 hover:bg-gray-600 hover:text-black"
            onClick={handleSubmit}
          >
            Add Order
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
