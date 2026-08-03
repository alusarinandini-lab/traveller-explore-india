import { motion } from "framer-motion";

function Hero() {
  return (
    <section className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white py-24">
      <div className="max-w-6xl mx-auto text-center px-6">
        <motion.h1
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-6xl font-bold"
        >
          Discover Incredible India 🇮🇳
        </motion.h1>

        <p className="mt-6 text-xl">
          Explore destinations, plan trips, and create unforgettable memories.
        </p>

        <button className="mt-8 bg-white text-blue-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-200">
          Explore Now
        </button>
      </div>
    </section>
  );
}

export default Hero;