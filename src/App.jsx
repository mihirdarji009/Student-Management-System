import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Dashboard from "../src/pages/Dashboard";
import Students from "../src/pages/Students";
import Attendance from "../src/pages/Attendance";
import Results from "../src/pages/Results";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <main style={{ padding: "22px" }}>
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/students" element={<Students />} />
          <Route path="/attendance" element={<Attendance />} />
          <Route path="/results" element={<Results />} />
          <Route path="*" element={<div>Page not found</div>} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}
