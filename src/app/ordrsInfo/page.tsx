import Image from "next/image";

export default function OrdersInfo() {
  return (
    <div className="bg-white p-6 rounded-lg shadow-lg">
      {/* Orders Header */}
      <h1 className="text-2xl font-bold mb-4">Orders</h1>

      {/* Order Details */}
      <div className="flex space-x-8 mb-6">
        <div className="space-y-4">
          <div>
            <label className="font-semibold">Date:</label>
            <input
              type="text"
              value="12/03/2024"
              readOnly
              className="ml-2 border rounded p-2 w-40"
            />
          </div>
          <div>
            <label className="font-semibold">User:</label>
            <a href="#" className="ml-2 text-blue-600 underline">
              Fouad Amri (123423)
            </a>
          </div>
          <div>
            <label className="font-semibold">Patient:</label>
            <a href="#" className="ml-2 text-blue-600 underline">
              Adil Othid (1234324)
            </a>
          </div>
          <div>
            <label className="font-semibold">Doctor:</label>
            <a href="#" className="ml-2 text-blue-600 underline">
              Amin Amriri (123387)
            </a>
          </div>
        </div>
        <div>
          {/* Placeholder for Image */}
          <Image
            src="/Image/Ordn.png"
            alt="Prescription"
            width={100}
            height={100}
          />
        </div>
        <div className="space-y-4">
          <div>
            <label className="font-semibold">Total:</label>
            <input
              type="text"
              value="50.00"
              readOnly
              className="ml-2 border rounded p-2 w-40"
            />
          </div>
          <div>
            <label className="font-semibold">Operator:</label>
            <span className="ml-2">Hamza</span>
          </div>
        </div>
      </div>

      {/* Status and Notes */}
      <div className="flex items-center space-x-8 mb-4">
        <div className="space-x-4">
          <label className="font-semibold">Status:</label>
          <button className="rounded-full bg-green-600 text-white px-4 py-2">
            Delivered
          </button>
          <button className="rounded-full bg-red-600 text-white px-4 py-2">
            Rejected
          </button>
        </div>
        <div>
          <label className="font-semibold">Note:</label>
          <input
            type="text"
            value=""
            placeholder="Add a note"
            className="ml-2 border rounded p-2 w-80"
          />
        </div>
      </div>

      {/* Table of Orders */}
      <table className="table-auto w-full border-collapse border border-gray-300 mt-4">
        <thead>
          <tr className="bg-gray-200">
            <th className="border px-4 py-2">#</th>
            <th className="border px-4 py-2">Drug</th>
            <th className="border px-4 py-2">Form</th>
            <th className="border px-4 py-2">Dosage</th>
            <th className="border px-4 py-2">PPV</th>
            <th className="border px-4 py-2">No of Units</th>
            <th className="border px-4 py-2">Date Expiry</th>
            <th className="border px-4 py-2">Notes</th>
            <th className="border px-4 py-2">Action</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="border px-4 py-2">1</td>
            <td className="border px-4 py-2">Doliprane</td>
            <td className="border px-4 py-2">Comprime</td>
            <td className="border px-4 py-2">500mg</td>
            <td className="border px-4 py-2">10.00</td>
            <td className="border px-4 py-2">100</td>
            <td className="border px-4 py-2">12/12/2025</td>
            <td className="border px-4 py-2"></td>
            <td className="border px-4 py-2">
              <button className="text-blue-600 hover:underline">Edit</button>
            </td>
          </tr>
          {/* Add more rows as needed */}
        </tbody>
      </table>
    </div>
  );
}
