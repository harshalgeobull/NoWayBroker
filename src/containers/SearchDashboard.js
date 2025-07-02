import React, { useState, useEffect, useRef } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import {
  FaRegHeart,
  FaHeart,
} from "react-icons/fa";
import { BiRupee } from "react-icons/bi";
import { AiOutlineInfo } from "react-icons/ai";
import axios from "axios";
import { useLocation } from "react-router-dom";
import { Link, useHistory } from "react-router-dom";
import { RiArrowDropDownLine } from "react-icons/ri";
import { MdOutlineNavigateBefore, MdOutlineNavigateNext } from "react-icons/md";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faShareNodes, faUserCircle } from "@fortawesome/free-solid-svg-icons";
import { AiOutlineUser } from "react-icons/ai";
import { MdOutlineBedroomParent } from "react-icons/md";
import { FaMapMarkerAlt } from "react-icons/fa";
import { BiArea } from "react-icons/bi";
import { FaRupeeSign } from "react-icons/fa";
import { faChair } from "@fortawesome/free-solid-svg-icons";
import { FaCube } from "react-icons/fa";
import { PiShareNetworkLight } from "react-icons/pi";
import { PiCubeFocus } from "react-icons/pi";
import ShareModal from "../containers/ShareModal";
import Slider from "react-slick";
import { Heart } from "lucide-react";
import { toast } from 'react-toastify';
import Login1 from "../auth/Login1";
import SignUp1 from "../auth/SignUp1";
import { useCity } from "./SearchContext";

