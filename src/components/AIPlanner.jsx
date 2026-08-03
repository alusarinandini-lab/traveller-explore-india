import { useState } from "react";

function AIPlanner() {
  const [destination, setDestination] = useState("");
  const [days, setDays] = useState("");
  const [budget, setBudget] = useState("");

  const generatePlan = () => {
    if (!destination || !days || !budget) {
      alert("Please fill all fields.");
      return;
    }

    alert(
      `Generating a ${days}-day trip to ${destination} with a budget of ${budget}...`
    );
  };

  return (
    <section className="py-20 bg-blue-50">
      <div className="max-w-3xl mx-auto bg-white shadow-xl rounded-2xl p-8">

        <h2 className="text-4xl font-bold text-center mb-8">
          🤖 AI Trip Planner
        </h2>

        <input
          type="text"
          placeholder="Destination"
          value={destination}
          onChange={(e) => setDestination(e.target.value)}
          className="w-full border p-3 rounded-lg mb-4"
        />

        <input
          type="number"
          placeholder="Number of Days"
          value={days}
          onChange={(e) => setDays(e.target.value)}
          className="w-full border p-3 rounded-lg mb-4"
        />

        <select
          value={budget}
          onChange={(e) => setBudget(e.target.value)}
          className="w-full border p-3 rounded-lg mb-6"
        >
          <option value="">Select Budget</option>
          <option>₹5,000</option>
          <option>₹10,000</option>
          <option>₹20,000</option>
          <option>₹50,000+</option>
        </select>

        <button
          onClick={generatePlan}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg"
        >
          Generate AI Trip
        </button>

      </div>
    </section>
  );
}

export default AIPlanner;