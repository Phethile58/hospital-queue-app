import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./Layout";
import Home from "./Home";
import About from "./About";
import Services from "./Services";
import Contact from "./Contact";
import Dashboard from"./Dashboard";
import Navbar from "./components/Navbar";
import QueueList from "./components/QueueList";
import AddPatientForm from "./components/AddPatientForm";
import { useState, useEffect } from "react";
import NotFound from "./NotFound"; 
 
function App() {
  const today = new Date().toISOString().split("T")[0];

  const [patients, setPatients] = useState(() => {
    const saved = localStorage.getItem("patientsData");
    if (saved) {
      const { date, patients } = JSON.parse(saved);
      if (date === today) {
        return patients;
      }
    }
    return [];
  });

  useEffect(() => {
    localStorage.setItem(
      "patientsData",
      JSON.stringify({ date: today, patients })
    );
  }, [patients, today]);

  const handleAddPatient = (newPatient) => {
    const nextQueueNumber =
      patients.length > 0 ? patients[patients.length - 1].queueNumber + 1 : 1;

    const patientWithNumber = {
      ...newPatient,
      id: Date.now(),
      queueNumber: nextQueueNumber,
    };

    setPatients((prev) => [...prev, patientWithNumber]);
  };

  const handleRemovePatient = (id) => {
    setPatients((prev) => prev.filter((p) => p.id !== id));
  };

  return (
    <Router>
      <Routes>
        {/* Wrap all routes inside Layout */}
        <Route path="/" element={<Layout />}>
          <Route path="*" element={<NotFound />} />
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="services" element={<Services />} />
          <Route path="contact" element={<Contact />} />
          <Route path="/dashboard" element={<Dashboard patients={patients} />} /><Route path="/dashboard" element={<Dashboard patients={patients} />} />

          {/* Queue system page */}
          <Route
            path="queue"
            element={
              <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-6">
                {/* Header */}
      <header className="w-full max-w-2xl text-center mb-6">
        <h1 className="text-3xl font-bold text-blue-700">
          🏥 Hospital Queue System
        </h1>
        <p className="text-gray-600 mt-2">
          Manage patients efficiently and reduce waiting times
        </p>
      </header>

         <AddPatientForm onAddPatient={handleAddPatient} />

          <QueueList
              patients={patients}
              onRemovePatient={handleRemovePatient}
                />
              </div>
            }
          />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;

