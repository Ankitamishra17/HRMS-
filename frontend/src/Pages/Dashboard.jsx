import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/api";

function Dashboard() {
  const [data, setData] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    API.get("/dashboard").then((res) => setData(res.data));
  }, []);

  if (!data)
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <p className="text-lg text-gray-600">Loading Dashboard...</p>
      </div>
    );

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      {/* Navbar */}
      <div className="flex justify-between items-center px-10 py-5 bg-white shadow-sm">
        <h1 className="text-2xl font-semibold">HRMS Dashboard</h1>

        <button
          onClick={() => navigate("/employees")}
          className="bg-indigo-500 text-white px-5 py-2 rounded-lg hover:bg-blue-600 transition shadow-md"
        >
          + Add Employee
        </button>
      </div>

      {/* Stats Cards */}
      <div className="max-w-6xl mx-auto mt-16 grid md:grid-cols-4 gap-6 px-6">
        <DashboardCard
          title="Total Employees"
          value={data.total_employees}
          bg="bg-blue-100"
          textColor="text-blue-700"
        />

        <DashboardCard
          title="Attendance Records"
          value={data.total_attendance_records}
          bg="bg-purple-100"
          textColor="text-purple-700"
        />

        <DashboardCard
          title="Present"
          value={data.total_present}
          bg="bg-green-100"
          textColor="text-green-700"
        />

        <DashboardCard
          title="Absent"
          value={data.total_absent}
          bg="bg-red-100"
          textColor="text-red-700"
        />
      </div>
    </div>
  );
}

function DashboardCard({ title, value, bg, textColor }) {
  return (
    <div className={`${bg} p-6 rounded-xl shadow-md`}>
      <h3 className="text-gray-600 text-sm uppercase tracking-wide">{title}</h3>
      <p className={`text-3xl font-bold mt-2 ${textColor}`}>{value}</p>
    </div>
  );
}

export default Dashboard;
