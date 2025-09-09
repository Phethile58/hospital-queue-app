import { Link } from "react-router-dom";

export default function Home() {
  return (
    <section className="flex flex-col items-center justify-center text-center py-20 bg-gradient-to-r from-blue-500 to-blue-700 text-white">
      <h1 className="text-4xl md:text-6xl font-bold mb-6">
        Hospital Queue Management
      </h1>
      <p className="text-lg md:text-xl max-w-2xl mb-8">
        Easily manage patients, reduce waiting times, and improve hospital
        efficiency with our smart queue system.
      </p>
      <Link
        to="/queue"
        className="px-6 py-3 bg-white text-blue-700 font-semibold rounded-lg shadow hover:bg-gray-100 transition"
      >
        Go to Queue
      </Link>
    </section>
  );
}
