import { Routes, Route } from "react-router-dom";
import { useState } from "react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import SearchBar from "./components/SearchBar";
import DestinationCard from "./components/DestinationCard";
import Categories from "./components/Categories";
import AIPlanner from "./components/AIPlanner";
import States from "./components/States";
import Testimonials from "./components/Testimonials";
import Footer from "./components/Footer";

import DestinationDetails from "./pages/DestinationDetails";

function Home() {
  const [search, setSearch] = useState("");

  return (
    <>
      <Navbar />
      <Hero />
      <SearchBar search={search} setSearch={setSearch} />
      <DestinationCard search={search} />
      <Categories />
      <AIPlanner />
      <States />
      <Testimonials />
      <Footer />
    </>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/destination/:id" element={<DestinationDetails />} />
    </Routes>
  );
}

export default App;