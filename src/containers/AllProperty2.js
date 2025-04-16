import React, { useState, useEffect } from "react";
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
import { Link } from "react-router-dom";

const AllProperty = () => {
    const [squareFtDropdownOpen, setSquareFtDropdownOpen] = useState(false);
    const location = useLocation();
    const propertytype = location.state?.propertyType;
    const [properties, setProperties] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [search, setSearch] = useState("");
    const [propertyType, setPropertyType] = useState("");
    const [bhkType, setBhkType] = useState("");
    const [furnishedStatus, setFurnishedStatus] = useState("");
    const [minPrice, setMinPrice] = useState("");
    const [maxPrice, setMaxPrice] = useState("");
    const [minSquareFt, setMinSquareFt] = useState("");
    const [maxSquareFt, setMaxSquareFt] = useState("");
    const [filtersApplied, setFiltersApplied] = useState(false);
    const userId = sessionStorage.getItem("AccessToken");

    const [isFavorited, setIsFavorited] = useState(false);

    const [activePropertyId, setActivePropertyId] = useState(null);
    // const handlePropertyHover = (propertyId) => setActivePropertyId(propertyId);

    const toggleSquareFtDropdown = () => {
        setSquareFtDropdownOpen((prev) => !prev);
    };

    const [priceDropdownOpen, setPriceDropdownOpen] = useState(false);

    const togglePriceDropdown = () => {
        setPriceDropdownOpen((prev) => !prev);
    };

    const [currentIndex, setCurrentIndex] = useState(0);
    const [propertyImages, setPropertyImages] = useState([]); // Dynamic images

    const fetchPropertyImages = async (propertyId) => {
        try {
            const formData = new FormData();
            formData.append("property_id", propertyId); // Add propertyId to formData

            const response = await axios.post(
                `${process.env.REACT_APP_API_URL}/cust_api/get_property_images`,
                formData,
                { headers: { "Content-Type": "multipart/form-data" } }
            );

            if (response.data.status === 1) {
                setPropertyImages(response.data.data);
                // console.log("Fetched images:", response.data.data); // Check if the images are fetched
                setCurrentIndex(0); // Start from the first image
            } else {
                // console.error("No images found for the property.");
            }
        } catch (error) {
            // console.error("Error fetching property images:", error);
        }
    };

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
        background: lightgray;
        color: black;
        padding: 8px 12px;
        border-radius: 8px;
        font-weight: bold;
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
    }, []);


    const fetchProperties = async () => {
        try {

            const response = await axios.post(
                `${process.env.REACT_APP_API_URL}/cust_api/get_featured_property`,
                {
                    // user_id: userId, // Use the dynamically set key here
                }
            );

            if (response.status === 200 && response.data.status === 1) {
                setProperties(response.data.data); // Storing the fetched properties
            } else {
                setError("No properties available");
            }
        } catch (error) {
            setError("Failed to load properties.");
            // console.error("Error fetching properties:", error);
        } finally {
            setLoading(false);
        }
    };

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
            className: `custom-marker ${isActive ? "active" : ""}`, // Add 'active' class dynamically
            html: `
        <div class="marker-wrapper">
          <div class="price-tooltip">
            ${formatPrice(price)} <!-- Formatted Price -->
            <div class="pointer"></div>
          </div>
        </div>
      `,
            iconSize: [50, 60],
            iconAnchor: [25, 60], // Anchor tooltip above the marker
        });

    // Handle button click
    const handleButtonClick = async () => {

        setError(null);
        setProperties([]);
        // Add async here
        if (filtersApplied) {
            setSearch("");
            setPropertyType("");
            setBhkType("");
            setFurnishedStatus("");
            setMinPrice("");
            setMaxPrice("");
            setMinSquareFt("");
            setMaxSquareFt("");

            fetchProperties();
            // console.log("Resetting filters...");

        } else {

            const filters = {
                area: search,
                property_category_type: propertyType,
                bhk_type: bhkType,
                furnished_type: furnishedStatus,
                mark_as_featured: "Yes",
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

                const response = await axios.post(
                    `${process.env.REACT_APP_API_URL}/cust_api/filter_property`,
                    formData,
                    {
                        headers: { "Content-Type": "multipart/form-data" },
                    }
                );

                // console.log("Filter response:", response.data); 

                if (response.status === 200 && response.data.status === 1) {
                    setProperties(response.data.data); // Update properties
                } else {

                    setProperties([]); // Clear map if no results
                }
            } catch (error) {
                // console.error("Error applying filters:", error);
                setError("Failed to apply filters.");
            }
            // console.log("Applying filters...");
        }

        setFiltersApplied(!filtersApplied); // Toggle the state
    };

    const toggleFavorite = async (propertyId) => {
        if (!userId) {
            alert("Please log in to save properties to your favorites.");
            return;
        }

        const data = { user_id: userId, property_id: propertyId };

        try {
            if (!isFavorited) {
                await axios.post(
                    `${process.env.REACT_APP_API_URL}/cust_api/add_to_favorite`,
                    data
                );
                setIsFavorited(true); // Set heart to filled state
                alert("Property has been saved to your favorites!");
            } else {
                await axios.post(
                    `${process.env.REACT_APP_API_URL}/cust_api/remove_from_favorite`,
                    data
                );
                setIsFavorited(false); // Set heart to unfilled state
                alert("Property has been removed from your favorites!");
            }
        } catch (error) {
            // console.error("Error toggling favorite status:", error);
            alert("Failed to update the property. Please try again.");
        }
    };


    return (
        <div className="flex flex-col p-3 sm:p-6 bg-gray-100 rounded-xl space-y-4">
            {/* Search and Filter Section */}
            <div className="flex items-center justify-between flex-wrap gap-4 md:gap-6 lg:gap-8">
                {/* Search Input - Left Side */}
                <div className="relative flex-1 w-full md:w-1/2">
                    {/* Input Field */}
                    <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Enter area or address..."
                        className="w-full p-1.5 pl-6 pr-10 border-2 border-gray-300 rounded-md  focus:outline-none hover:bg-gray-300"
                    />

                    {/* Inline SVG Search Icon */}
                    <div
                        className="absolute right-3 top-3 w-6 h-6 text-gray-500"
                    // Handle redirection on click
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={2}
                            className="w-6 h-6"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M21 21l-4.35-4.35M9.5 15a5.5 5.5 0 110-11 5.5 5.5 0 010 11z"
                            />
                        </svg>
                    </div>
                </div>

                {/* Right Side Fields */}
                <div className="flex flex-wrap gap-3 md:gap-4 lg:gap-6 w-full md:w-auto md:flex-row flex-col">
                    {/* Property Type Dropdown */}
                    <div className="w-full sm:w-1/2 md:w-auto">
                        <select
                            value={propertyType}
                            onChange={(e) => setPropertyType(e.target.value)}
                            className="w-full p-2 border-2 border-gray-300 rounded-md focus:outline-none hover:bg-gray-300"
                        >
                            <option value="">Select Property Type</option>
                            <option value="Apartment">Apartment</option>
                            <option value="Villa">Villa</option>
                            <option value="Commercial">Commercial</option>
                            <option value="Residential">Residential</option>
                        </select>
                    </div>

                    {/* BHK Type Dropdown */}
                    <div className="w-full sm:w-1/2 md:w-auto">
                        <select
                            value={bhkType}
                            onChange={(e) => setBhkType(e.target.value)}
                            className="w-full p-2 border-2 border-gray-300 rounded-md  focus:outline-none hover:bg-gray-300"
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

                    {/* Furnished Status Dropdown */}
                    <div className="w-full sm:w-1/2 md:w-auto">
                        <select
                            value={furnishedStatus}
                            onChange={(e) => setFurnishedStatus(e.target.value)}
                            className="w-full p-2 border-2 border-gray-300 rounded-md focus:outline-none hover:bg-gray-300"
                        >
                            <option value="">Select Furnished Status</option>
                            <option value="Furnished">Furnished</option>
                            <option value="Semi-Furnished">Semi-Furnished</option>
                            <option value="Unfurnished">Unfurnished</option>
                        </select>
                    </div>

                    {/* Price Range Button */}
                    <div className="w-full sm:w-1/2 md:w-auto relative">
                        <button
                            onClick={togglePriceDropdown}
                            className="w-full sm:w-auto p-1.5 border-2 border-gray-300 rounded-md  focus:outline-none hover:bg-gray-300"
                        >
                            Price Range
                        </button>
                        {priceDropdownOpen && (
                            <div className="absolute right-0 mt-2 p-2 bg-white border-2 border-gray-300 rounded-md z-10">
                                <label className="text-sm text-gray-600">Min Price</label>
                                <input
                                    type="number"
                                    value={minPrice}
                                    onChange={(e) => setMinPrice(e.target.value)}
                                    className="p-2 border-2 border-gray-300 rounded-md shadow-md focus:outline-none"
                                    placeholder="Min"
                                />
                                <label className="text-sm text-gray-600">Max Price</label>
                                <input
                                    type="number"
                                    value={maxPrice}
                                    onChange={(e) => setMaxPrice(e.target.value)}
                                    className="p-2 border-2 border-gray-300 rounded-md shadow-md focus:outline-none"
                                    placeholder="Max"
                                />
                            </div>
                        )}
                    </div>

                    {/* Sq. Ft Range Button */}
                    <div className="w-full sm:w-1/2 md:w-auto relative">
                        <button
                            onClick={toggleSquareFtDropdown}
                            className="w-full sm:w-auto p-1.5 border-2 border-gray-300 rounded-md  focus:outline-none hover:bg-gray-300"
                        >
                            Sq. Ft Range
                        </button>
                        {squareFtDropdownOpen && (
                            <div className="absolute right-0 mt-2 p-2 bg-white border-2 border-gray-300 rounded-md  z-10">
                                <label className="text-sm text-gray-600">Min Sq. Ft</label>
                                <input
                                    type="number"
                                    value={minSquareFt}
                                    onChange={(e) => setMinSquareFt(e.target.value)}
                                    className="p-2 border-2 border-gray-300 rounded-md shadow-md focus:outline-none"
                                    placeholder="Min"
                                />
                                <label className="text-sm text-gray-600">Max Sq. Ft</label>
                                <input
                                    type="number"
                                    value={maxSquareFt}
                                    onChange={(e) => setMaxSquareFt(e.target.value)}
                                    className="p-2 border-2 border-gray-300 rounded-md shadow-md focus:outline-none"
                                    placeholder="Max"
                                />
                            </div>
                        )}
                    </div>

                    {/* Apply Filters Button */}
                    <div className="w-full sm:w-auto">
                        <button
                            onClick={handleButtonClick}
                            className="w-full sm:w-auto p-2 bg-gray-300 text-black rounded-md hover:bg-gray-700 focus:outline-none"
                        >
                            {filtersApplied ? "Reset Filters" : "Apply Filters"}
                        </button>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="flex flex-col sm:flex-row-reverse gap-4 border-t border-gray-400 ">
                {/* Right: Properties */}
                <div className="flex-1 p-4 overflow-y-auto h-[530px] sm:max-h-[85vh] border-b border-l border-gray-300">
                    <h2 className="text-2xl font-bold text-gray-800 mb-6">Properties</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 gap-6">
                        {properties.length > 0 ? (
                            properties.map((property, index) =>
                                <Link
                                    key={property._id} // Use the unique property ID
                                    to={`/propertydetails/${property._id}`} // Link to the individual property page
                                    className="border-2 rounded-lg overflow-hidden block no-underline hover:no-underline"
                                    onMouseEnter={() => setActivePropertyId(property._id)} // Update hovered property
                                    onMouseLeave={() => setActivePropertyId(null)} // Clear hovered property
                                >
                                    {/* Property Image with Featured Tag */}
                                    <div className="relative">
                                        <img
                                            src={property.cover_image} // Use the cover image from the API response
                                            alt={property.property_name}
                                            className="w-full h-48 object-cover rounded-t-lg"
                                        />
                                        {/* Featured Tag (Top Right Corner) */}
                                        {property.mark_as_featured === "Yes" && (
                                            <span className="absolute top-2 right-2 bg-rose-500 text-white text-xs font-bold py-1 px-2 rounded-full">
                                                Featured
                                            </span>
                                        )}

                                        {property.category_price_type && (
                                            <span className="absolute top-2 left-2 bg-blue-500 text-white text-xs font-bold py-1 px-2 rounded-full">
                                                For {property.category_price_type}
                                            </span>
                                        )}
                                    </div>

                                    {/* Property Description */}
                                    <div className="p-4">
                                        <h5 className="text-lg font-semibold text-gray-700 m-0 flex items-center">
                                            &#8377; {property.property_price} {/* Display the price */}
                                        </h5>
                                        {/* Align Location and Price in a Single Row */}
                                        <div className="flex text-gray-600 justify-between">
                                            {property.bhk_type && (
                                                <p className="m-0">
                                                    <b>{property.bhk_type}</b>
                                                </p>
                                            )}

                                            {property.bhk_type && property.city_name && <span>|</span>}

                                            {property.city_name && (
                                                <p className="m-0">{property.city_name}</p>
                                            )}

                                            {(property.city_name || property.bhk_type) && property.area_sq && <span>|</span>}

                                            {property.area_sq && (
                                                <p className="m-0">
                                                    <b>{property.area_sq}</b> sq ft
                                                </p>
                                            )}
                                        </div>

                                        {/* Address Below in Full Width */}
                                        <p className="text-gray-600 m-0 truncate">
                                            Address: <b>{property.address}</b>
                                        </p>
                                        <p className="text-gray-600 text-sm m-0 truncate">
                                            Desc: {property.property_description}
                                        </p>
                                    </div>
                                </Link>
                            )
                        ) : (
                            <div className="text-center text-gray-600">
                                <p>No properties available at the moment.</p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Left: Map */}
                <div className="w-full sm:w-1/2 h-[500px] sm:h-[530px] overflow-hidden rounded-lg shadow-md">
                    {loading ? (
                        <p>Loading properties...</p>
                    ) : (
                        <MapContainer
                            center={
                                properties.length > 0
                                    ? [properties[0].latitude, properties[0].longitude] // Center the map on the first property
                                    : [18.5204, 73.8567] // Default map center (Pune) when no properties are present
                            } // Default map center (Pune)
                            zoom={12}
                            scrollWheelZoom={false}
                            style={{ width: "100%", height: "100%" }}
                        >
                            <TileLayer url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}" />
                            {properties.map((property, index) => (
                                <Marker
                                    key={property._id}
                                    position={[property.latitude, property.longitude]}
                                    icon={createCustomIcon(property.property_price, property._id === activePropertyId)}
                                    eventHandlers={{
                                        click: (e) => {
                                            e.target.openPopup(); // Open the popup when the marker is clicked
                                            fetchPropertyImages(property._id); // Fetch property images for the clicked marker
                                        }, // Open popup on marker click
                                    }}
                                >
                                    <Popup>
                                        <div className="w-[300px] relative">
                                            {/* Heart Button */}
                                            <button
                                                className="leaflet-popup-heart-button"
                                                onClick={(e) => {
                                                    e.stopPropagation(); // Prevent popup from closing
                                                    toggleFavorite(property._id); // Call the toggle function
                                                }}
                                            >
                                                {isFavorited ? <FaHeart /> : <FaRegHeart />}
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
                                                    style={{ width: "100%", height: "200px" }}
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
                                                <div className="flex items-center justify-between text-lg font-semibold text-gray-700">
                                                    {/* Price Information */}
                                                    <div className="flex items-center">
                                                        <BiRupee className="text-gray-700 mr-1" />
                                                        <span>{property.property_price}</span>
                                                    </div>

                                                    <Link
                                                        key={property._id} // Use the unique property ID
                                                        to={`/propertydetails/${property._id}`} // Link to the individual property page
                                                        className="border-2 rounded-lg overflow-hidden block no-underline hover:no-underline"
                                                    >
                                                        {/* Info Button */}
                                                        <button className="flex items-center text-white rounded-full btn btn-secondary">
                                                            <b><AiOutlineInfo /></b>
                                                        </button>
                                                    </Link>
                                                </div>
                                                <div className="text-gray-600 text-sm">
                                                    <p className="m-0">
                                                        <strong>{property.bhk_type}</strong> |{" "}
                                                        {property.city_name} | {property.area_sq} sq ft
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
            </div>
        </div>
    );
};

export default AllProperty;