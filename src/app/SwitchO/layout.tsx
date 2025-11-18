export default function SwitchOLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col bg-gray-100">
      {/* Header */}
      <header className="bg-white shadow-sm p-4 mb-4 flex justify-between items-center">
        <div className="flex-1">
          <h1 className="text-2xl">Orders</h1>
        </div>
        <div className="flex items-center space-x-4">
          <button className="rounded-full bg-green-600 text-white px-4 py-2">
            Create New Operator
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col justify-start items-center p-10">
        {children}
      </main>
    </div>
  );
}