export default function SearchDashboard() {
  const [hoveredPropertyId, setHoveredPropertyId] = useState(null);
  const [squareFtDropdownOpen, setSquareFtDropdownOpen] = useState(false);
  const location = useLocation();
  const propertytype = location.state?.propertyType;
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { searchQuery, type } = location.state || {};
  const [search, setSearch] = useState("");
  const { searchCity, setSearchCity } = useCity();
  const [propertyType, setPropertyType] = useState("");
  const [bhkType, setBhkType] = useState("");
  const [furnishedStatus, setFurnishedStatus] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [minSquareFt, setMinSquareFt] = useState("");
  const [maxSquareFt, setMaxSquareFt] = useState("");
  const [filtersApplied, setFiltersApplied] = useState(false);
  const [activePropertyId, setActivePropertyId] = useState(null);
  const [isFavorited, setIsFavorited] = useState(false);
  const [currentShareUrl, setCurrentShareUrl] = useState("");
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [activeShareId, setActiveShareId] = useState(null);
  const propertyRefs = useRef({});
  const accessToken = sessionStorage.getItem("accessToken");
  // Modal open states
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isSignUpModalOpen, setIsSignUpModalOpen] = useState(false);

  // Paginatio - 
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState();
  const itemsPerPage = 10;


  const [activeIndexes, setActiveIndexes] = useState({});

  const toggleSquareFtDropdown = () => {
    setSquareFtDropdownOpen((prev) => !prev);
  };

  const [priceDropdownOpen, setPriceDropdownOpen] = useState(false);

  const togglePriceDropdown = () => {
    setPriceDropdownOpen((prev) => !prev);
  };

  const [currentIndex, setCurrentIndex] = useState(0);
  const [propertyImages, setPropertyImages] = useState([]);

  useEffect(() => {
    const query = searchQuery.trim().toLowerCase();
    const typeValue = type.trim().toLowerCase();

    //Property Type matches
    const propertyTypes = ["commercial", "residential", "buy", "rent"];
    if (propertyTypes.includes(typeValue)) {
      setPropertyType(capitalize(typeValue));
    } else if (propertyTypes.includes(query)) {
      setPropertyType(capitalize(query));
    }

    // Furnished Status matches
    const furnishedOptions = ["furnished", "semi-furnished", "unfurnished"];
    if (furnishedOptions.includes(typeValue)) {
      setFurnishedStatus(capitalize(typeValue));
    } else if (furnishedOptions.includes(query)) {
      setFurnishedStatus(capitalize(query));
    }

    // BHK Type matches
    const bhkOptions = [
      "single room",
      "1 rk",
      "1 bhk",
      "2 bhk",
      "3 bhk",
      "4+ bhk"
    ];
    if (bhkOptions.includes(typeValue)) {
      setBhkType(matchBhk(typeValue));
    } else if (bhkOptions.includes(query)) {
      setBhkType(matchBhk(query));
    }
  }, [type, searchQuery]);

  function capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
  }

  function matchBhk(value) {
    if (value === "1 rk") return "1 RK";
    if (value === "single room") return "Single Room";
    return value.toUpperCase();
  }


  const handlePrev = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? propertyImages.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setCurrentIndex((prev) =>
      prev === propertyImages.length - 1 ? 0 : prev + 1
    );
  };

  const fetchProperties = async (searchCity, type, searchQuery) => {
    try {

      const fetchPropertiesFormData = new FormData();
      fetchPropertiesFormData.append("user_id", accessToken);
      fetchPropertiesFormData.append("city_name", searchCity);
      fetchPropertiesFormData.append("search_query", searchQuery);
      fetchPropertiesFormData.append("building_type", type);
      fetchPropertiesFormData.append("page", currentPage);
      fetchPropertiesFormData.append("page_size", itemsPerPage);

      const response = await axios.post(
        `${process.env.REACT_APP_API_URL}/cust_api/search_properties`,
        fetchPropertiesFormData,
        {
          headers: { "Content-Type": "multipart/form-data" },
        }
      );

      if (response.status === 200 && response.data.status === 1) {
        setProperties(response.data.data);
        setTotalPages(response.data.total_pages || 1);
      } else {
        setError("No properties available");
        setProperties([]);
        setTotalPages(0);
      }
    } catch (error) {
      setError("Failed to load properties.");
      setProperties([]);
      setTotalPages(0);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setError(null);
    setProperties([]);
    const style = document.createElement("style");
    style.innerHTML = `
      .leaflet-popup-content-wrapper {
        margin-bottom: 50px !important;
        padding: 0 !important;
      }
      
      .leaflet-popup-content {
        margin: 0 !important;
        padding: 0 !important;
      }

      .leaflet-container a.leaflet-popup-close-button {
        z-index: 1000;
        top: 5px !important;
        left: 10px;
        border: none;
        background-color: rgba(0, 0, 0, 0.6);
        color: white;
        cursor: pointer;
        border-radius: 50%;
      }

      .leaflet-container a.leaflet-popup-close-button:hover {
        background-color: rgba(0, 0, 0, 0.9);
        color: white;
      }

      .leaflet-container .leaflet-popup-heart-button {
        z-index: 1000;
        position: absolute;
        top: 5px;
        right: 10px; /* Adjust the position from right */
        width: 26px;
        height: 24px;
        border: none;
        background-color: rgba(0, 0, 0, 0.6);
        color: white;
        cursor: pointer;
        border-radius: 20%;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 1px;
      }

      .leaflet-container .leaflet-popup-heart-button:hover {
        background-color: rgba(0, 0, 0, 0.9);
        color: white;
      }

      .custom-marker.active .marker-wrapper .price-tooltip{
         background-color: green;
      }
      
      /* Wrapper for marker */
      .marker-wrapper {
        position: relative;
        display: flex;
        justify-content: center;
        align-items: center;
      }

      /* Tooltip-like price box */
.price-tooltip {
  background: white;
  color: black; /* Ensure the text color is black */
  padding: 8px 12px;
  border-radius: 18px;
  font-weight: bold; /* Make the text bold */
  font-size: 1.1rem; /* Increased font size */
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.15);
  position: relative;
  text-align: center;
  white-space: nowrap;
  z-index: 10;
}


      .price-tooltip:hover {
        background-color: gray; /* Change to gray on hover */
        color: white; /* Optional: Change text color for better contrast */
      }

      /* Pointer (triangle below the box) */
      .price-tooltip .pointer {
        position: absolute;
        bottom: -8px;
        left: 50%;
        transform: translateX(-50%);
        width: 0;
        height: 0;
        border-left: 8px solid transparent;
        border-right: 8px solid transparent;
        border-top: 8px solid white;
        background-color: lightgray;
      }
      

      /* Adjust the marker size */
      .custom-marker {
        display: flex;
        align-items: center;
        justify-content: center;
      }
      input[type="number"]::-webkit-outer-spin-button,
      input[type="number"]::-webkit-inner-spin-button {
        -webkit-appearance: none;
        margin: 0;
      }

      input[type="number"] {
        -moz-appearance: textfield;
      }

      .custom-button {
        font-family: "Arial", sans-serif;
        font-size: 1.5rem;
        background-color: #fff;
        padding: 0.5rem;
        text-align: center;
        cursor: pointer;
      }

      .custom-button:hover {
        background-color: #f0f0f0;
        color: #333;
      }
    `;
    document.head.appendChild(style);

    fetchProperties(searchCity, type, searchQuery);
  }, [searchCity, type, searchQuery, currentPage, accessToken]);


  const formatPrice = (price) => {
    if (price >= 10000000) {
      return `&#8377; ${(price / 10000000).toFixed(2)} Cr`; // Crores
    } else if (price >= 100000) {
      return `&#8377; ${(price / 100000).toFixed(2)} L`; // Lakhs
    } else if (price >= 1000) {
      return `&#8377; ${(price / 1000).toFixed(2)} K`; // Thousands
    } else {
      return `&#8377; ${price}`; // Direct value for prices below 1000
    }
  };

  const createCustomIcon = (price, isActive = false) =>
    L.divIcon({
      className: `custom-marker ${isActive ? "active" : ""}`,
      html: `
          <div class="marker-wrapper">
            <div class="price-tooltip">
              ${formatPrice(price)} <!-- Formatted Price -->
              <div class="pointer"></div>
            </div>
          </div>
        `,
      iconSize: [50, 60],
      iconAnchor: [25, 60],
    });

  // Handle button click
  const handleButtonClick = async () => {

    setError(null);
    setProperties([]);
    if (filtersApplied) {
      setSearch("");
      setPropertyType("");
      setBhkType("");
      setFurnishedStatus("");
      setMinPrice("");
      setMaxPrice("");
      setMinSquareFt("");
      setMaxSquareFt("");

      fetchProperties(searchCity, type, currentPage, accessToken);

    } else {

      const payloadKey =
        propertyType === "Commercial" || propertyType === "Residential"
          ? "building_type"
          : "property_category_type";

      const filters = {
        area: search,
        property_category_type: propertytype,
        [payloadKey]: propertyType,
        bhk_type: bhkType,
        furnished_type: furnishedStatus,
        min_price: minPrice,
        max_price: maxPrice,
        min_area: minSquareFt,
        max_area: maxSquareFt
      };

      try {
        const formData = new FormData();
        Object.entries(filters).forEach(([key, value]) => {
          if (value) formData.append(key, value);
        });

        formData.append('customer_id', accessToken);
        formData.append('city_name', searchCity);
        formData.append("page", currentPage);
        formData.append("page_size", itemsPerPage);
        formData.append('search_keyword', searchQuery);
        formData.append('building_type', type);

        const response = await axios.post(
          `${process.env.REACT_APP_API_URL}/cust_api/filter_property`,
          formData,
          {
            headers: { "Content-Type": "multipart/form-data" },
          }
        );
        if (response.status === 200 && response.data.status === 1) {
          setProperties(response.data.data);
        } else {
          setProperties([]);
          setTotalPages(0);
          setError("No properties available");
        }
      } catch (error) {
        setProperties([]);
        setTotalPages(0);
        setError("Failed to load properties.");
      }
    }

    setFiltersApplied(!filtersApplied);
  };

  const openShareModal1 = (url, propertyId) => {
    setCurrentShareUrl(url);
    setActiveShareId(propertyId);
    setIsShareModalOpen(true);
  };

  const handleCloseShareModal = () => {
    setIsShareModalOpen(false);
    setActiveShareId(null);
  };

  const [activeIndex, setActiveIndex] = useState(0);
  const images = [properties.cover_image, "image2_url", "image3_url"];

  // Auto-slide effect
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 3000); // 3000ms = 3 seconds for auto-slide

    return () => clearInterval(interval); // Cleanup on component unmount
  }, [images.length]);

  //  Add to favorites
  const addToFavorites = async (PropertyId) => {
    if (!accessToken) {
      toast.error("You must be logged in to perform this action");
      return;
    }

    try {
      const response = await axios.post(
        `${process.env.REACT_APP_API_URL}/cust_api/add_to_favorite`,
        {
          user_id: accessToken,
          property_id: PropertyId,
        }
      );

      // Update property in local state
      if (response.data.status === 1) {
        fetchProperties(searchCity, type, searchQuery);
      } else {
        console.error("Failed to remove:", response.data.message);
      }
    } catch (error) {
      console.error("Error adding property to favorites:", error);
    }
  };

  //  Remove to favorites
  const removeFromFavorites = async (favoriteId) => {
    const formData = new FormData();
    formData.append("favorite_id", favoriteId);

    try {
      const response = await axios.delete(
        `${process.env.REACT_APP_API_URL}/cust_api/remove_from_favorite`,
        { data: formData }
      );

      if (response.data.status === 1) {
        fetchProperties(searchCity, type, searchQuery);
      } else {
        console.error("Failed to remove:", response.data.message);
      }
    } catch (error) {
      console.error("Error unfavoriting:", error);
    }
  };

  const handleSaveSearch = async () => {
    const propertyIds = [];
    const propertyNames = [];
    const propertyCategories = [];
    const buildingType = [];

    // Loop through properties to extract data
    properties.forEach((prop) => {
      propertyIds.push(prop._id);
      propertyNames.push(prop.property_name);
      propertyCategories.push(prop.property_category_type);
      buildingType.push(prop.building_type);
    });

    const formData = new FormData();
    formData.append('user_id', accessToken);
    formData.append('property_id', propertyIds.join('|'));
    formData.append('property_name', propertyNames.join('|'));
    formData.append('property_category_type', propertyCategories.join('|'));
    formData.append('building_type', buildingType.join('|'));

    try {
      const response = await fetch(`${process.env.REACT_APP_API_URL}/cust_api/add_save_search_property`, {
        method: 'POST',
        body: formData,
      });

      const result = await response.json();

      if (response.ok) {
        toast.success('Search saved successfully!');
      } else {
        toast.error('Failed to save search.');
      }
    } catch (error) {
      toast.error('Something went wrong.');
    }
  };

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);


  return (
    <>
      <div className="flex flex-col p-1 sm:p-6 bg-purple-50 rounded-xl space-y-4">
        {/* Search and Filter Section */}
        <div className="flex flex-col md:flex-row items-center md:items-center justify-center flex-wrap gap-4">
          {/* Left Side - Search Input (Optional Placeholder) */}

          {/* Right Side Fields */}
          <div className="flex flex-wrap w-full md:w-auto gap-2 mt-2">

            {/* Property Type Dropdown */}
            <div className="w-full sm:w-[200px]">
              <select
                value={propertyType}
                onChange={(e) => setPropertyType(e.target.value)}
                className="w-full h-16 p-2 border-2 border-gray-300 rounded-md focus:outline-none hover:bg-gray-300"
              >
                <option value="">Property Type</option>
                <option value="Commercial">Commercial</option>
                <option value="Residential">Residential</option>
                <option value="Buy">Buy</option>
                <option value="Rent">Rent</option>
              </select>
            </div>

            {/* Budget Dropdown */}
            <div className="relative w-full sm:w-48 md:w-60">
              <button
                onClick={togglePriceDropdown}
                className="w-full h-16 flex items-center justify-between px-4 border-2 bg-white border-gray-300 rounded-md focus:outline-none hover:bg-gray-300"
              >
                <span>Budget</span>
                <RiArrowDropDownLine className="text-2xl" />
              </button>

              {priceDropdownOpen && (
                <div className="absolute left-0 mt-2 w-full p-4 bg-white border-2 border-gray-300 rounded-md shadow-lg z-[20]">
                  <div className="flex flex-col gap-2">
                    <label className="text-sm text-gray-600">Min Price</label>
                    <input
                      type="number"
                      value={minPrice}
                      onChange={(e) => setMinPrice(e.target.value)}
                      className="p-2 border-2 border-gray-300 rounded-md focus:outline-none"
                      placeholder="Min"
                    />
                    <label className="text-sm text-gray-600">Max Price</label>
                    <input
                      type="number"
                      value={maxPrice}
                      onChange={(e) => setMaxPrice(e.target.value)}
                      className="p-2 border-2 border-gray-300 rounded-md focus:outline-none"
                      placeholder="Max"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Furnished Status Dropdown */}
            <div className="w-full sm:w-[200px]">
              <select
                value={furnishedStatus}
                onChange={(e) => setFurnishedStatus(e.target.value)}
                className="w-full h-16 p-2 border-2 border-gray-300 rounded-md focus:outline-none hover:bg-gray-300"
              >
                <option value="">Select Furnished</option>
                <option value="Furnished">Furnished</option>
                <option value="Semi-Furnished">Semi-Furnished</option>
                <option value="Unfurnished">Unfurnished</option>
              </select>
            </div>

            {/* BHK Type Dropdown */}
            <div className="w-full sm:w-[150px]">
              <select
                value={bhkType}
                onChange={(e) => setBhkType(e.target.value)}
                className="w-full h-16 p-2 border-2 border-gray-300 rounded-md focus:outline-none hover:bg-gray-300"
              >
                <option value="">Select BHK</option>
                <option value="Single Room">Single Room</option>
                <option value="1 RK">1 RK</option>
                <option value="1 BHK">1 BHK</option>
                <option value="2 BHK">2 BHK</option>
                <option value="3 BHK">3 BHK</option>
                <option value="4+ BHK">4+ BHK</option>
              </select>
            </div>

            {/* Sq. Ft Range Dropdown */}
            <div className="relative w-full sm:w-[200px]">
              <button
                onClick={toggleSquareFtDropdown}
                className="w-full h-16 p-2 border-2 bg-white border-gray-300 rounded-md flex items-center justify-between focus:outline-none hover:bg-gray-300"
              >
                <span>Sq. Ft</span>
                <RiArrowDropDownLine className="text-2xl" />
              </button>
              {squareFtDropdownOpen && (
                <div className="absolute left-0 mt-2 w-full p-4 bg-white border-2 border-gray-300 rounded-md shadow-lg z-[20]">
                  <label className="text-sm text-gray-600">Min Sq. Ft</label>
                  <input
                    type="number"
                    value={minSquareFt}
                    onChange={(e) => setMinSquareFt(e.target.value)}
                    className="w-full p-2 border-2 border-gray-300 rounded-md mb-2 focus:outline-none"
                    placeholder="Min"
                  />
                  <label className="text-sm text-gray-600">Max Sq. Ft</label>
                  <input
                    type="number"
                    value={maxSquareFt}
                    onChange={(e) => setMaxSquareFt(e.target.value)}
                    className="w-full p-2 border-2 border-gray-300 rounded-md focus:outline-none"
                    placeholder="Max"
                  />
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-4 ">
              <button
                onClick={handleButtonClick}
                className="p-3 w-40 border-2 text-purple-700 border-purple-500 rounded-md hover:bg-gray-300 focus:outline-none"
              >
                {filtersApplied ? "Reset Filters" : "Apply Filter"}
              </button>
              <button
                className="p-3 w-40 border-2 border-purple-500 rounded-md hover:bg-gray-300 focus:outline-none"
                onClick={handleSaveSearch}
              >
                Save Search
              </button>
            </div>

          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex flex-col p-1 sm:p-6 bg-purple-50 rounded-xl space-y-4">
        <div className="flex-grow">
          <div className="flex flex-col sm:flex-row-reverse bg-white shadow-md border-white">

            <div className="flex-1 p-4 z-10 border-white no-scrollbar"
              style={{ scrollbarWidth: "none" }}>
              {/* Right: Properties */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 gap-6">
                {properties.length > 0 ? (
                  properties.map((property) => (
                    <div
                      key={property._id}
                      className={`shadow-md rounded-2xl overflow-hidden block no-underline hover:no-underline ${hoveredPropertyId === property._id ? 'bg-green-200' : ''
                        }`}
                      onMouseEnter={() => setHoveredPropertyId(property._id)}
                      onMouseLeave={() => setHoveredPropertyId(null)}
                    >
                      <div className="relative" key={property._id}>
                        <Link to={`/propertydetails/${property._id}`} className="block rounded-lg overflow-hidden border-2 bg-white no-underline hover:no-underline">
                          {1 + (property?.property_images?.length || 0) > 1 ? (
                            <Slider
                              dots
                              infinite
                              speed={500}
                              slidesToShow={1}
                              slidesToScroll={1}
                              arrows
                              autoplay
                              autoplaySpeed={2000}
                              beforeChange={(current, next) =>
                                setActiveIndexes((prev) => ({ ...prev, [property._id]: next }))
                              }
                              initialSlide={activeIndexes[property._id] || 0}
                              customPaging={(i) => {
                                const activeSlide = activeIndexes[property._id] || 0;
                                const totalImages = 1 + (property?.property_images?.length || 0);
                                const isActive = i === activeSlide % totalImages;
                                return (
                                  <div
                                    style={{
                                      width: "10px",
                                      height: "10px",
                                      borderRadius: "50%",
                                      background: isActive ? "#fff" : "#888",
                                      margin: "0 5px",
                                      cursor: "pointer",
                                    }}
                                  />
                                );
                              }}
                              appendDots={(dots) => {
                                const totalImages = 1 + (property?.property_images?.length || 0);
                                const visibleDots = dots.slice(0, totalImages);
                                return (
                                  <div
                                    style={{
                                      position: "absolute",
                                      bottom: "10px",
                                      left: "50%",
                                      transform: "translateX(-50%)",
                                      display: "flex",
                                      justifyContent: "center",
                                      width: "100%",
                                    }}
                                  >
                                    {visibleDots}
                                  </div>
                                );
                              }}
                              className="rounded-t-2xl"
                            >
                              {/* First slide: cover image */}
                              <div key={`cover-${property._id}`}>
                                <img
                                  src={property.cover_image}
                                  alt="Cover"
                                  className="w-full h-48 object-cover rounded-t-2xl"
                                />
                              </div>

                              {/* Other property images */}
                              {(property?.property_images || []).map((imgObj) => (
                                <div key={imgObj._id}>
                                  <img
                                    src={imgObj.image}
                                    alt="Property"
                                    className="w-full h-48 object-cover rounded-t-2xl"
                                  />
                                </div>
                              ))}
                            </Slider>
                          ) : (
                            <div>
                              <img
                                src={property.cover_image}
                                alt="Cover"
                                className="w-full h-48 object-cover rounded-t-2xl"
                              />
                            </div>
                          )}
                        </Link>

                        {/* 10 Days Houza Tag (Top Left) */}
                        <span className="absolute top-2 left-2 bg-gray-800/60 backdrop-blur-sm text-white text-xs font-normal py-1 px-2 rounded-full">
                          {property.days_since_created} days on Houzza
                        </span>

                        {/* Virtual Tour & Heart Icon (Top Right) */}
                        <div className="absolute top-2 right-2 flex items-center space-x-2">
                          {property.virtual_tour_availability === "Yes" && (
                            <span className="bg-gray-800/60 backdrop-blur-sm text-white text-xs font-normal py-1 px-2 rounded-full flex items-center gap-1">
                              <PiCubeFocus className="text-white text-sm" />
                              Virtual Tour
                            </span>
                          )}
                          <button
                            className="bg-gray-800/60 backdrop-blur-sm p-2 rounded-full shadow"
                            onClick={(e) => {
                              e.preventDefault();
                              if (!accessToken) {
                                setIsLoginModalOpen(true);
                                return;
                              }
                              if (property.is_favorite) {
                                removeFromFavorites(property.favorite_id);
                              } else {
                                addToFavorites(property._id);
                              }
                            }}
                          >
                            <Heart
                              size={18}
                              color={property.is_favorite ? "red" : "white"}
                              fill={property.is_favorite ? "red" : "white"}
                            />
                          </button>
                        </div>

                        {/* FOR BUY / RENT / UNKNOWN Tag (Bottom Left) */}
                        <div className="absolute bottom-0 left-0">
                          <span
                            className={`text-white text-xs px-3 py-1 rounded-se-lg ${property.property_category_type === "Buy"
                              ? "bg-green-500"
                              : property.property_category_type === "Rent"
                                ? "bg-blue-500"
                                : "bg-gray-500"
                              }`}
                          >
                            {property.property_category_type === "Buy"
                              ? "FOR BUY"
                              : property.property_category_type === "Rent"
                                ? "FOR RENT"
                                : "UNKNOWN"}
                          </span>
                        </div>

                        {/* FEATURED Tag (Bottom Right) */}
                        <div className="absolute bottom-0 right-0">
                          {property.mark_as_featured === "Yes" && (
                            <div className="absolute bottom-0 right-0">
                              <span className="bg-yellow-500 text-white text-xs px-3 py-1 rounded-ss-lg">
                                FEATURED
                              </span>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Property Description */}
                      <div className="p-1">
                        <div className="flex justify-between items-center">
                          <h3 className="text-xl font-semibold text-gray-800 truncate">
                            {property.property_name}
                          </h3>
                          <FontAwesomeIcon
                            icon={faShareNodes}
                            className="text-gray-500 bg-white p-2 rounded shadow cursor-pointer"
                            onClick={() =>
                              openShareModal1(`${window.location.origin}/property/${property._id}`, property._id)
                            }
                          />
                        </div>

                        {/* Property Details */}
                        <div className="flex flex-wrap items-center text-gray-700 mt-1 gap-4">
                          {/* Price */}
                          <div className="flex items-center gap-1 text-lg font-semibold">
                            <FaRupeeSign className="text-purple-600 text-xl" />
                            {property.property_category_type === 'Rent' ? (
                              <span>
                                {
                                  Number(property.rent) >= 10000000
                                    ? (Number(property.rent) / 10000000).toFixed(1).replace(/\.0$/, "") + " Cr"
                                    : Number(property.rent) >= 100000
                                      ? (Number(property.rent) / 100000).toFixed(1).replace(/\.0$/, "") + " L"
                                      : Number(property.rent) >= 1000
                                        ? (Number(property.rent) / 1000).toFixed(1).replace(/\.0$/, "") + " K"
                                        : property.rent || "N/A"
                                }
                                {property.rent_duration && property.rent_duration !== "N/A"
                                  ? ` / ${property.rent_duration}`
                                  : ""}
                              </span>
                            ) : (
                              <span>
                                {
                                  Number(property.property_price) >= 10000000
                                    ? (Number(property.property_price) / 10000000).toFixed(1).replace(/\.0$/, "") + " Cr"
                                    : Number(property.property_price) >= 100000
                                      ? (Number(property.property_price) / 100000).toFixed(1).replace(/\.0$/, "") + " L"
                                      : Number(property.property_price) >= 1000
                                        ? (Number(property.property_price) / 1000).toFixed(1).replace(/\.0$/, "") + " K"
                                        : property.property_price || "N/A"
                                }
                              </span>
                            )}
                          </div>

                          {/* BHK Type */}
                          {property.bhk_type && (
                            <div className="flex items-center gap-1">
                              <MdOutlineBedroomParent className="text-purple-600 text-xl" />
                              <p className="m-0 font-semibold">{property.bhk_type}</p>
                            </div>
                          )}

                          {/* Area */}
                          {property.area_sq && (
                            <div className="flex items-center gap-1">
                              <BiArea className="text-purple-600 text-xl" />
                              <p className="m-0 font-semibold">{property.area_sq} sq ft</p>
                            </div>
                          )}
                        </div>

                        {/* Furnished */}
                        {property.furnished_type && (
                          <div className="flex items-center mt-2">
                            <FontAwesomeIcon icon={faChair} className="mr-1 text-purple-600" />
                            <p className="m-0 font-semibold text-black">{property.furnished_type}</p>
                          </div>
                        )}

                        {/* Address */}
                        <p className="text-gray-400 text-sm truncate mt-2">
                          <b>{property.address}</b>
                        </p>

                        {/* Owner Info */}
                        <div className="flex items-center text-gray-700 mt-2">
                          <div className="bg-blue-100 rounded-full p-1 ml-2">
                            <AiOutlineUser className="text-gray-600 text-xl" />
                          </div>
                          <div className="flex flex-col ml-3">
                            <span className="text-sm font-semibold">{property.connect_to_name}</span>
                            <span className="text-sm text-gray-600">{property.property_owner_type}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center text-black">
                    <p>No properties available at the moment.</p>
                  </div>
                )}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex justify-center items-center mt-4 gap-2">
                  <button
                    onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                    disabled={currentPage === 1}
                    className={`w-8 h-8 flex items-center justify-center rounded-full border-2 border-gray-300 
                 ${currentPage === 1 ? "opacity-50 cursor-not-allowed" : ""}`}
                  >
                    <MdOutlineNavigateBefore className="text-xl text-gray-700" />
                  </button>

                  {Array.from({ length: totalPages }, (_, i) => (
                    <button
                      key={i}
                      onClick={() => setCurrentPage(i + 1)}
                      className={`px-3 py-1 text-sm transition-colors 
                   ${currentPage === i + 1 ? "rounded-full border-2 border-purple-600 w-8 h-8 flex items-center justify-center font-normal" : "text-gray-700"}
                 `}
                    >
                      {i + 1}
                    </button>
                  ))}

                  <button
                    onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                    disabled={currentPage === totalPages}
                    className={`w-8 h-8 flex items-center justify-center rounded-full border-2 border-gray-300 
                 ${currentPage === totalPages ? "opacity-50 cursor-not-allowed" : ""}`}
                  >
                    <MdOutlineNavigateNext className="text-xl text-gray-700" />
                  </button>
                </div>

              )}
            </div>

            {/* Left: Map */}
            <div className="flex sticky top-0 w-full sm:w-3/4 md:w-1/2 lg:w-[560px] h-screen overflow-hidden bg-white rounded-lg">
              {loading ? (
                <p>Loading properties...</p>
              ) : (
                <MapContainer
                  center={
                    properties.length > 0 &&
                      properties[0].latitude != null &&
                      properties[0].longitude != null &&
                      !isNaN(properties[0].latitude) &&
                      !isNaN(properties[0].longitude)
                      ? [properties[0].latitude, properties[0].longitude]
                      : [18.5204, 73.8567] // Fallback: Pune
                  }
                  zoom={12}
                  scrollWheelZoom={false}
                  style={{ width: "100%", height: "100%" }}
                >
                  <TileLayer url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}" />

                  {properties
                    .filter(
                      (property) =>
                        property.latitude != null &&
                        property.longitude != null &&
                        !isNaN(property.latitude) &&
                        !isNaN(property.longitude)
                    )
                    .map((property, index) => (
                      <Marker
                        key={property._id}
                        position={[property.latitude, property.longitude]}
                        icon={createCustomIcon(
                          property.property_price,
                          property._id === activePropertyId || property._id === hoveredPropertyId
                        )}
                        eventHandlers={{
                          mouseover: () => setHoveredPropertyId(property._id),
                          mouseout: () => setHoveredPropertyId(null),
                        }}
                      >
                        <Popup>
                          <div className="w-full sm:w-[300px] relative">
                            {/* Heart Button */}
                            <button
                              className="absolute top-2 right-2 z-10"
                              onClick={() => {
                                if (!accessToken) {
                                  setIsLoginModalOpen(true);
                                  return;
                                }
                                if (property.is_favorite) {
                                  removeFromFavorites(property.favorite_id);
                                } else {
                                  addToFavorites(property._id);
                                }
                              }}
                            >
                              <Heart
                                size={18}
                                color={property.is_favorite ? "red" : "white"}
                                fill={property.is_favorite ? "red" : "white"}
                              />
                            </button>

                            {/* Image Slider */}
                            <div className="relative">
                              <img
                                src={
                                  propertyImages[currentIndex]?.image
                                    ? `${process.env.REACT_APP_API_URL}${propertyImages[currentIndex]?.image}`
                                    : property.cover_image
                                }
                                alt={`Property Image ${currentIndex + 1}`}
                                className="w-full h-[200px] object-cover"
                              />
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handlePrev();
                                }}
                                className="absolute top-1/2 left-1 transform -translate-y-1/2 bg-white p-1 pe-2 rounded"
                              >
                                <b>&#x3008;</b>
                              </button>
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleNext();
                                }}
                                className="absolute top-1/2 right-1 transform -translate-y-1/2 bg-white p-1 ps-2 rounded"
                              >
                                <b>&#x232A;</b>
                              </button>
                            </div>

                            {/* Property Info */}
                            <div className="px-2">
                              <div className="flex items-center justify-between text-lg font-semibold text-black">
                                <div className="flex items-center">
                                  <BiRupee className="text-black mr-1 bg-white" />
                                  <span>{property.property_price}</span>
                                </div>
                                <Link
                                  key={property._id}
                                  to={`/propertydetails/${property._id}`}
                                  className="border-2 rounded-lg bg-white block no-underline hover:no-underline"
                                >
                                  <button className="flex items-center text-white rounded-full btn btn-secondary">
                                    <b>
                                      <AiOutlineInfo />
                                    </b>
                                  </button>
                                </Link>
                              </div>
                              <div className="text-gray-600 text-sm">
                                <p className="m-0">
                                  <strong>{property.bhk_type}</strong> | {property.city_name} | {property.area_sq} sq ft
                                </p>
                                <p className="m-0">{property.address}</p>
                              </div>
                            </div>
                          </div>
                        </Popup>
                      </Marker>
                    ))}
                </MapContainer>
              )}
            </div>

            {/* Shear Modal */}
            {isShareModalOpen && (
              <div className="absolute z-50 right-0">
                <ShareModal
                  currentShareUrl={currentShareUrl}
                  closeShareModal={handleCloseShareModal}
                  copyLink={() => {
                    const url = currentShareUrl;

                    if (navigator.clipboard && window.isSecureContext) {
                      navigator.clipboard.writeText(url)
                        .then(() => alert("Link copied!"))
                        .catch((err) => {
                          console.error(err);
                          fallbackCopyTextToClipboard(url);
                        });
                    } else {
                      fallbackCopyTextToClipboard(url);
                    }

                    function fallbackCopyTextToClipboard(text) {
                      const textArea = document.createElement("textarea");
                      textArea.value = text;
                      textArea.style.position = "fixed";
                      textArea.style.left = "-9999px";
                      document.body.appendChild(textArea);
                      textArea.focus();
                      textArea.select();

                      try {
                        const successful = document.execCommand('copy');
                        alert(successful ? "Link copied!" : "Copy failed");
                      } catch (err) {
                        console.error("Fallback: Could not copy text: ", err);
                        alert("Copy failed");
                      }

                      document.body.removeChild(textArea);
                    }
                  }}
                />
              </div>
            )}

          </div>
        </div>

        <Login1
          isOpen={isLoginModalOpen}
          onClose={() => setIsLoginModalOpen(false)}
          onSwitchToSignUp={() => {
            setIsLoginModalOpen(false);
            setIsSignUpModalOpen(true);
          }}
        />
        <SignUp1
          isOpen={isSignUpModalOpen}
          onClose={() => setIsSignUpModalOpen(false)}
          onSwitchToLogin={() => {
            setIsSignUpModalOpen(false);
            setIsLoginModalOpen(true);
          }}
        />

      </div>
    </>
  );
};
