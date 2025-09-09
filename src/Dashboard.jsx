export default function Dashboard({ patients }) {
  const totalPatients = patients.length;
  const servedPatients = patients.filter((p) => p.served).length;
  const waitingPatients = totalPatients - servedPatients;

  return (
    <div className="max-w-3xl mx-auto py-16 px-6">
      <h1 className="text-3xl font-bold text-blue-700 mb-6">📊 Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white shadow-lg rounded-xl p-6 text-center">
          <h2 className="text-xl font-bold text-gray-800">Total Patients</h2>
          <p className="text-2xl text-blue-600 font-bold mt-2">{totalPatients}</p>
        </div>
        <div className="bg-white shadow-lg rounded-xl p-6 text-center">
          <h2 className="text-xl font-bold text-gray-800">Waiting</h2>
          <p className="text-2xl text-yellow-500 font-bold mt-2">{waitingPatients}</p>
        </div>
        <div className="bg-white shadow-lg rounded-xl p-6 text-center">
          <h2 className="text-xl font-bold text-gray-800">Served</h2>
          <p className="text-2xl text-green-600 font-bold mt-2">{servedPatients}</p>
        </div>
      </div>
    </div>
  );
}
