// import React, { useState } from "react";
import React, { useState, useEffect, useRef, useContext } from "react";
import { Link, useHistory } from "react-router-dom";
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
// import { useContext } from "react";
import { SearchContext } from "./SearchContext";

const Search = () => {
  const history = useHistory();

  const { searchCity, setSearchCity } = useContext(SearchContext);
  const [searchQuery, setSearchQuery] = useState("");
  const GOOGLE_MAPS_API_KEY = "AIzaSyAt8bj4UACvakZfiSy-0c1o_ivfplm7jEU";
  const [type, setType] = useState("");
  const [error, setError] = useState("");
  const inputRef = useRef(null);
  const handleCityChange = (e) => {
    const selectedCity = e.target.value;
    setSearchCity(selectedCity);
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

  useEffect(() => {
    const loadGoogleMapsScript = () => {
      if (window.google && window.google.maps) {
        initAutocomplete();
        return;
      }

      const script = document.createElement("script");
      script.src = `https://maps.googleapis.com/maps/api/js?key=${GOOGLE_MAPS_API_KEY}&libraries=places`;
      script.async = true;
      script.defer = true;

      script.onload = () => {
        initAutocomplete();
      };

      document.body.appendChild(script);
    };

    const initAutocomplete = () => {
      const autocomplete = new window.google.maps.places.Autocomplete(
        inputRef.current,
        {
          types: ["(cities)"],
          componentRestrictions: { country: "in" },
        },
      );

      autocomplete.addListener("place_changed", () => {
        const place = autocomplete.getPlace();

        if (place && place.name) {
          setSearchQuery(place.name);
          setSearchCity(place.name);
        }
      });
    };

    loadGoogleMapsScript();
  }, []);
  useEffect(() => {
    if (!window.google) return;

    const autocomplete = new window.google.maps.places.Autocomplete(
      inputRef.current,
      {
        types: ["(cities)"],
        componentRestrictions: { country: "in" },
      },
    );

    autocomplete.addListener("place_changed", () => {
      const place = autocomplete.getPlace();

      if (place && place.name) {
        setSearchQuery(place.name);
        setSearchCity(place.name);
      }
    });
  }, []);
  return (
    <div className="relative flex items-center justify-center m-3 bg-white min-h-[200px] py-9 sm:py-18">
      <div
        className="absolute top-0 bottom-0 left-0 right-0 w-full h-full bg-center bg-cover rounded-3xl sm:rounded-3xl"
        style={{
          backgroundImage: "url('/image/modern.jpg')",
        }}
      ></div>

      <div className="relative w-11/12 max-w-lg p-2 bg-transparent rounded-3xl sm:p-6 sm:max-w-5xl">
        {/* Heading Section */}
        <div className="mb-6 text-center sm:mb-11">
          <h1 className="text-2xl font-semibold tracking-widest text-white sm:text-2xl lg:text-3xl">
            Let's find your home
            <br />
            that's perfect for you
          </h1>
        </div>

        {/* Search Form */}
        {/*  Row 1 — Property Tabs */}
        <div className="flex flex-col bg-white rounded-2xl shadow-lg w-[120%] -ml-[10%]">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-16 text-gray-700 font-semibold tracking-wider border-b p-3">
            <Link
              to={{ pathname: "/property", state: { propertyType: "Buy" } }}
              className="text-lg font-medium tracking-wider text-gray-600 no-underline transition hover:my-text hover:no-underline"
            >
              BUY
            </Link>

            <Link
              to={{ pathname: "/property", state: { propertyType: "Rent" } }}
              className="text-lg font-medium tracking-wider text-gray-600 no-underline transition hover:my-text hover:no-underline"
            >
              RENT
            </Link>

            <Link
              to={{
                pathname: "/property",
                state: { propertyType: "PG/Co-living" },
              }}
              className="text-lg font-medium tracking-wider text-gray-600 no-underline transition hover:my-text hover:no-underline"
            >
              PG
            </Link>

            <Link
              to={{
                pathname: "/property",
                state: { propertyType: "Plot/Land" },
              }}
              className="text-lg font-medium tracking-wider text-gray-600 no-underline transition hover:my-text hover:no-underline"
            >
              Plots/Land
            </Link>

            <Link
              to={{
                pathname: "/property",
                state: { propertyType: "Commercial" },
              }}
              className="text-lg font-medium tracking-wider text-gray-600 no-underline transition hover:my-text hover:no-underline"
            >
              COMMERCIAL
            </Link>
          </div>
          <div className="flex flex-col sm:flex-row items-center bg-white rounded-2xl shadow-lg p-3 gap-2 sm:gap-3 ">
            {/* Search Field */}

            <div className="flex items-center w-full p-2 transition-all duration-300 rounded-lg sm:w-1/2 hover:border-rose-500">
              <button className="p-1 my-text rounded-full hover:bg-rose-100 focus:outline-none">
                <FiSearch size={24} />
              </button>
              <input
                ref={inputRef}
                type="text"
                id="search"
                placeholder="Search by City or Locality..."
                className="w-full px-3 ml-2 text-sm text-gray-600 bg-transparent outline-none sm:text-base"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            {/* City Dropdown */}
            <div className="flex items-center w-full p-2 transition-all duration-300 rounded-lg sm:w-1/4 hover:border-rose-500">
              <MdOutlineAddLocation className="my-text" size={22} />
              <select
                id="city"
                className="w-full ml-2 text-base text-gray-600 bg-transparent outline-none"
                value={searchCity}
                onChange={handleCityChange}
              >
                <option value="">Select a City</option>
                <option value="Mumbai">Mumbai</option>
                <option value="Delhi">Delhi</option>
                <option value="Bangalore">Bangalore</option>
                <option value="Pune">Pune</option>
                <option value="Hyderabad">Hyderabad</option>
                <option value="Chennai">Chennai</option>
                <option value="Kolkata">Kolkata</option>
                <option value="Ahmedabad">Ahmedabad</option>
                <option value="Jaipur">Jaipur</option>
                <option value="Lucknow">Lucknow</option>
                <option value="Chandigarh">Chandigarh</option>
                <option value="Surat">Surat</option>
                <option value="Noida">Noida</option>
                <option value="Gurgaon">Gurgaon</option>
                <option value="Indore">Indore</option>
                <option value="Nagpur">Nagpur</option>
                <option value="Bhopal">Bhopal</option>
                <option value="Visakhapatnam">Visakhapatnam</option>
                <option value="Vadodara">Vadodara</option>
                <option value="Patna">Patna</option>
                <option value="Ranchi">Ranchi</option>
                <option value="Raipur">Raipur</option>
                <option value="Coimbatore">Coimbatore</option>
                <option value="Thiruvananthapuram">Thiruvananthapuram</option>
                <option value="Kochi">Kochi</option>
                <option value="Kanpur">Kanpur</option>
                <option value="Ludhiana">Ludhiana</option>
                <option value="Amritsar">Amritsar</option>
                <option value="Nashik">Nashik</option>
                <option value="Faridabad">Faridabad</option>
                <option value="Meerut">Meerut</option>
                <option value="Vijayawada">Vijayawada</option>
                <option value="Rajkot">Rajkot</option>
                <option value="Jodhpur">Jodhpur</option>
                <option value="Madurai">Madurai</option>
                <option value="Jabalpur">Jabalpur</option>
              </select>
            </div>

            {/* Type Dropdown */}
            <div className="flex items-center w-full p-2 transition-all duration-300 rounded-lg sm:w-1/4 hover:border-rose-500">
              <RiHomeLine className="my-text" size={22} />
              <select
                id="type"
                className="w-full ml-2 text-base text-gray-600 bg-transparent outline-none"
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
              className="flex items-center justify-center w-full gap-2 px-4 py-2 text-white transition-all duration-300 my-bg border border-rose-600 rounded-lg sm:w-auto hover:my-bg hover:border-rose-700"
              onClick={handleSearch}
            >
              <FiSearch size={20} />
              <span className="hidden sm:inline">Search</span>
            </button>
          </div>
        </div>
        {/* Error Message */}
        {error && (
          <div className="mt-3 text-center">
            <span className="px-4 mt-4 text-sm text-center text-white bg-gray-800 rounded">
              {error}
            </span>
          </div>
        )}

        {/* Suggestions Section */}
        <div className="mt-6 text-center sm:mt-10">
          <div className="flex flex-wrap justify-center gap-2 sm:justify-start">
            <h3
              className="w-full mt-2 sm:w-auto"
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
                <Link
                  key={location}
                  to={`/citywiseproperties/${location}`}
                  className="px-3 py-2 text-sm text-white no-underline rounded-full cursor-pointer bg-gray-900/20 backdrop-blur-sm bg-transparnt/70 bg-opacity-70 hover:bg-gray-600 hover:no-underline"
                >
                  {location}
                </Link>
              ),
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Search;
