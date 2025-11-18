import SwitchOLayout from "./layout";
import Image from "next/image";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
export default function SwitchOPage() {
  const operators = [
    { id: 1, name: "Ahmed " },
    { id: 2, name: "Hamza" },
    { id: 3, name: "Sara" },
  ];

  return (
    <div className="flex justify-top space-x-6">
      {operators.map((operator) => (
        <div key={operator.id} className="cursor-pointer">
          <Card>
            <CardHeader>
              <CardTitle className="justify-center text-center">
                {operator.name}
              </CardTitle>
              <CardDescription></CardDescription>
            </CardHeader>
            <CardContent>
              <Image
                src="/Image/op.png"
                alt={operator.name}
                width={200}
                height={100}
                className="h-24 w-24 rounded-full border-2 border-gray-600 hover:border-green-500"
              />
            </CardContent>
          </Card>
        </div>
      ))}
    </div>
  );
}
