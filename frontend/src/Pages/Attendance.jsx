import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import API from "../api/api";

function Attendance() {
  const { id } = useParams();
  const [records, setRecords] = useState([]);
  const [date, setDate] = useState("");
  const [status, setStatus] = useState("Present");
  const [filterDate, setFilterDate] = useState("");

  useEffect(() => {
    fetchAttendance();
  }, [filterDate]);

  const fetchAttendance = async () => {
    let url = `/attendance/${id}`;
    if (filterDate) url += `?filter_date=${filterDate}`;

    const res = await API.get(url);
    setRecords(res.data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await API.post("/attendance", {
      employee_id: Number(id),
      date,
      status,
    });
    setDate("");
    fetchAttendance();
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      <div className="max-w-5xl mx-auto p-8">
        <h1 className="text-3xl font-bold mb-8">Attendance Management</h1>

        {/* Mark Attendance */}
        <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-200 mb-10">
          <h2 className="text-xl font-semibold mb-4 text-indigo-600">
            Mark Attendance
          </h2>

          <form onSubmit={handleSubmit} className="flex gap-5 items-center">
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="border border-gray-300 p-3 rounded-lg focus:border-indigo-500 focus:ring-1 focus:ring-indigo-300 outline-none transition"
            />

            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="border border-gray-300 p-3 rounded-lg focus:border-indigo-500 focus:ring-1 focus:ring-indigo-300 outline-none transition"
            >
              <option>Present</option>
              <option>Absent</option>
            </select>

            <button className="bg-indigo-600 text-white px-6 py-3 rounded-xl hover:bg-indigo-700 transition shadow-md">
              Mark
            </button>
          </form>
        </div>

        {/* Filter */}
        <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-200 mb-10">
          <h2 className="text-lg font-semibold mb-4 text-indigo-600">
            Filter by Date
          </h2>

          <div className="flex gap-5 items-center">
            <input
              type="date"
              value={filterDate}
              onChange={(e) => setFilterDate(e.target.value)}
              className="border border-gray-300 p-3 rounded-lg"
            />

            <button
              onClick={() => setFilterDate("")}
              className="bg-gray-200 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-300 transition"
            >
              Clear
            </button>
          </div>
        </div>

        {/* Records */}
        <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-200">
          <h2 className="text-xl font-semibold mb-6 text-indigo-600">
            Attendance Records
          </h2>

          {records.length === 0 ? (
            <p className="text-gray-500">No attendance records found.</p>
          ) : (
            records.map((rec) => (
              <div
                key={rec.id}
                className="flex justify-between border-b border-gray-200 py-4"
              >
                <span>{rec.date}</span>
                <span
                  className={
                    rec.status === "Present"
                      ? "text-green-600 font-semibold"
                      : "text-red-600 font-semibold"
                  }
                >
                  {rec.status}
                </span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default Attendance;
