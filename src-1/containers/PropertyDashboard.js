import React, { useState, useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { FaRegHeart, FaHeart } from "react-icons/fa";
import { BiRupee } from "react-icons/bi";
import { AiOutlineInfo } from "react-icons/ai";
import axios from "axios";
import { useLocation } from "react-router-dom";
import { Link } from "react-router-dom";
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
import { PiShareNetworkLight } from "react-icons/pi";
import { PiCubeFocus } from "react-icons/pi";
import ShareModal from "../containers/ShareModal";
import Slider from "react-slick";
import { Heart } from "lucide-react";
import { toast } from "react-toastify";
import Login1 from "../auth/Login1";
import SignUp1 from "../auth/SignUp1";
import { useCity } from "./SearchContext";
import ContactDetails from "../containers/ContactDetails";
import { FaWhatsapp, FaPhone } from "react-icons/fa";
const PropertyDashboard = () => {
  const [hoveredPropertyId, setHoveredPropertyId] = useState(null);
  const [squareFtDropdownOpen, setSquareFtDropdownOpen] = useState(false);
  const location = useLocation();
  const propertytype = location.state?.propertyType;
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");
  const [propertyType, setPropertyType] = useState("");
  const { searchCity } = useCity();
  const [bhkType, setBhkType] = useState("");
  const [furnishedStatus, setFurnishedStatus] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [minSquareFt, setMinSquareFt] = useState("");
  const [maxSquareFt, setMaxSquareFt] = useState("");
  const [filtersApplied, setFiltersApplied] = useState(false);

  const [isFavorited, setIsFavorited] = useState(false);
  const [currentShareUrl, setCurrentShareUrl] = useState("");
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [activeShareId, setActiveShareId] = useState(null);

  const [activePropertyId, setActivePropertyId] = useState(null);
  // const handlePropertyHover = (propertyId) => setActivePropertyId(propertyId);
  const accessToken = sessionStorage.getItem("accessToken");

  const [currentIndex, setCurrentIndex] = useState(0);
  const [propertyImages, setPropertyImages] = useState([]);

  // Modal open states
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isSignUpModalOpen, setIsSignUpModalOpen] = useState(false);

  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState();
  const itemsPerPage = 10;
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
const [openContactModalAfterLogin, setOpenContactModalAfterLogin] = useState(false);
const [freeViewCount, setFreeViewCount] = useState(0);
const [paidViewCount, setPaidViewCount] = useState(0);
const [userDetails, setUserDetails] = useState({});
const [selectedProperty, setSelectedProperty] = useState(null);
  // Pagination UI logic
  const getPaginationRange = () => {
    const range = [];
    const groupSize = 3;

    const groupStart =
      Math.floor((currentPage - 1) / groupSize) * groupSize + 1;
    const groupEnd = Math.min(groupStart + groupSize - 1, totalPages);

    for (let i = groupStart; i <= groupEnd; i++) {
      range.push(i);
    }

    if (groupEnd < totalPages) {
      range.push("...");
      range.push(totalPages);
    }

    return range;
  };

  // Handle page change
  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };
