import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { lazy, Suspense } from "react";

// Lazy imports
const Dashboard = lazy(() => import("./Pages/Dashboard"));
const Employees = lazy(() => import("./Pages/Employees"));
const Attendance = lazy(() => import("./Pages/Attendance"));

function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<Loading />}>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/employees" element={<Employees />} />
          <Route path="/attendance/:id" element={<Attendance />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

/*  Loading Component */
function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="animate-pulse text-indigo-600 text-lg font-semibold">
        Loading...
      </div>
    </div>
  );
}


function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 text-gray-800">
      <h1 className="text-3xl font-bold">404 - Page Not Found</h1>
    </div>
  );
}

export default App;
