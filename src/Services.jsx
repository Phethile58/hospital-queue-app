export default function Services() {
const services = [
    {
      title: "Patient Queue Management",
      description:
        "Easily manage patient queues with real-time updates and fair service allocation.",
    },
    {
      title: "Digital Record Keeping",
      description:
        "Securely store and access patient information for smoother operations.",
    },
    {
      title: "Notifications & Alerts",
      description:
        "Send instant updates to patients and staff to minimize waiting times.",
    },
    {
      title: "Analytics & Reports",
      description:
        "Gain insights into hospital efficiency with detailed usage reports.",
    },
  ];

  return (
    <section className="py-16 px-6 bg-white text-center">
      <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-10">
        Our Services
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
        {services.map((service, index) => (
          <div
            key={index}
            className="p-6 bg-gray-50 rounded-2xl shadow-md hover:shadow-lg transition"
          >
            <h3 className="text-xl font-semibold text-gray-700 mb-3">
              {service.title}
            </h3>
            <p className="text-gray-600">{service.description}</p>
          </div>
        ))}
      </div>
    </section>  
  );
}
