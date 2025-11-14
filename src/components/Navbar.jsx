import { useState } from "react";

function Navbar({ fetchWeather }) {
  const [city, setCity] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();

    if (city.trim()) {
      fetchWeather(city);
      setCity("");
    }
  }

  return (
    <div className="mt-5 flex flex-col md:flex-row justify-between items-center md:items-center gap-4 md:gap-0 px-5">
      <h2 className="text-[1.5rem] font-bold tracking-[0.25em] uppercase text-[#1e4697] text-center md:text-left">
        WEATHER
      </h2>

      <form
        onSubmit={handleSubmit}
        className="flex gap-3 items-center w-full md:w-auto justify-center md:justify-end"
      >
        <input
          type="text"
          name="city"
          placeholder="Search city"
          className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-md text-gray-700 w-3/4 sm:w-64 md:w-64"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button
          type="submit"
          className="bg-[#1A2B4C] text-white font-medium px-4 py-2 rounded-lg hover:bg-[#142238] transition-all cursor-pointer"
        >
          Search
        </button>
      </form>
    </div>
  );
}

export default Navbar;
