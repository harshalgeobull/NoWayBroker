import React, { useState } from "react";
import { useHistory } from "react-router-dom";
import {
  FaSearch,
  FaCity,
  FaPlus,
  FaPlusCircle,
  FaMapMarkerAlt,
  FaHome,
} from "react-icons/fa";
import { FiSearch } from "react-icons/fi";
import { RiHomeLine } from "react-icons/ri";
import { MdOutlineAddLocation } from "react-icons/md";
import { useContext } from "react";
import { SearchContext } from "./SearchContext";

const Search = () => {
  const history = useHistory();

  const { searchCity , setSearchCity } = useContext(SearchContext);
  const [searchQuery, setSearchQuery] = useState("");
  const [type, setType] = useState("");
  const [error, setError] = useState("");

  const handleCityChange = (e) => {
    const selectedCity = e.target.value;
    setSearchCity(selectedCity); // Update global state
  };

  const handleSearch = () => {
    if (!searchQuery && !searchCity && !type) {
      setError("Please enter what you're looking for.");
      return;
    }

    setError("");
    history.push({
      pathname: "/searchdashboard",
      state: {
        searchCity,
        searchQuery,
        type,
      },
    });
  };

  return (
    <div className="relative min-h-96 flex items-center justify-center bg-white py-9 sm:py-18 m-3">
      <div
        className="absolute top-0 bottom-0 left-0 right-0 w-full h-full bg-cover bg-center rounded-3xl sm:rounded-3xl"
        style={{
          backgroundImage: "url('/image/home-banner.png')", // Replace with actual image URL
        }}
      ></div>

      <div className="bg-transparent rounded-3xl p-4 sm:p-6 w-11/12 max-w-lg sm:max-w-5xl relative">
        {/* Heading Section */}
        <div className="text-center mb-6 sm:mb-11">
          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-semibold text-white tracking-widest">
            Let's find your home
            <br />
            that's perfect for you
          </h1>
        </div>

        {/* Search Form */}
        {/* Search Form */}
        <div className="flex flex-col sm:flex-row items-center bg-white rounded-2xl shadow-lg p-3 gap-2 sm:gap-3 w-[120%] -ml-[10%]">
          {/* Search Field */}
          <div className="w-full sm:w-1/2 flex items-center  rounded-lg p-2 hover:border-purple-500 transition-all duration-300">
            <button className="p-1 text-purple-500 hover:bg-purple-100 rounded-full focus:outline-none">
              <FiSearch size={24} /> {/* Thin search icon */}
            </button>
            <input
              type="text"
              id="search"
              placeholder="Search..."
              className="w-full bg-transparent outline-none text-gray-600 text-sm sm:text-base px-3 ml-2"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {/* City Dropdown */}
          <div className="w-full sm:w-1/4 flex items-center  rounded-lg p-2 hover:border-purple-500 transition-all duration-300">
            <MdOutlineAddLocation className="text-purple-500" size={22} />
            <select
              id="city"
              className="w-full bg-transparent outline-none text-gray-600 text-base ml-2"
              value={searchCity}
              onChange={handleCityChange}
            >
              <option value="" disabled>
                City
              </option>
              <option value="Mumbai">Mumbai</option>
              <option value="Delhi">Delhi</option>
              <option value="Bangalore">Bangalore</option>
              <option value="Pune">Pune</option>
              <option value="Hyderabad">Hyderabad</option>
            </select>
          </div>

          {/* Type Dropdown */}
          <div className="w-full sm:w-1/4 flex items-center  rounded-lg p-2 hover:border-purple-500 transition-all duration-300">
            <RiHomeLine className="text-purple-500" size={22} />
            <select
              id="type"
              className="w-full bg-transparent outline-none text-gray-600 text-base ml-2"
              value={type}
              onChange={(e) => setType(e.target.value)}
            >
              <option value="" disabled>
                Property Type
              </option>
              <option value="Residential">Residential</option>
              <option value="Commercial">Commercial</option>
            </select>
          </div>

          {/* Search Button */}
          <button
            className="w-full sm:w-auto flex items-center justify-center bg-purple-600 border border-purple-600 px-4 py-2
      rounded-lg text-white hover:bg-purple-700 hover:border-purple-700 transition-all duration-300 gap-2"
            onClick={handleSearch}
          >
            <FiSearch size={20} />
            <span className="hidden sm:inline">Search</span>
          </button>
        </div>

        {/* Error Message */}
        {error && (
          <div className="text-center mt-3">
            <span className="mt-4 bg-gray-800 text-center text-white text-sm rounded px-4">
              {error}
            </span>
          </div>
        )}

        {/* Suggestions Section */}
        <div className="mt-6 sm:mt-10 text-center">
          <div className="flex flex-wrap gap-2 justify-center sm:justify-start">
            <h3
              className="mt-2 w-full sm:w-auto"
              style={{
                fontSize: "1rem",
                color: "rgb(229, 231, 235)",
                marginBottom: "0.5rem",
              }}
            >
              Suggestion:
            </h3>
            {["Mumbai", "Pune", "Hyderabad", "Bangalore", "Chennai"].map(
              (location) => (
                <span
                  key={location}
                  onClick={() =>
                    history.push(`/citywiseproperties?city_name=${location}`)
                  }
                  className="bg-gray-900/20 backdrop-blur-sm bg-transparnt/70 bg-opacity-70 text-white px-3 py-2 rounded-full text-sm hover:bg-gray-600 cursor-pointer"
                >
                  {location}
                </span>
              )
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Search;
