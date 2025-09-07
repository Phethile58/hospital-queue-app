import React from "react";
import QueueList from "./components/QueueList";
import AddPatientForm from "./components/AddPatientForm";
import { useState } from "react";

export default function App() {
  const [patients, setPatients] = useState ([
    { id: 1, name: "John Doe", age: 32, reason: "Flu", time: "09:30" },
    { id: 2, name: "Mary Jane", age: 25, reason: "Checkup", time: "10:00" },
    { id: 3, name: "Sam Smith", age: 40, reason: "Headache", time: "10:30" },
  ]);

   const [nextQueueNumber, setNextQueueNumber] = useState(4);

   const handleAddPatient = (newPatient) => {
    const patientWithQueue = {
      ...newPatient,
      queueNumber: nextQueueNumber,
    };

    setPatients((prev) => [...prev, patientWithQueue]);
     setNextQueueNumber((prev) => prev + 1);
  };

  const handleRemovePatient = (id) => {
    setPatients((prev) => prev.filter((patient) => patient.id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
     <AddPatientForm onAddPatient={handleAddPatient} />
      <QueueList patients={patients} onRemovePatient={handleRemovePatient}  />
    </div>
  );
}

