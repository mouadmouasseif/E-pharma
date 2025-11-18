// pages/DoctorPage.tsx
"use client";

import React, { useState } from "react";
import {
  ColumnDef,
  SortingState,
  VisibilityState,
  flexRender,
  getCoreRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { CreateDoctor } from "@/components/CreateDoctor"; // Import du composant CreateDoctor
import { useDoctorContext } from "@/app/context/DoctorContext"; // Import du contexte Doctor
import { Checkbox } from "@/components/ui/checkbox";
import EditSaveButton from "@/components/EditSaveButton"; // Import du nouveau composant

// Définition des colonnes de la table
export const columns: ColumnDef<any>[] = [
  {
    accessorKey: "id",
    header: "ID",
  },
  {
    accessorKey: "name",
    header: "Name",
  },
  {
    accessorKey: "email",
    header: "Email",
  },
  {
    accessorKey: "phone",
    header: "Phone",
  },
  {
    accessorKey: "speciality",
    header: "Speciality",
  },
  {
    accessorKey: "note",
    header: "Note",
  },
  {
    id: "select",
    header: ({ table }) => (
      <Checkbox
        checked={
          table.getIsAllPageRowsSelected() ||
          (table.getIsSomePageRowsSelected() && "indeterminate")
        }
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        aria-label="Select all"
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
        aria-label="Select row"
      />
    ),
    enableSorting: false,
    enableHiding: false,
  },
];

const DoctorPage = () => {
  const { doctor, updateDoctor } = useDoctorContext(); // Récupération des médecins depuis le contexte + la fonction de mise à jour
  const [globalFilter, setGlobalFilter] = useState("");
  const [sorting, setSorting] = useState<SortingState>([]);
  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({});
  const [rowSelection, setRowSelection] = useState({});
  const [isEditing, setIsEditing] = useState(false); // État pour activer/désactiver l'édition
  const [editedData, setEditedData] = useState([...doctor]); // État pour stocker les données modifiées

  const table = useReactTable({
    data: editedData, // Utilisation des données éditées
    columns,
    state: { sorting, globalFilter, columnVisibility, rowSelection },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    onColumnVisibilityChange: setColumnVisibility,
    onRowSelectionChange: setRowSelection,
  });

  const handleEditClick = () => {
    setIsEditing(true); // Activer l'édition
  };

  const handleSaveClick = () => {
    // Mise à jour des données dans le contexte ou via une API
    updateDoctor(editedData); // Fonction pour mettre à jour les données des médecins
    setIsEditing(false); // Désactiver l'édition
  };

  const handleCancelClick = () => {
    setEditedData([...doctor]); // Réinitialiser les données si l'utilisateur annule
    setIsEditing(false); // Désactiver l'édition
  };

  const handleInputChange = (id, key, value) => {
    const updatedData = editedData.map((item) => {
      if (item.id === id) {
        return { ...item, [key]: value }; // Mise à jour de la donnée modifiée
      }
      return item;
    });
    setEditedData(updatedData); // Mettre à jour les données éditées
  };

  return (
    <div className="w-full">
      <div className=" bg-gray-100 shadow-sm p-2 mb-2 flex justify-between items-center">
        <div className="flex-1">
          <h2 className="text-2xl text-green-500">Doctors Tables</h2>
        </div>
        <div className="flex items-center space-x-4">
          <CreateDoctor />
          <EditSaveButton
            isEditing={isEditing}
            onEdit={handleEditClick}
            onSave={handleSaveClick}
            onCancel={handleCancelClick}
          />
          <Input
            placeholder="Filter all columns..."
            value={globalFilter}
            onChange={(e) => setGlobalFilter(e.target.value)}
            className="max-w-sm bg-white rounded-full"
          />
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="outline"
                className="ml-auto rounded-full bg-green-600 text-white px-4 py-2"
              >
                Filtre
                <ChevronDown className="ml-2 h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              {table
                .getAllColumns()
                .filter((column) => column.getCanHide())
                .map((column) => (
                  <DropdownMenuCheckboxItem
                    key={column.id}
                    className="capitalize"
                    checked={column.getIsVisible()}
                    onCheckedChange={(value) =>
                      column.toggleVisibility(!!value)
                    }
                  >
                    {column.id}
                  </DropdownMenuCheckboxItem>
                ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
      <div className="rounded-md border bg-white">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <TableHead key={header.id}>
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow key={row.id}>
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      {isEditing ? (
                        <Input
                          value={cell.getValue() as string}
                          onChange={(e) =>
                            handleInputChange(
                              row.original.id,
                              cell.column.id,
                              e.target.value
                            )
                          }
                        />
                      ) : (
                        flexRender(
                          cell.column.columnDef.cell,
                          cell.getContext()
                        )
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={columns.length} className="h-24 text-center">
                  No results.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default DoctorPage;
