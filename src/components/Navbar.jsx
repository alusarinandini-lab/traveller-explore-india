import { FaPlaneDeparture } from "react-icons/fa";

function Navbar() {
  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-4">
        <h1 className="text-2xl font-bold text-blue-700 flex items-center gap-2">
          <FaPlaneDeparture />
          Traveller Explore India
        </h1>

        <ul className="hidden md:flex gap-8 text-gray-700 font-medium">
          <li className="hover:text-blue-600 cursor-pointer">Home</li>
          <li className="hover:text-blue-600 cursor-pointer">Destinations</li>
          <li className="hover:text-blue-600 cursor-pointer">Trip Planner</li>
          <li className="hover:text-blue-600 cursor-pointer">About</li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;