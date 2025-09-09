import React, { useState } from "react";

export default function AddPatientForm({ onAddPatient }) {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [reason, setReason] = useState("");
  const [errors, setErrors] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();

    // simple validation
    const newErrors = {};
    if (!name.trim()) newErrors.name = "Name is required";
    if (!age) newErrors.age = "Age is required";
    if (!reason.trim()) newErrors.reason = "Reason for visit is required";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const newPatient = {
      id: Date.now(),
      name,
      age,
      reason,
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    onAddPatient(newPatient);

    // reset form
    setName("");
    setAge("");
    setReason("");
    setErrors({});
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white shadow-md rounded-2xl p-6 w-full max-w-md mb-6"
    >
      <h2 className="text-2xl font-bold mb-6 text-gray-800 text-center">
        Add Patient
      </h2>

      <div className="space-y-4">
        <div>
          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={`w-full border rounded-lg px-4 py-2 focus:ring-2 focus:outline-none ${
              errors.name ? "border-red-500 focus:ring-red-500" : "focus:ring-blue-500"
            }`}
          />
          {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
        </div>

        <div>
          <input
            type="number"
            placeholder="Age"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            className={`w-full border rounded-lg px-4 py-2 focus:ring-2 focus:outline-none ${
              errors.age ? "border-red-500 focus:ring-red-500" : "focus:ring-blue-500"
            }`}
          />
          {errors.age && <p className="text-red-500 text-sm mt-1">{errors.age}</p>}
        </div>

        <div>
          <input
            type="text"
            placeholder="Reason for Visit"
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            className={`w-full border rounded-lg px-4 py-2 focus:ring-2 focus:outline-none ${
              errors.reason ? "border-red-500 focus:ring-red-500" : "focus:ring-blue-500"
            }`}
          />
          {errors.reason && <p className="text-red-500 text-sm mt-1">{errors.reason}</p>}
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white font-semibold py-2 rounded-lg hover:bg-blue-700 transition-colors"
        >
          ➕ Add Patient
        </button>
      </div>
    </form>
  );
}
