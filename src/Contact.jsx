export default function Contact() {
  return (
   <section className="py-16 px-6 bg-gray-50 min-h-screen flex items-center justify-center">
      <div className="max-w-4xl w-full bg-white p-10 rounded-2xl shadow-lg">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6 text-center">
          Contact Us
        </h2>
        <p className="text-gray-600 mb-10 text-center">
          Have questions or need assistance? Fill out the form below and our
          team will get back to you shortly.
        </p>

        <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <input
            type="text"
            placeholder="Your Name"
            className="col-span-1 p-4 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="col-span-1 p-4 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <textarea
            placeholder="Your Message"
            rows="5"
            className="col-span-1 md:col-span-2 p-4 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
          ></textarea>

          <button
            type="submit"
            className="col-span-1 md:col-span-2 py-4 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition"
          >
            Send Message
          </button>
        </form>
      </div>
    </section> 
  );
}