const handleAddCount = async (updatedCount) => {
  try {
    const formData = new FormData();

    if (freeViewCount > 0) {
      formData.append("free_view_count", updatedCount);
    } else {
      formData.append("paid_view_count", updatedCount);
    }

    formData.append("user_id", accessToken);

    await fetch(`${process.env.REACT_APP_API_URL}/cust_api/add_count`, {
      method: "POST",
      body: formData,
    });

  } catch (error) {
    console.error("Error updating count:", error);
  }
};
  const handleContactClick = () => {
  const token = sessionStorage.getItem("accessToken");

  if (token) {

    if (!userDetails) {
      toast.error("User data not found");
      return;
    }

    if (freeViewCount > 0) {
      const updatedCount = freeViewCount - 1;
      setFreeViewCount(updatedCount);
      handleAddCount(updatedCount);
    } 
    else if (paidViewCount > 0) {
      const updatedCount = paidViewCount - 1;
      setPaidViewCount(updatedCount);
      handleAddCount(updatedCount);
    }

    setIsContactModalOpen(true);

  } else {
    setOpenContactModalAfterLogin(true);
    setIsLoginModalOpen(true);
  }
};
  const [activeIndexes, setActiveIndexes] = useState({});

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
        },
      );
      fetchProperties(propertytype);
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
        { data: formData },
      );

      if (response.data.status === 1) {
        fetchProperties(propertytype);
      } else {
        console.error("Failed to remove:", response.data.message);
      }
    } catch (error) {
      console.error("Error unfavoriting:", error);
    }
  };

  const toggleSquareFtDropdown = () => {
    setSquareFtDropdownOpen((prev) => !prev);
  };

  const [priceDropdownOpen, setPriceDropdownOpen] = useState(false);

  const togglePriceDropdown = () => {
    setPriceDropdownOpen((prev) => !prev);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? propertyImages.length - 1 : prev - 1,
    );
  };

  const handleNext = () => {
    setCurrentIndex((prev) =>
      prev === propertyImages.length - 1 ? 0 : prev + 1,
    );
  };

  const fetchProperties = async (propertytype) => {
    try {
      const payloadKey =
        propertytype === "Commercial"
          ? "building_type"
          : propertytype === "PG"
            ? "property_type"
            : "property_category_type";

      const formData = new FormData();
      formData.append("user_id", accessToken);
      formData.append(payloadKey, propertytype);
      formData.append("page", currentPage);
      formData.append("page_size", itemsPerPage);
      formData.append("city_name", searchCity);

      const response = await axios.post(
        `${process.env.REACT_APP_API_URL}/cust_api/search_location`,
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
        },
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

  const formatPrice = (price) => {
    if (price >= 10000000) {
      return `&#8377; ${(price / 10000000).toFixed(2)} Cr`;
    } else if (price >= 100000) {
      return `&#8377; ${(price / 100000).toFixed(2)} L`;
    } else if (price >= 1000) {
      return `&#8377; ${(price / 1000).toFixed(2)} K`;
    } else {
      return `&#8377; ${price}`;
    }
  };

  useEffect(() => {
    setError(null);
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
      
      /* Wrapper for marker */
      .marker-wrapper {
        position: relative;
        display: flex;
        justify-content: center;
        align-items: center;
      }

      .custom-marker.active .marker-wrapper .price-tooltip{
         background-color: green;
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

    fetchProperties(propertytype);
  }, [propertytype, currentPage, accessToken, searchCity]);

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

      fetchProperties(propertytype);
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
        max_area: maxSquareFt,
      };

      try {
        const formData = new FormData();
        Object.entries(filters).forEach(([key, value]) => {
          if (value) formData.append(key, value);
        });

        formData.append("customer_id", accessToken);
        formData.append("city_name", searchCity);
        formData.append("page", currentPage);
        formData.append("page_size", itemsPerPage);

        const response = await axios.post(
          `${process.env.REACT_APP_API_URL}/cust_api/filter_property`,
          formData,
          {
            headers: { "Content-Type": "multipart/form-data" },
          },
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

  const [activeIndex, setActiveIndex] = useState(0);
  const images = [properties.cover_image, "image2_url", "image3_url"];

  // Auto-slide effect
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 2000); // 2000ms = 2 seconds for auto-slide

    return () => clearInterval(interval); // Cleanup on component unmount
  }, [images.length]);

  const openShareModal1 = (url, propertyId) => {
    setCurrentShareUrl(url);
    setActiveShareId(propertyId);
    setIsShareModalOpen(true);
  };

  const handleCloseShareModal = () => {
    setIsShareModalOpen(false);
    setActiveShareId(null);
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
    formData.append("user_id", accessToken);
    formData.append("property_id", propertyIds.join("|"));
    formData.append("property_name", propertyNames.join("|"));
    formData.append("property_category_type", propertyCategories.join("|"));
    formData.append("building_type", buildingType.join("|"));

    try {
      const response = await fetch(
        `${process.env.REACT_APP_API_URL}/cust_api/add_save_search_property`,
        {
          method: "POST",
          body: formData,
        },
      );

      const result = await response.json();

      if (response.ok) {
        toast.success("Search saved successfully!");
      } else {
        toast.error("Failed to save search.");
      }
    } catch (error) {
      toast.error("Something went wrong.");
    }
  };

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [currentPage]);

  return (
    <>
      <div className="flex flex-col p-1 space-y-4 sm:p-6 bg-rose-50 rounded-xl">
        {/* Search and Filter Section */}
        <div className="flex flex-col flex-wrap items-center justify-center gap-4 md:flex-row md:items-center">
          {/* Left Side - Search Input (Optional Placeholder) */}

          {/* Right Side Fields */}
          <div className="flex flex-wrap w-full gap-2 mt-2 md:w-auto">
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
                className="flex items-center justify-between w-full h-16 px-4 bg-white border-2 border-gray-300 rounded-md focus:outline-none hover:bg-gray-300"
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
                <option value="SemiFurnished">Semi-Furnished</option>
                <option value="UnFurnished">Unfurnished</option>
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
                className="flex items-center justify-between w-full h-16 p-2 bg-white border-2 border-gray-300 rounded-md focus:outline-none hover:bg-gray-300"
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
                    className="w-full p-2 mb-2 border-2 border-gray-300 rounded-md focus:outline-none"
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
                className="w-40 p-3 text-rose-700 my-border rounded-md hover:bg-gray-300 focus:outline-none"
              >
                {filtersApplied ? "Reset Filters" : "Apply Filter"}
              </button>
              <button
                className="w-40 p-3 my-border rounded-md hover:bg-gray-300 focus:outline-none"
                onClick={handleSaveSearch}
              >
                Save Search
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex flex-col p-1 space-y-4 sm:p-6 bg-rose-50 rounded-xl">
        <div className="flex-grow">
          <div className="flex flex-col bg-white border-white shadow-md sm:flex-row-reverse">
            <div
              className="z-10 flex-1 p-4 border-white no-scrollbar"
              style={{ scrollbarWidth: "none" }}
            >
              {/* Right: Properties */}
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-2">
                {properties.length > 0 ? (
                  properties
                    .filter(
                      (property) =>
                        property.latitude !== null &&
                        property.longitude !== null &&
                        !isNaN(property.latitude) &&
                        !isNaN(property.longitude),
                    )
                    .map((property) => (
                      <div
                        key={property._id}
                        className={`shadow-md rounded-2xl overflow-hidden block no-underline hover:no-underline ${
                          hoveredPropertyId === property._id
                            ? "bg-green-200"
                            : ""
                        }`}
                        onMouseEnter={() => setHoveredPropertyId(property._id)}
                        onMouseLeave={() => setHoveredPropertyId(null)}
                      >
                        <div className="relative" key={property._id}>
                          <Link
                            to={`/propertydetails/${property._id}`}
                            className="block overflow-hidden no-underline bg-white rounded-lg hover:no-underline"
                          >
                            {1 + (property?.property_images?.length || 0) >
                            1 ? (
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
                                  setActiveIndexes((prev) => ({
                                    ...prev,
                                    [property._id]: next,
                                  }))
                                }
                                initialSlide={activeIndexes[property._id] || 0}
                                customPaging={(i) => {
                                  const activeSlide =
                                    activeIndexes[property._id] || 0;
                                  const totalImages =
                                    1 +
                                    (property?.property_images?.length || 0);
                                  const isActive =
                                    i === activeSlide % totalImages;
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
                                  const totalImages =
                                    1 +
                                    (property?.property_images?.length || 0);
                                  const visibleDots = dots.slice(
                                    0,
                                    totalImages,
                                  );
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
                                    className="object-cover w-full h-48 rounded-t-2xl"
                                  />
                                </div>

                                {/* Other property images */}
                                {(property?.property_images || []).map(
                                  (imgObj) => (
                                    <div key={imgObj._id}>
                                      <img
                                        src={imgObj.image}
                                        alt="Property"
                                        className="object-cover w-full h-48 rounded-t-2xl"
                                      />
                                    </div>
                                  ),
                                )}
                              </Slider>
                            ) : (
                              // Just one image — no slider
                              <div>
                                <img
                                  src={property.cover_image}
                                  alt="Cover"
                                  className="object-cover w-full h-48 rounded-t-2xl"
                                />
                              </div>
                            )}
                          </Link>

                          {/* 10 Days NoWayBroker Tag (Top Left) */}
                          <span className="absolute px-2 py-1 text-xs font-normal text-white rounded-full top-2 left-2 bg-gray-800/60 backdrop-blur-sm">
                            {property.days_since_created} days on NoWayBroker
                          </span>

                          {/* Virtual Tour & Heart Icon (Top Right) */}
                          <div className="absolute flex items-center space-x-2 top-2 right-2">
                            {property.virtual_tour_availability === "Yes" && (
                              <span className="flex items-center gap-1 px-2 py-1 text-xs font-normal text-white rounded-full bg-gray-800/60 backdrop-blur-sm">
                                <PiCubeFocus className="text-sm text-white" />
                                Virtual Tour
                              </span>
                            )}
                            <button
                              className="bg-gray-800/60 backdrop-blur-sm p-1.5 rounded-full shadow"
                              onClick={(e) => {
                                if (!accessToken) {
                                  setIsLoginModalOpen(true);
                                  return;
                                }
                                e.preventDefault();
                                if (property.is_favorite) {
                                  removeFromFavorites(property.favorite_id);
                                } else {
                                  addToFavorites(property._id);
                                }
                              }}
                            >
                              <Heart
                                size={20}
                                stroke={property.is_favorite ? "none" : "white"}
                                color={
                                  property.is_favorite
                                    ? "red"
                                    : "rgba(75, 85, 99, 0.4) "
                                }
                                fill={
                                  property.is_favorite
                                    ? "red"
                                    : "rgba(75, 85, 99, 0.4) "
                                }
                                strokeWidth={2}
                              />
                            </button>
                          </div>

                          {/* FOR BUY / RENT / UNKNOWN Tag (Bottom Left) */}
                          <div className="absolute bottom-0 left-0">
                            <span
                              className={`text-white text-xs px-3 py-1 rounded-se-lg ${
                                property.property_category_type === "Buy"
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
                                <span className="px-3 py-1 text-xs text-white bg-yellow-500 rounded-ss-lg">
                                  FEATURED
                                </span>
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Property Description */}
                        <div className="p-1">
                          <div className="flex items-center justify-between">
                            <h3 className="text-xl font-semibold text-gray-800 truncate">
                              {property.property_name}
                            </h3>
                            <FontAwesomeIcon
                              icon={faShareNodes}
                              className="p-2 text-gray-500 bg-white rounded shadow cursor-pointer"
                              onClick={() =>
                                openShareModal1(
                                  `${window.location.origin}/propertydetails/${property._id}`,
                                  property._id,
                                )
                              }
                            />
                          </div>

                          {/* Property Details */}
                          <div className="flex flex-wrap items-center gap-4 mt-1 text-gray-700">
                            {/* Price */}
                            <div className="flex items-center gap-1 text-lg font-semibold">
                              <FaRupeeSign className="text-xl my-text" />
                              {property.property_category_type === "Rent" ? (
                                <span>
                                  {Number(property.rent) >= 10000000
                                    ? (Number(property.rent) / 10000000)
                                        .toFixed(1)
                                        .replace(/\.0$/, "") + " Cr"
                                    : Number(property.rent) >= 100000
                                      ? (Number(property.rent) / 100000)
                                          .toFixed(1)
                                          .replace(/\.0$/, "") + " L"
                                      : Number(property.rent) >= 1000
                                        ? (Number(property.rent) / 1000)
                                            .toFixed(1)
                                            .replace(/\.0$/, "") + " K"
                                        : property.rent || "N/A"}
                                  {property.rent_duration &&
                                  property.rent_duration !== "N/A"
                                    ? ` / ${property.rent_duration}`
                                    : ""}
                                </span>
                              ) : (
                                <span>
                                  {Number(property.property_price) >= 10000000
                                    ? (
                                        Number(property.property_price) /
                                        10000000
                                      )
                                        .toFixed(1)
                                        .replace(/\.0$/, "") + " Cr"
                                    : Number(property.property_price) >= 100000
                                      ? (
                                          Number(property.property_price) /
                                          100000
                                        )
                                          .toFixed(1)
                                          .replace(/\.0$/, "") + " L"
                                      : Number(property.property_price) >= 1000
                                        ? (
                                            Number(property.property_price) /
                                            1000
                                          )
                                            .toFixed(1)
                                            .replace(/\.0$/, "") + " K"
                                        : property.property_price || "N/A"}
                                </span>
                              )}
                            </div>

                            {/* BHK Type */}
                            {property.bhk_type && (
                              <div className="flex items-center gap-1">
                                <MdOutlineBedroomParent className="text-xl my-text" />
                                <p className="m-0 font-semibold">
                                  {property.bhk_type}
                                </p>
                              </div>
                            )}

                            {/* Area */}
                            {property.area_sq && (
                              <div className="flex items-center gap-1">
                                <BiArea className="text-xl my-text" />
                                <p className="m-0 font-semibold">
                                  {property.area_sq} sq ft
                                </p>
                              </div>
                            )}
                          </div>

                          {/* Furnished */}
                          {property.furnished_type && (
                            <div className="flex items-center mt-2">
                              <FontAwesomeIcon
                                icon={faChair}
                                className="mr-1 my-text"
                              />
                              <p className="m-0 font-semibold text-black">
                                {property.furnished_type}
                              </p>
                            </div>
                          )}

                          {/* Address */}
                          <p className="flex items-center gap-2 mt-1 text-sm font-bold text-gray-500 truncate">
                            <img
                              src="/image/address_icon.png" // replace with your actual icon path
                              alt="Location Icon"
                              className="object-contain w-4 h-4"
                            />
                            {property.address_area || "No Address Provided"}
                          </p>

                          {/* Owner Info */}
                         <div className="flex items-center justify-between mb-0 p-2">

  {/* LEFT SIDE - Owner */}
  <div className="flex flex-col items-center">

    <div className="p-2 rounded-full bg-slate-100">
      {property.property_owner_image ? (
        <img
          src={`${process.env.REACT_APP_API_URL}/media/${property.property_owner_image}`}
          alt="Owner"
          className="object-cover w-10 h-10 rounded-full"
        />
      ) : (
        <AiOutlineUser className="text-gray-600" size={30} />
      )}
    </div>

    <span className="text-sm font-semibold mt-1">
      {property.connect_to_name}
    </span>

    <span className="text-xs text-gray-500">
      {property.user_type}
    </span>

  </div>


  {/* RIGHT SIDE - Buttons */}
  <div className="flex items-center gap-2">

    {/* Contact */}
    <div
      className="flex items-center justify-center w-24 h-9 text-sm text-white rounded-lg cursor-pointer my-bg"
      onClick={() => {
        const token = sessionStorage.getItem("accessToken");

        if (!token) {
          setIsLoginModalOpen(true);
          return;
        }

        setSelectedProperty(property);
        setIsContactModalOpen(true);
      }}
    >
      Contact
    </div>

    {/* WhatsApp */}
    <a
      href={`https://wa.me/91${property.connect_to_no}?text=Hello, I am interested in your property`}
      target="_blank"
      rel="noopener noreferrer"
      onClick={(e) => e.stopPropagation()}
      className="flex items-center justify-center w-9 h-9 text-white bg-green-500 rounded-lg hover:bg-green-600"
    >
      <FaWhatsapp />
    </a>

    {/* Call */}
    <a
      href={`tel:${property.connect_to_no}`}
      onClick={(e) => e.stopPropagation()}
      className="flex items-center justify-center w-9 h-9 text-white bg-blue-500 rounded-lg hover:bg-blue-600"
    >
      <FaPhone />
    </a>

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
             {isContactModalOpen && (
  <ContactDetails
    onClose={() => setIsContactModalOpen(false)}
    fullName={selectedProperty?.connect_to_name}
    mobile={selectedProperty?.connect_to_no}
    userEmail={selectedProperty?.email}
  />
)}
              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex items-center justify-center gap-2 mt-4">
                  <button
                    onClick={() => handlePageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                    className={`w-8 h-8 flex items-center justify-center rounded-full border-2 border-gray-300 ${
                      currentPage === 1 ? "opacity-50 cursor-not-allowed" : ""
                    }`}
                  >
                    <MdOutlineNavigateBefore className="text-xl text-gray-700" />
                  </button>

                  {/* Render dynamic pagination numbers */}
                  {getPaginationRange().map((page, index) => (
                    <button
                      key={index}
                      onClick={() =>
                        page !== "..." ? handlePageChange(page) : null
                      }
                      className={`px-3 py-1 text-sm transition-colors ${
                        currentPage === page
                          ? "rounded-full my-border w-8 h-8 flex items-center justify-center font-normal"
                          : "text-gray-700"
                      }`}
                    >
                      {page}
                    </button>
                  ))}

                  <button
                    onClick={() => handlePageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className={`w-8 h-8 flex items-center justify-center rounded-full border-2 border-gray-300 ${
                      currentPage === totalPages
                        ? "opacity-50 cursor-not-allowed"
                        : ""
                    }`}
                  >
                    <MdOutlineNavigateNext className="text-xl text-gray-700" />
                  </button>
                </div>
              )}
            </div>

            {/* Left: Map */}
            <div className="flex sticky top-0 w-full sm:w-3/4 md:w-1/2 lg:w-[560px]] h-screen overflow-hidden bg-white rounded-lg">
              {loading ? (
                <p>Loading properties...</p>
              ) : (
                <MapContainer
                  center={
                    properties.length > 0
                      ? [properties[0].latitude, properties[0].longitude]
                      : [18.5204, 73.8567]
                  }
                  zoom={12}
                  scrollWheelZoom={false}
                  style={{ width: "100%", height: "100%" }}
                >
                  <TileLayer url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}" />
                  {properties
                    .filter(
                      (property) =>
                        property.latitude !== null &&
                        property.longitude !== null &&
                        !isNaN(property.latitude) &&
                        !isNaN(property.longitude),
                    )
                    .map((property, index) => (
                      <Marker
                        key={property._id}
                        position={[
                          parseFloat(property.latitude),
                          parseFloat(property.longitude),
                        ]}
                        icon={createCustomIcon(
                          property.property_price,
                          property._id === activePropertyId ||
                            property._id === hoveredPropertyId,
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
                              className="absolute z-10 top-2 right-2"
                              onClick={(e) => {
                                e.preventDefault(); // prevent Link click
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

                            {/* Slider Implementation */}
                            <div className="relative">
                              <img
                                src={
                                  propertyImages[currentIndex]?.image
                                    ? `${process.env.REACT_APP_API_URL}${propertyImages[currentIndex]?.image}`
                                    : `${property.cover_image}`
                                }
                                alt={`Property Image ${currentIndex + 1}`}
                                className="w-full h-[200px] object-cover"
                              />
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handlePrev();
                                }}
                                className="absolute p-1 transform -translate-y-1/2 bg-white rounded top-1/2 left-1 pe-2"
                              >
                                <b>&#x3008;</b>
                              </button>
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleNext();
                                }}
                                className="absolute p-1 transform -translate-y-1/2 bg-white rounded top-1/2 right-1 ps-2"
                              >
                                <b>&#x232A;</b>
                              </button>
                            </div>

                            {/* Property Info */}
                            <div className="px-2">
                              <div className="flex items-center justify-between text-lg font-semibold text-black">
                                <div className="flex items-center">
                                  <BiRupee className="mr-1 text-black bg-white" />
                                  <span>{property.property_price}</span>
                                </div>
                                <Link
                                  key={property._id}
                                  to={`/propertydetails/${property._id}`}
                                  className="block no-underline bg-white border-2 rounded-lg hover:no-underline"
                                >
                                  <button className="flex items-center text-white rounded-full btn btn-secondary">
                                    <b>
                                      <AiOutlineInfo />
                                    </b>
                                  </button>
                                </Link>
                              </div>
                              <div className="text-sm text-gray-600">
                                <p className="m-0">
                                  <strong>{property.bhk_type}</strong> |{" "}
                                  {property.city_name} | {property.area_sq} sq
                                  ft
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

            {isShareModalOpen && (
              <div className="absolute right-0 z-50">
                <ShareModal
                  currentShareUrl={currentShareUrl}
                  closeShareModal={handleCloseShareModal}
                  copyLink={() => {
                    const url = currentShareUrl;

                    if (navigator.clipboard && window.isSecureContext) {
                      navigator.clipboard
                        .writeText(url)
                        .then(() => {
                          alert("Link copied!");
                        })
                        .catch((err) => {
                          console.error("Clipboard API failed:", err);
                          fallbackCopyTextToClipboard(url);
                        });
                    } else {
                      fallbackCopyTextToClipboard(url);
                    }

                    function fallbackCopyTextToClipboard(text) {
                      const textArea = document.createElement("textarea");
                      textArea.value = text;
                      textArea.style.position = "fixed"; // avoid scroll jump
                      textArea.style.left = "-9999px";
                      document.body.appendChild(textArea);
                      textArea.focus();
                      textArea.select();

                      try {
                        const successful = document.execCommand("copy");
                        alert(successful ? "Link copied!" : "Copy failed");
                      } catch (err) {
                        console.error("Fallback copy failed:", err);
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

export default PropertyDashboard;
