function SearchBar({ search, setSearch }) {
  return (
    <div className="max-w-4xl mx-auto -mt-10 relative z-10 px-4">
      <div className="bg-white shadow-xl rounded-2xl p-6 flex flex-col md:flex-row gap-4">

        <input
          type="text"
          placeholder="Search destination..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 border p-3 rounded-lg"
        />

        <button className="bg-blue-600 text-white px-6 rounded-lg hover:bg-blue-700">
          Search
        </button>

      </div>
    </div>
  );
}

export default SearchBar;