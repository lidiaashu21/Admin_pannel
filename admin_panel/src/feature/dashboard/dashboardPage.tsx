export default function DashboardPage() {
  return (
    <div className="w-full">
      {/* Dashboard Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-blue-700">Admin Dashboard</h1>
        <p className="text-gray-500 mt-1">
          Charts and statistics will be displayed here
        </p>
      </div>

      {/* Stats Placeholder Cards */}
      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
          <h2 className="text-lg font-semibold text-gray-700">Total Users</h2>
          <p className="text-2xl font-bold text-blue-600 mt-3">0</p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
          <h2 className="text-lg font-semibold text-gray-700">Today Orders</h2>
          <p className="text-2xl font-bold text-green-600 mt-3">0</p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
          <h2 className="text-lg font-semibold text-gray-700">Revenue</h2>
          <p className="text-2xl font-bold text-purple-600 mt-3">$0</p>
        </div>
      </div>

      {/* Chart Area Placeholder */}
      <div className="mt-10 bg-white rounded-2xl shadow p-8 text-center text-gray-400">
        Charts and analytics visualization will be added here
      </div>
    </div>
  );
}
