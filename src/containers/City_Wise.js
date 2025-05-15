import React, { useEffect, useState } from "react";
import axios from "axios";
import { useLocation, useHistory } from "react-router-dom";
import qs from "qs"; // For handling form data encoding
import { faBookmark as regularBookmark } from "@fortawesome/free-regular-svg-icons";
import { faBookmark as solidBookmark } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "../styles/RecommendedProperties.css";
import { FaRupeeSign } from "react-icons/fa"; // Icon for price
import { GoLocation } from "react-icons/go"; // Icon for address
import { BsHouseDoorFill } from "react-icons/bs"; // Icon for property type
import { faShareNodes, faUserCircle } from "@fortawesome/free-solid-svg-icons";
import { AiOutlineUser } from "react-icons/ai";
import { MdOutlineBedroomParent } from "react-icons/md";
import { FaMapMarkerAlt } from "react-icons/fa";
import { BiArea } from "react-icons/bi";
import { faChair } from "@fortawesome/free-solid-svg-icons";
import { FaCube } from "react-icons/fa";
import { PiShareNetworkLight } from "react-icons/pi";
import { PiCubeFocus } from "react-icons/pi";
import { BsArrowsFullscreen } from "react-icons/bs"; // Icon for property type

const REACT_APP_API_URL = process.env.REACT_APP_API_URL;

