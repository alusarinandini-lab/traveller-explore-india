import { useParams, Link } from "react-router-dom";
import places from "../data/places";

function DestinationDetails() {
  const { id } = useParams();

  const place = places.find((p) => p.id === Number(id));

  if (!place) {
    return (
      <div className="flex justify-center items-center h-screen">
        <h1 className="text-4xl font-bold">Destination Not Found</h1>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto py-10 px-6">
      <img
        src={place.image}
        alt={place.name}
        className="w-full h-[500px] object-cover rounded-xl"
      />

      <h1 className="text-5xl font-bold mt-8">{place.name}</h1>

      <p className="text-xl text-gray-600 mt-3">
        📍 {place.location}
      </p>

      <p className="mt-6 text-lg">
        {place.description}
      </p>

      <div className="grid md:grid-cols-3 gap-6 mt-10">
        <div className="bg-blue-100 rounded-xl p-6">
          <h2 className="font-bold text-xl">⭐ Rating</h2>
          <p>{place.rating}</p>
        </div>

        <div className="bg-green-100 rounded-xl p-6">
          <h2 className="font-bold text-xl">💰 Budget</h2>
          <p>{place.budget}</p>
        </div>

        <div className="bg-orange-100 rounded-xl p-6">
          <h2 className="font-bold text-xl">🗓 Best Time</h2>
          <p>October – March</p>
        </div>
      </div>

      <Link to="/">
        <button className="mt-10 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg">
          ← Back to Home
        </button>
      </Link>
    </div>
  );
}

export default DestinationDetails;