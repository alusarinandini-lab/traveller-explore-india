import { Link } from "react-router-dom";
import places from "../data/places";

function DestinationCard({ search }) {
  const filteredPlaces = places.filter(
    (place) =>
      place.name.toLowerCase().includes(search.toLowerCase()) ||
      place.location.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section className="py-16 bg-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-10">
          Popular Destinations
        </h2>

        {filteredPlaces.length === 0 ? (
          <p className="text-center text-xl text-gray-600">
            No destinations found.
          </p>
        ) : (
          <div className="grid md:grid-cols-3 gap-8">
            {filteredPlaces.map((place) => (
              <div
                key={place.id}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-300"
              >
                <img
                  src={place.image}
                  alt={place.name}
                  className="w-full h-64 object-cover"
                />

                <div className="p-5">
                  <h3 className="text-2xl font-bold">{place.name}</h3>

                  <p className="text-gray-600 mt-2">
                    📍 {place.location}
                  </p>

                  <p className="mt-2">
                    ⭐ <strong>{place.rating}</strong>
                  </p>

                  <p className="mt-2 text-blue-600 font-semibold">
                    Budget: {place.budget}
                  </p>

                  <Link to={`/destination/${place.id}`}>
                    <button className="mt-5 w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg transition">
                      Explore
                    </button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default DestinationCard;