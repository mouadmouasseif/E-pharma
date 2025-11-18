"use client";
import React, { useState } from "react";
import { useForm, FormProvider } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Image from "next/image";
import {
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { EyeOff, Eye, Trash2 } from "lucide-react";

export default function ProfileCard() {
  const [isEditing, setIsEditing] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [images, setImages] = useState({
    pharmacist: "/Image/image.jpg",
    pharmacy: "/Image/image.jpg",
  });

  const form = useForm({
    defaultValues: {
      firstName: "Ahmed",
      lastName: "Fahmi",
      phone: "+212 9565 6766",
      email: "ahmed.fahmi@gmail.com",
      password: "********",
      patientID: "9409688",
      pharmacyName: "IBN SINA",
      pharmacyPhone: "+212 9567 6756",
      pharmacyAddress: "23, Blvd Mohammed V, Agdal, Rabat, Maroc",
      operators: [{ name: "Hamza" }, { name: "Sara" }],
    },
  });

  const { control, handleSubmit, watch, formState } = form;

  const saveChanges = (data) => {
    console.log("Form data saved:", data);
    setIsEditing(false); // Désactiver l'édition après la sauvegarde
  };

  const handleImageChange = (e, key) => {
    const file = e.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setImages((prevImages) => ({ ...prevImages, [key]: imageUrl }));
    }
  };

  return (
    <FormProvider {...form}>
      <div className="flex-1 items-center space-x-4">
        <header className="bg-white shadow-sm p-4 mb-4 flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <div className="flex justify-end  space-x-2">
          <div className="flex-1">
            <h1 className="text-2xl">Pharmacy</h1>
          </div>
          <div className="flex justify-end items-end space-x-4">
            <Button className="rounded-full bg-blue-600 text-white px-4 py-2">
              Create
            </Button>
            {isEditing ? (
                <>
                  <Button
                    type="button"
                    onClick={() => setIsEditing(false)}
                    className="rounded-full bg-blue-600 hover:bg-blue-400"
                  >
                    Save
                  </Button>
                </>
              ) : (
                <Button
                  type="button"
                  onClick={() => setIsEditing(true)}
                  className="rounded-full bg-blue-600 hover:bg-blue-400"
                >
                  Edit
                </Button>
              )}
            <Button className="rounded-full bg-blue-600 text-white px-4 py-2">
              Filter
            </Button>
            <Button className="rounded-full bg-blue-600 text-white px-4 py-2">
              View
            </Button>
          </div>
       
            
            </div>
          </div>
        </header>

        <form
          onSubmit={handleSubmit(saveChanges)}
          className="space-y-4 lg:space-y-0 lg:grid lg:grid-cols-3 lg:gap-4"
        >
          {/* Profile Card */}
          <Card className="w-full">
            <CardHeader className="flex items-center space-x-4">
              <CardTitle>Pharmacist</CardTitle>
              <div className="relative">
                <Image
                  src={images.pharmacist}
                  alt="Profile image"
                  width={164}
                  height={164} // Conservez les mêmes valeurs pour que l'image ne change pas de taille
                  className="rounded-full object-cover"
                />
                {isEditing && (
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleImageChange(e, "pharmacist")}
                    className="absolute top-0 left-0 w-full h-full opacity-0 cursor-pointer"
                  />
                )}
              </div>
            </CardHeader>
            <CardContent className="space-y-2 py-4">
              {["firstName", "lastName", "phone", "email"].map((field) => (
                <FormField
                  key={field}
                  control={control}
                  name={field}
                  render={({ field: formField }) => (
                    <FormItem>
                      <FormLabel>
                        {field.charAt(0).toUpperCase() + field.slice(1)}
                      </FormLabel>
                      <FormControl>
                        <Input
                          {...formField}
                          readOnly={!isEditing}
                          className={`${isEditing ? "" : "bg-gray-100"}`}
                        />
                      </FormControl>
                      {formState.errors[field] && (
                        <FormMessage>
                          {formState.errors[field]?.message}
                        </FormMessage>
                      )}
                    </FormItem>
                  )}
                />
              ))}

              {/* Password Field */}
              <FormField
                control={control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Password</FormLabel>
                    <FormControl>
                      <div className="flex items-center space-x-2">
                        <Input
                          type={showPassword ? "text" : "password"}
                          {...field}
                          readOnly={!isEditing}
                          className={`${isEditing ? "" : "bg-gray-100"}`}
                        />
                        {isEditing && (
                          <Button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="bg-gray-600 hover:bg-gray-300"
                          >
                            {showPassword ? <EyeOff /> : <Eye />}
                          </Button>
                        )}
                      </div>
                    </FormControl>
                    {formState.errors.password && (
                      <FormMessage>
                        {formState.errors.password?.message}
                      </FormMessage>
                    )}
                  </FormItem>
                )}
              />
            </CardContent>
          </Card>

          {/* Pharmacy Card */}
          <Card className="w-full">
            <CardHeader className="flex items-center space-x-4">
              <CardTitle>Pharmacy</CardTitle>
              <div className="relative">
                <Image
                  src={images.pharmacy}
                  alt="Profile image"
                  width={164}
                  height={64}
                  className="rounded-full"
                />
                {isEditing && (
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleImageChange(e, "pharmacy")}
                    className="absolute top-0 left-0 w-full h-full opacity-0 cursor-pointer"
                  />
                )}
              </div>
            </CardHeader>
            <CardContent className="space-y-2 py-4">
              <FormField
                control={control}
                name="patientID"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Patient ID</FormLabel>
                    <FormControl>
                      <Input {...field} readOnly className="bg-gray-100" />
                    </FormControl>
                  </FormItem>
                )}
              />

              {["pharmacyName", "pharmacyPhone", "pharmacyAddress"].map(
                (field) => (
                  <FormField
                    key={field}
                    control={control}
                    name={field}
                    render={({ field: formField }) => (
                      <FormItem>
                        <FormLabel>
                          {field.charAt(0).toUpperCase() + field.slice(1)}
                        </FormLabel>
                        <FormControl>
                          <Input
                            {...formField}
                            readOnly={!isEditing}
                            className={`${isEditing ? "" : "bg-gray-100"}`}
                          />
                        </FormControl>
                        {formState.errors[field] && (
                          <FormMessage>
                            {formState.errors[field]?.message}
                          </FormMessage>
                        )}
                      </FormItem>
                    )}
                  />
                )
              )}
            </CardContent>
          </Card>

          

          {/* Buttons for saving or editing */}
        </form>
      </div>
    </FormProvider>
  );
}
