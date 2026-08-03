function Testimonials() {
  return (
    <section className="py-16 bg-gray-100">
      <h2 className="text-4xl font-bold text-center mb-10">
        What Travelers Say
      </h2>

      <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-6 px-6">
        <div className="bg-white p-6 rounded-xl shadow">
          ⭐⭐⭐⭐⭐
          <p className="mt-4">
            Amazing experience! The AI trip planner saved me hours.
          </p>
          <h3 className="mt-4 font-bold">Rahul</h3>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          ⭐⭐⭐⭐⭐
          <p className="mt-4">
            Beautiful interface and very useful recommendations.
          </p>
          <h3 className="mt-4 font-bold">Sneha</h3>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          ⭐⭐⭐⭐⭐
          <p className="mt-4">
            Planning my Kerala trip became incredibly easy.
          </p>
          <h3 className="mt-4 font-bold">Arjun</h3>
        </div>
      </div>
    </section>
  );
}

export default Testimonials;