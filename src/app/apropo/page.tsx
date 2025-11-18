"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Form, FormField, FormItem, FormLabel, FormControl, FormDescription, FormMessage } from "@/components/ui/form"; // Import des composants du formulaire
import { useForm } from "react-hook-form"; // Utilisation de react-hook-form pour la gestion des formulaires
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const SettingsPage: React.FC = () => {
  const form = useForm({
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  const onSubmit = (data: any) => {
    console.log(data);
    // Logique pour soumettre les données
  };

  return (
    <div>
      <Accordion type="single" collapsible className="border rounded-xl">
        {/* E-pharma est à jour */}
        <AccordionItem value="item-1" className="p-5 w-full hover:bg-gray-200">
          <div className="flex justify-between items-center">
            <h3 className="text-xl font-semibold mb-2 ">E-pharma est à jour</h3>
            <p> version 1.0.0</p>
          </div>
        </AccordionItem>

        {/* Obtenir de l'aide avec E-pharma */}
        <AccordionItem value="item-2" className="p-5 w-full hover:bg-gray-200">
          <div className="flex justify-between items-center">
            <h3 className="text-xl font-semibold mb-2">Obtenir de l'aide avec E-pharma</h3>
            <div>
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="outline">Open</Button>
                </SheetTrigger>
                <SheetContent size="full">
                  <SheetHeader>
                    <SheetTitle>Obtenir de l'aide avec E-pharma</SheetTitle>
                    <SheetDescription>
                      Si vous avez des questions ou des préoccupations concernant E-pharma, n'hésitez pas à nous contacter. Nous sommes là pour vous aider !
                    </SheetDescription>
                  </SheetHeader>
                  <div className="grid gap-4 py-4">
                    <p>
                      Pour toute assistance technique, ou pour des questions sur le fonctionnement du système, vous pouvez nous envoyer un message via le formulaire de contact ci-dessous ou nous appeler directement.
                    </p>
                  </div>

                  <SheetFooter>
                    <SheetClose asChild>
                      <Button type="button">Fermer</Button>
                    </SheetClose>
                  </SheetFooter>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </AccordionItem>

        {/* Signaler un problème */}
        <AccordionItem value="item-3" className="p-5 w-full hover:bg-gray-200">
          <div className="flex justify-between items-center">
            <h3 className="text-xl font-semibold mb-2">Signaler un problème</h3>
            <div>
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="outline">Open</Button>
                </SheetTrigger>
                <SheetContent size="full">
                  <SheetHeader>
                    <SheetTitle>Signaler un problème</SheetTitle>
                    <SheetDescription>
                      Si vous rencontrez des bugs ou des dysfonctionnements, veuillez remplir le formulaire ci-dessous.
                    </SheetDescription>
                  </SheetHeader>
                  <div className="grid gap-4 py-4">
                    <Form {...form}>
                      <form onSubmit={form.handleSubmit(onSubmit)}>
                        <FormField
                          control={form.control}
                          name="name"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Nom</FormLabel>
                              <FormControl>
                                <Input placeholder="Votre nom" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="email"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Email</FormLabel>
                              <FormControl>
                                <Input placeholder="Votre email" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="message"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Message</FormLabel>
                              <FormControl>
                                <Input placeholder="Votre message" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <SheetFooter>
                          <SheetClose asChild>
                            <Button type="submit">Envoyer</Button>
                          </SheetClose>
                        </SheetFooter>
                      </form>
                    </Form>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </AccordionItem>

        {/* Règles de confidentialité */}
        <AccordionItem value="item-4" className="p-5 w-full hover:bg-gray-200">
          <div className="flex justify-between items-center">
            <h3 className="text-xl font-semibold mb-2 flex-1">Règles de confidentialité</h3>
            <div>
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="outline">Open</Button>
                </SheetTrigger>
                <SheetContent size="full">
                  <SheetHeader>
                    <SheetTitle>Règles de confidentialité</SheetTitle>
                    <SheetDescription>
                      Nous prenons la confidentialité de vos données très au sérieux. Lisez nos règles de confidentialité pour en savoir plus sur la manière dont nous traitons vos informations.
                    </SheetDescription>
                  </SheetHeader>
                  <div className="grid gap-4 py-4">
                    <p>Nous nous engageons à protéger vos données personnelles et à respecter toutes les lois en vigueur sur la confidentialité des données.</p>
                  </div>

                  <SheetFooter>
                    <SheetClose asChild>
                      <Button type="button">Fermer</Button>
                    </SheetClose>
                  </SheetFooter>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </AccordionItem>
      </Accordion>
    </div>
  );
};

export default SettingsPage;
