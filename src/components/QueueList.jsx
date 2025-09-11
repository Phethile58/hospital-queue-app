import React, { useState } from "react";

export default function QueueList({ patients, onRemovePatient }) {
  const timePerPatient = 15;
  const [selectedPatient, setSelectedPatient] = useState(null);

  if (patients.length === 0) {
    return (
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-xl mt-6 text-center">
        <h2 className="text-2xl font-bold mb-4 text-gray-800">
          🏥 Patient Queue
        </h2>
        <p className="text-gray-500">No patients in queue.</p>
      </div>
    );
  }

  const currentPatient = patients[0];
  const remainingPatients = patients.slice(1);

  return (
    <div className="w-full max-w-2xl mt-6 space-y-8">
      {/* Now Serving */}
      <div className="bg-green-50 border-l-8 border-green-600 p-6 rounded-2xl shadow-md">
        <h2 className="text-xl font-bold text-green-700 mb-2">
          ✅ Now Serving: Ticket #{currentPatient.queueNumber}
        </h2>
        <p
          className="text-lg font-semibold text-gray-800 cursor-pointer hover:underline"
          onClick={() => setSelectedPatient(currentPatient)}
        >
          {currentPatient.name}
        </p>
        <p className="text-sm text-gray-600 mt-1">
          Age: {currentPatient.age} | Reason: {currentPatient.reason}
        </p>
        <button
          onClick={() => onRemovePatient(currentPatient.id)}
          className="mt-4 bg-green-600 text-white px-5 py-2 rounded-lg hover:bg-green-700 transition"
        >
          Mark as Done
        </button>
      </div>

      {/* Waiting Queue */}
      <div className="bg-white p-6 rounded-2xl shadow-md">
        <h2 className="text-2xl font-bold mb-4 text-gray-800">🕒 Waiting Queue</h2>
        {remainingPatients.length === 0 ? (
          <p className="text-gray-500">No more patients waiting.</p>
        ) : (
          <ul className="space-y-4">
            {remainingPatients.map((patient, index) => (
              <li
                key={patient.id}
                className="flex justify-between items-center bg-gray-50 rounded-lg p-4 hover:shadow transition"
              >
                <div>
                  <p
                    className="font-semibold text-gray-700 cursor-pointer hover:underline"
                    onClick={() => setSelectedPatient(patient)}
                  >
                    Ticket #{patient.queueNumber} – {patient.name}
                  </p>
                  <p className="text-sm text-gray-500 mt-1">
                    Age: {patient.age} | Reason: {patient.reason} | Est. Wait:{" "}
                    {(index + 1) * timePerPatient} mins
                  </p>
                </div>
                <button
                  onClick={() => onRemovePatient(patient.id)}
                  className="bg-red-500 text-white px-4 py-1.5 rounded-lg hover:bg-red-600 transition"
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Patient Details Modal */}
      {selectedPatient && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
          <div className="bg-white p-8 rounded-2xl shadow-lg w-96 relative">
            <button
              onClick={() => setSelectedPatient(null)}
              className="absolute top-3 right-3 text-gray-400 hover:text-gray-600 text-lg"
            >
              ✖
            </button>
            <h2 className="text-2xl font-bold mb-4 text-blue-700">
              Patient Details
            </h2>
            <div className="space-y-2 text-gray-700">
              <p>
                <strong>Name:</strong> {selectedPatient.name}
              </p>
              <p>
                <strong>Age:</strong> {selectedPatient.age}
              </p>
              <p>
                <strong>Reason:</strong> {selectedPatient.reason}
              </p>
              <p>
                <strong>Ticket:</strong> #{selectedPatient.queueNumber}
              </p>
              <p>
                <strong>Added At:</strong> {selectedPatient.time}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
