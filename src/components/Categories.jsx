import {
  FaUmbrellaBeach,
  FaMountain,
  FaPlaceOfWorship,
  FaHiking,
} from "react-icons/fa";

function Categories() {
  const categories = [
    {
      icon: <FaUmbrellaBeach size={40} />,
      title: "Beaches",
      desc: "Goa, Andaman, Pondicherry",
    },
    {
      icon: <FaMountain size={40} />,
      title: "Mountains",
      desc: "Ladakh, Himachal, Kashmir",
    },
    {
      icon: <FaPlaceOfWorship size={40} />,
      title: "Temples",
      desc: "Tirupati, Varanasi, Madurai",
    },
    {
      icon: <FaHiking size={40} />,
      title: "Adventure",
      desc: "Trekking, River Rafting, Camping",
    },
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-12">
          Travel Categories
        </h2>

        <div className="grid md:grid-cols-4 gap-8">
          {categories.map((item, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-2xl shadow-lg text-center hover:shadow-2xl hover:-translate-y-2 transition duration-300"
            >
              <div className="text-blue-600 flex justify-center mb-4">
                {item.icon}
              </div>

              <h3 className="text-2xl font-bold">{item.title}</h3>

              <p className="text-gray-600 mt-3">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Categories;