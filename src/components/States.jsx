function States() {
  const states = [
    "Goa",
    "Kerala",
    "Rajasthan",
    "Himachal Pradesh",
    "Kashmir",
    "Uttarakhand",
    "Tamil Nadu",
    "Sikkim"
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-10">
          Explore by State
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {states.map((state, index) => (
            <div
              key={index}
              className="bg-blue-100 p-6 rounded-xl text-center font-semibold hover:bg-blue-600 hover:text-white transition duration-300 cursor-pointer"
            >
              {state}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default States;