const City_Wise = () => {
  const [bhkProperties, setBhkProperties] = useState([]); // Ensure default state is an array
  const history = useHistory();
  const [savedProperties, setSavedProperties] = useState([]); // Stored property
  const [isLoggedIn, setIsLoggedIn] = useState(false); // Track login state

  // Extract query parameters
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const cityName = queryParams.get("city_name");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [cityName]);

  useEffect(() => {
    const fetchBhkProperties = async () => {
      const token = sessionStorage.getItem("AccessToken");
      const user_id = token;

      try {
        // Check if properties were passed via state
        const properties = location.state?.properties;

        if (properties) {
          setBhkProperties(properties);
        } else {
          // If no properties in state, fetch based on city name
          const response = await axios({
            method: "POST",
            url: `${process.env.REACT_APP_API_URL}/cust_api/search_location?city_name=${cityName}`,
            headers: {
              "Content-Type": "application/x-www-form-urlencoded",
            },
            data: qs.stringify({
              user_id: user_id,
              city_name: cityName,
            }),
          });

          setBhkProperties(response.data.data || []); // Ensure to extract the data properly
        }
      } catch (err) {
        console.error("Error fetching BHK properties:", err);
      }
    };

    if (cityName) {
      fetchBhkProperties();
    }
  }, [cityName, history, location.state]);

  const handleCardClick = (_id) => {
    // Navigate to property details page
    history.push(`/propertydetails/${_id}`);
  };

  // Check if user is logged in and fetch saved properties
  useEffect(() => {
    const userId = sessionStorage.getItem("AccessToken");
    if (userId) {
      setIsLoggedIn(true);
      fetchSavedProperties(userId); // Fetch saved properties after login
    } else {
      setIsLoggedIn(false);
    }
  }, []);

  const fetchSavedProperties = async () => {
    const userId = sessionStorage.getItem("AccessToken"); // Get the user_id for fetching saved properties
    try {
      const response = await axios.post(
        `${REACT_APP_API_URL}/cust_api/get_favorite_properties`,
        {
          user_id: userId,
        }
      );

      if (response.data.status === 1 && Array.isArray(response.data.data)) {
        const savedIds = response.data.data.map((prop) => prop._id); // Assuming _id is the property identifier
        setSavedProperties(savedIds);
      } else {
        setSavedProperties([]);
        console.error("No saved properties found.");
      }
    } catch (error) {
      console.error("Error fetching saved properties:", error);
    }
  };

  // Toggle save/unsave property
  const toggleSaveProperty = async (propertyId) => {
    if (savedProperties.includes(propertyId)) {
      await removeFromFavorites(propertyId); // Remove from saved
      setSavedProperties(savedProperties.filter((id) => id !== propertyId)); // Update state
    } else {
      await addToFavorites(propertyId); // Add to saved
      setSavedProperties([...savedProperties, propertyId]); // Update state
    }
  };

  // Add property to favorites
  const addToFavorites = async (propertyId) => {
    const userId = sessionStorage.getItem("AccessToken");
    if (!userId) {
      alert("Please log in to save properties to your favorites.");
      return;
    }

    const data = { user_id: userId, property_id: propertyId };

    try {
      await axios.post(`${REACT_APP_API_URL}/cust_api/add_to_favorite`, data);
      alert("Property has been saved to your favorites!"); // Alert after successful addition
    } catch (error) {
      console.error("Error adding property to favorites:", error);
      alert("Failed to save the property. Please try again.");
    }
  };

  // Remove property from favorites
  const removeFromFavorites = async (propertyId) => {
    const userId = sessionStorage.getItem("AccessToken");
    if (!userId) {
      alert("Please log in to remove properties from your favorites.");
      return;
    }

    const data = { user_id: userId, property_id: propertyId };

    try {
      await axios.post(
        `${REACT_APP_API_URL}/cust_api/remove_from_favorite`,
        data
      );
      alert("Property has been removed from your favorites."); // Alert after successful removal
    } catch (error) {
      console.error("Error removing property from favorites:", error);
      alert("Failed to remove the property. Please try again.");
    }
  };

  // Handle bookmark click
  const handleBookmarkClick = (propertyId) => {
    if (isLoggedIn) {
      toggleSaveProperty(propertyId);
    } else {
      alert("Please log in to save properties to your favorites.");
    }
  };

  const formatPrice = (price) => {
    if (!price) return "";

    if (price >= 10000000) {
      return (price / 10000000).toFixed(1) + " Cr"; // Crore
    } else if (price >= 100000) {
      return (price / 100000).toFixed(1) + " L"; // Lakh
    } else if (price >= 1000) {
      return (price / 1000).toFixed(1) + " K"; // Thousand
    } else {
      return price; // Return the original value if it's less than 1000
    }
  };

  return (
    <div className="p-4">
      {/* Centered Heading */}
      <h2 className="text-center text-2xl font-bold mb-4">
        Properties in {cityName}
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 p-4">
        {bhkProperties.length > 0 ? (
          bhkProperties.map((property) => (
            <div
              key={property._id}
              className="relative border border-gray-200 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 cursor-pointer"
              onClick={() => handleCardClick(property._id)}
            >
              {/* Cover Image */}
              <div className="relative w-full h-56">
                <img
                  src={property.cover_image || "/placeholder-image.jpg"} // Fallback for missing images
                  alt={property.property_name}
                  className="w-full h-full object-cover rounded-t-lg"
                />

                {/* 10 Days Houza Tag */}
                <span className="absolute top-2 left-2 bg-gray-800/60 backdrop-blur-sm text-white text-xs font-normal py-1 px-2 rounded-full">
                  10 Days Houza
                </span>

                {/* Virtual Tour & Bookmark Icon */}
                <div className="absolute top-2 right-2 flex items-center space-x-2">
                  <span className="bg-gray-800/60 backdrop-blur-sm text-white text-xs font-normal py-1 px-2 rounded-full flex items-center gap-1">
                    <PiCubeFocus className="text-white text-sm" />
                    Virtual Tour
                  </span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation(); // Prevent card click
                      handleBookmarkClick(property._id);
                    }}
                    className="bg-gray-800/60 backdrop-blur-sm text-white text-xs font-normal bg-opacity-50 rounded-full p-1"
                  >
                    {savedProperties.includes(property._id) ? "❤️" : "🤍"}
                  </button>
                </div>

                {/* FOR BUY & FEATURED Tags */}
                <div className="absolute bottom-0 left-0">
                  <span className="bg-green-500 text-white text-xs px-3 py-1 rounded-se-lg">
                    FOR BUY
                  </span>
                </div>
                <div className="absolute bottom-0 right-0">
                  <span className="bg-yellow-500 text-white text-xs px-3 py-1 rounded-ss-lg">
                    FEATURED
                  </span>
                </div>
              </div>

              {/* Property Details */}
              <div className="p-4">
                {/* Price, BHK, Area */}
                <div className="flex flex-wrap gap-2 text-sm text-gray-600">
                  {property.property_price && (
                    <p className="flex items-center">
                      <FaRupeeSign className="mr-1 text-purple-600" />
                      {formatPrice(property.property_price)}
                    </p>
                  )}
                  {property.bhk_type && (
                    <p className="flex items-center">
                      <BsHouseDoorFill className="mr-1 text-purple-600" />
                      {property.bhk_type}
                    </p>
                  )}
                  {property.area_sq && (
                    <p className="flex items-center">
                      <BsArrowsFullscreen className="mr-1 text-purple-600" />
                      {property.area_sq} sq.ft
                    </p>
                  )}
                </div>

                {/* Furnished Type */}
                {property.furnished_type && (
                  <div className="flex items-center text-sm text-gray-600 mt-2">
                    <FontAwesomeIcon
                      icon={faChair}
                      className="mr-1 text-purple-600"
                    />
                    {property.furnished_type}
                  </div>
                )}

                {/* Address */}
                <div className="flex items-center text-sm text-gray-600 mt-2">
                  <GoLocation className="text-gray-500 text-base flex-shrink-0" />
                  <p className="truncate ml-2">{property.address}</p>
                </div>

                {/* Owner Details */}
                <div className="flex items-center mt-3">
                  <div className="bg-slate-100 rounded-full p-2">
                    <AiOutlineUser className="text-gray-600 text-xl" />
                  </div>
                  <div className="flex flex-col ml-2">
                    <span className="text-sm font-semibold">
                      {property.connect_to_name}
                    </span>
                    <span className="text-sm text-gray-600">
                      {property.property_owner_type}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))
        ) : (
          <p className="col-span-full text-center text-gray-700 mt-6">
            No properties found
          </p>
        )}
      </div>
    </div>
  );
};

export default City_Wise;
