"use client";

import React, { useState, useEffect } from "react";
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

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { ChevronDown, ArrowUpDown } from "lucide-react";
import { CreateOrders } from "@/components/CreateOrders";
import { useOrdersContext } from "@/app/context/OrdersContext";
import EditSaveButton from "@/components/EditSaveButton";

// Header sorter
const SortHeader = ({ label, column }) => (
  <Button
    variant="ghost"
    onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
  >
    {label}
    <ArrowUpDown className="ml-2 h-4 w-4" />
  </Button>
);

// Table columns
const getColumns = (toggleAction): ColumnDef<any>[] => [
  { accessorKey: "id", header: ({ column }) => <SortHeader label="ID" column={column} />, cell: (info) => <div className="text-right">{info.getValue()}</div> },
  { accessorKey: "reception_Date", header: ({ column }) => <SortHeader label="Reception Date" column={column} />, cell: (info) => <div className="text-right">{info.getValue()}</div> },
  { accessorKey: "reply_Date", header: ({ column }) => <SortHeader label="Reply Date" column={column} />, cell: (info) => <div className="text-right">{info.getValue()}</div> },
  { accessorKey: "patient_ID", header: ({ column }) => <SortHeader label="Patient ID" column={column} />, cell: (info) => <div className="text-right">{info.getValue()}</div> },
  { accessorKey: "User_Id", header: ({ column }) => <SortHeader label="User ID" column={column} />, cell: (info) => <div className="text-right">{info.getValue()}</div> },
  { accessorKey: "status", header: ({ column }) => <SortHeader label="Status" column={column} />, cell: (info) => <div className="text-left">{info.getValue()}</div> },
  { accessorKey: "operator", header: ({ column }) => <SortHeader label="Operator" column={column} />, cell: (info) => <div className="text-left">{info.getValue()}</div> },
  { accessorKey: "amount", header: ({ column }) => <SortHeader label="Amount" column={column} />, cell: (info) => <div className="text-right">{info.getValue()}</div> },
  { accessorKey: "doctor_ID", header: ({ column }) => <SortHeader label="Doctor ID" column={column} />, cell: (info) => <div className="text-right">{info.getValue()}</div> },
  { accessorKey: "note", header: ({ column }) => <SortHeader label="Note" column={column} />, cell: (info) => <div className="text-left">{info.getValue()}</div> },
  {
    id: "action",
    header: "Action",
    cell: ({ row }) => (
      <TableCell className="flex justify-center items-center">
        <Checkbox
          checked={row.original.actionChecked}
          onCheckedChange={(isChecked) =>
            toggleAction(row.original.id, isChecked)
          }
        />
      </TableCell>
    ),
  },
];

// Main Component
const OrdersPage = () => {
  const { orders, updateOrders, toggleAction } = useOrdersContext();
  const [globalFilter, setGlobalFilter] = useState("");
  const [sorting, setSorting] = useState<SortingState>([]);
  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({});
  const [rowSelection, setRowSelection] = useState({});
  const [isEditing, setIsEditing] = useState(false);
  const [editedData, setEditedData] = useState([...orders]);
  const [isAnyActionChecked, setIsAnyActionChecked] = useState(false);
  const selectedRowId = Object.keys(rowSelection)[0];

  const table = useReactTable({
    data: editedData,
    columns: getColumns(toggleAction),
    state: { sorting, globalFilter, columnVisibility, rowSelection },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    onColumnVisibilityChange: setColumnVisibility,
    onRowSelectionChange: setRowSelection,
  });

  useEffect(() => {
    setIsAnyActionChecked(orders.some((order) => order.actionChecked));
  }, [orders]);

  const handleEditClick = () => setIsEditing(true);
  const handleSaveClick = () => {
    updateOrders(editedData);
    setIsEditing(false);
  };
  const handleCancelClick = () => {
    setEditedData([...orders]);
    setIsEditing(false);
  };
  const handleInputChange = (id, key, value) => {
    setEditedData((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, [key]: value } : item
      )
    );
  };

 return (
  <div className="h-[90vh] flex flex-col w-full">
    {/* Header + Controls */}
    <div className="bg-white shadow-sm p-4 flex flex-wrap justify-between items-center gap-2">
      <h2 className="text-2xl font-bold">Orders</h2>
      <div className="flex flex-wrap gap-2 items-center">
        <CreateOrders />
        <EditSaveButton
          isEditing={isEditing}
          onEdit={handleEditClick}
          onSave={handleSaveClick}
          onCancel={handleCancelClick}
          disabled={!isAnyActionChecked}
        />
        <Input
          placeholder="Filter all columns..."
          value={globalFilter}
          onChange={(e) => setGlobalFilter(e.target.value)}
          className="max-w-sm bg-white rounded-full"
        />
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" className="rounded-full bg-white text-black">
              Filter
              <ChevronDown className="ml-2 h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            {table.getAllColumns()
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

    {/* Table Area */}
    <div className="flex-1 overflow-auto mt-2">
      <div className="border rounded-md bg-white min-w-full h-full overflow-x-auto">
        <Table className="min-w-full border-collapse">
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <TableHead
                    key={header.id}
                    className="text-center border border-gray-300"
                  >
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
                    <TableCell
                      key={cell.id}
                      className={`border border-gray-300 ${
                        ["id", "amount", "doctor_ID", "User_Id"].includes(cell.column.id)
                          ? "text-right"
                          : "text-left"
                      }`}
                    >
                      {isEditing &&
                      row.id === selectedRowId &&
                      cell.column.id !== "action" ? (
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
                        flexRender(cell.column.columnDef.cell, cell.getContext())
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={table.getAllColumns().length}
                  className="text-center py-4"
                >
                  No results.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  </div>
);

};

export default OrdersPage;
