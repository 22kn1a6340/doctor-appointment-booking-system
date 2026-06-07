export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100">
      <nav className="bg-blue-600 text-white p-4">
        <h1 className="text-2xl font-bold ">
          Doctor Appointment Booking System
        </h1>
      </nav>

      <section className="text-center mt-20">
        <h2 className="text-4xl font-bold mb-4 text-black">
          Book Your Doctor Appointment Online
        </h2>

        <p className="text-lg text-gray-600 mb-8">
          Find experienced doctors and book appointments easily.
        </p>

        <button className="bg-blue-600 text-white px-6 py-3 rounded-lg">
          Book Appointment
        </button>
      </section>
      <section className="p-10">
  <h2 className="text-3xl font-bold text-center mb-8 text-black">
    Our Doctors
  </h2>

  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
    <div className="bg-white p-6 rounded-lg shadow">
      <h3 className="text-xl font-bold text-black">Dr. Rajesh Kumar</h3>
      <p className="text-gray-700">Cardiologist</p>
      <button className="mt-4 bg-blue-600 text-white px-4 py-2 rounded">
        Book Now
      </button>
    </div>

    <div className="bg-white p-6 rounded-lg shadow">
      <h3 className="text-xl font-bold text-black">Dr. Priya Sharma</h3>
      <p className="text-gray-700">Dermatologist</p>
      <button className="mt-4 bg-blue-600 text-white px-4 py-2 rounded">
        Book Now
      </button>
    </div>

    <div className="bg-white p-6 rounded-lg shadow">
      <h3 className="text-xl font-bold text-black">Dr. Anil Reddy</h3>
      <p className="text-gray-700">Neurologist</p>
      <button className="mt-4 bg-blue-600 text-white px-4 py-2 rounded">
        Book Now
      </button>
    </div>
  </div>
</section>
<section className="p-10 bg-white">
  <h2 className="text-3xl font-bold text-center mb-8 text-black">
    Book an Appointment
  </h2>

  <form className="max-w-md mx-auto space-y-4">
    <input
      type="text"
      placeholder="Your Name"
      className="w-full border p-3 rounded text-black"
    />

    <input
      type="email"
      placeholder="Your Email"
      className="w-full border p-3 rounded text-black"
    />

    <select className="w-full border p-3 rounded text-black">
      <option>Select Doctor</option>
      <option>Dr. Rajesh Kumar</option>
      <option>Dr. Priya Sharma</option>
      <option>Dr. Anil Reddy</option>
    </select>

    <input
      type="date"
      className="w-full border p-3 rounded text-black"
    />

    <button
      type="submit"
      className="w-full bg-blue-600 text-white p-3 rounded text-black"
    >
      Book Appointment
    </button>
  </form>
</section>
    </main>
  );
}