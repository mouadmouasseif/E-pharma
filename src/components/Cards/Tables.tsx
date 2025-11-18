"use client";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const invoices = [
  {
    invoice: "INV001",
    PatientStatus: "Paid",
    totalname : "$250.00",
    PatientMethod: "Credit Card",
  },
  {
    invoice: "INV002",
    PatientStatus: "Pending",
    totalname : "$150.00",
    PatientMethod: "PayPal",
  },
  {
    invoice: "INV003",
    PatientStatus: "Unpaid",
    totalname : "$350.00",
    PatientMethod: "Bank Transfer",
  },
  {
    invoice: "INV004",
    PatientStatus: "Paid",
    totalname : "$450.00",
    PatientMethod: "Credit Card",
  },
  {
    invoice: "INV005",
    PatientStatus: "Paid",
    totalname : "$550.00",
    PatientMethod: "PayPal",
  },
  {
    invoice: "INV006",
    PatientStatus: "Pending",
    totalname : "$200.00",
    PatientMethod: "Bank Transfer",
  },
  {
    invoice: "INV007",
    PatientStatus: "Unpaid",
    totalname : "$300.00",
    PatientMethod: "Credit Card",
  },
];

export function TableDemo() {
  return (
    <Table>
      <TableCaption>A list of your recent invoices.</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead className="w-[100px]">Invoice</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Method</TableHead>
          <TableHead className="text-right">name </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {invoices.map((invoice) => (
          <TableRow key={invoice.invoice}>
            <TableCell className="font-medium">{invoice.invoice}</TableCell>
            <TableCell>{invoice.PatientStatus}</TableCell>
            <TableCell>{invoice.PatientMethod}</TableCell>
            <TableCell className="text-right">{invoice.totalname }</TableCell>
          </TableRow>
        ))}
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableCell colSpan={3}>Total</TableCell>
          <TableCell className="text-right">$2,500.00</TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  );
}
