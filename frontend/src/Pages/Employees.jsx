import { useState, useEffect } from "react";
import API from "../api/api";
import { useNavigate } from "react-router-dom";

function Employees() {
  const [employees, setEmployees] = useState([]);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    employee_id: "",
    full_name: "",
    email: "",
    department: "",
  });

  const navigate = useNavigate();

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    const res = await API.get("/employees");
    setEmployees(res.data);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (
      !form.employee_id ||
      !form.full_name ||
      !form.email ||
      !form.department
    ) {
      setError("All fields are required.");
      return;
    }

    try {
      await API.post("/employees", form);
      setForm({
        employee_id: "",
        full_name: "",
        email: "",
        department: "",
      });
      fetchEmployees();
    } catch (err) {
      setError(err.response?.data?.detail || "Error creating employee");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      <div className="max-w-6xl mx-auto p-8">
        <h1 className="text-3xl font-bold mb-8">Employee Management</h1>

        {/* Add Employee Card */}
        <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-200 mb-10">
          <h2 className="text-xl font-semibold mb-4 text-indigo-600">
            Add Employee
          </h2>

          {error && <p className="text-red-500 mb-3">{error}</p>}

          <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-5">
            <input
              name="employee_id"
              value={form.employee_id}
              onChange={handleChange}
              placeholder="Employee ID"
              className="border border-gray-300 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-300 p-3 rounded-lg outline-none transition"
            />

            <input
              name="full_name"
              value={form.full_name}
              onChange={handleChange}
              placeholder="Full Name"
              className="border border-gray-300 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-300 p-3 rounded-lg outline-none transition"
            />

            <input
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Email"
              className="border border-gray-300 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-300 p-3 rounded-lg outline-none transition"
            />

            <input
              name="department"
              value={form.department}
              onChange={handleChange}
              placeholder="Department"
              className="border border-gray-300 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-300 p-3 rounded-lg outline-none transition"
            />

            <div className="col-span-2 flex justify-center">
              <button className="bg-indigo-600 text-white px-8 py-3 rounded-xl hover:bg-indigo-700 transition shadow-md">
                Add Employee
              </button>
            </div>
          </form>
        </div>

        {/* Employee List */}
        <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-200">
          <h2 className="text-xl font-semibold mb-6 text-indigo-600">
            Employee List
          </h2>

          {employees.length === 0 ? (
            <p className="text-gray-500">No employees found.</p>
          ) : (
            employees.map((emp) => (
              <div
                key={emp.id}
                className="flex justify-between items-center border-b border-gray-200 py-4"
              >
                <div>
                  <p className="font-semibold">{emp.full_name}</p>
                  <p className="text-sm text-gray-500">{emp.department}</p>
                </div>

                <div className="space-x-3">
                  <button
                    onClick={() => navigate(`/attendance/${emp.id}`)}
                    className="bg-indigo-100 text-indigo-700 px-4 py-1 rounded-lg hover:bg-indigo-200 transition"
                  >
                    Attendance
                  </button>

                  <button
                    onClick={() =>
                      API.delete(`/employees/${emp.id}`).then(fetchEmployees)
                    }
                    className="bg-red-100 text-red-600 px-4 py-1 rounded-lg hover:bg-red-200 transition"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default Employees;
