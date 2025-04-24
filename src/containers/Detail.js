import { React, useState, useRef, useEffect } from "react";
import { FaBed, FaBath, FaRupeeSign } from "react-icons/fa";
import { MdLocationOn } from "react-icons/md";
import { FiShare2, FiHeart } from "react-icons/fi";
import { FaHome } from "react-icons/fa";
import { IoMdBed } from "react-icons/io";
import { BiArea } from "react-icons/bi";
import { MdOutlineLocationOn } from "react-icons/md";
import { GoArrowLeft, GoArrowRight } from "react-icons/go";
import { FaHeart } from "react-icons/fa";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { FaUser } from "react-icons/fa";
import { faVideo } from "@fortawesome/free-solid-svg-icons";
import { AiOutlineGlobal } from "react-icons/ai";
import { FaRulerCombined } from "react-icons/fa";
import { faChair } from "@fortawesome/free-solid-svg-icons";
import { MdOutlineBedroomParent } from 'react-icons/md';
import { AiOutlineUser } from 'react-icons/ai';
import { PiShareNetworkLight } from "react-icons/pi";
import axios from "axios";
import { Link } from "react-router-dom";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "../styles/RecommendedProperties.css";
import { BsHouseDoorFill, BsArrowsFullscreen } from "react-icons/bs";
import { faShareNodes } from "@fortawesome/free-solid-svg-icons";
import { CiHeart } from "react-icons/ci";
import { PiCubeFocus } from "react-icons/pi";


const defaultImage = "/image/appstore.png";

const Detail = () => {
  const [showAllImages, setShowAllImages] = useState(false);
  const [savedProperties, setSavedProperties] = useState([]);
  const [properties, setProperties] = useState([]);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const sliderRef = useRef(null);
  const [currentShareUrl1, setcurrentShareUrl1] = useState("");

  useEffect(() => {
    const userId = sessionStorage.getItem("AccessToken");
    if (userId) {
      setIsLoggedIn(true);
      fetchSavedProperties(userId);
    } else {
      setIsLoggedIn(false);
    }
  }, []);

  const fetchSavedProperties = async () => {
    const userId = sessionStorage.getItem("AccessToken");
    try {
      const response = await axios.post(
        `${process.env.REACT_APP_API_URL}/cust_api/get_favorite_properties`,
        { user_id: userId }
      );
      if (response.data.status === 1 && Array.isArray(response.data.data)) {
        const savedIds = response.data.data.map((prop) => prop._id);
        setSavedProperties(savedIds);
      } else {
        setSavedProperties([]);
        console.error("No saved properties found.");
      }
    } catch (error) {
      console.error("Error fetching saved properties:", error);
    }
  };

  useEffect(() => {
    const fetchRecommendedProperties = async () => {
      try {
        const response = await axios.post(
          `${process.env.REACT_APP_API_URL}/cust_api/get_featured_property`,
          {}
        );
        if (response.data.status === 1 && Array.isArray(response.data.data)) {
          setProperties(response.data.data);
        } else {
          setProperties([]);
        }
      } catch (error) {
        console.error("Error fetching recommended properties:", error);
      }
    };
    fetchRecommendedProperties();
  }, []);

  const toggleSaveProperty = async (propertyId) => {
    if (savedProperties.includes(propertyId)) {
      await removeFromFavorites(propertyId);
      setSavedProperties(savedProperties.filter((id) => id !== propertyId));
    } else {
      await addToFavorites(propertyId);
      setSavedProperties([...savedProperties, propertyId]);
    }
  };

  const addToFavorites = async (propertyId) => {
    const userId = sessionStorage.getItem("AccessToken");
    if (!userId) {
      alert("Please log in to save properties to your favorites.");
      return;
    }
    const data = { user_id: userId, property_id: propertyId };
    try {
      await axios.post(
        `${process.env.REACT_APP_API_URL}/cust_api/add_to_favorite`,
        data
      );
      alert("Property has been saved to your favorites!");
    } catch (error) {
      console.error("Error adding property to favorites:", error);
      alert("Failed to save the property. Please try again.");
    }
  };

  const removeFromFavorites = async (propertyId) => {
    const userId = sessionStorage.getItem("AccessToken");
    if (!userId) {
      alert("Please log in to remove properties from your favorites.");
      return;
    }
    const data = { user_id: userId, property_id: propertyId };
    try {
      await axios.post(
        `${process.env.REACT_APP_API_URL}/cust_api/remove_from_favorite`,
        data
      );
      alert("Property has been removed from your favorites.");
    } catch (error) {
      console.error("Error removing property from favorites:", error);
      alert("Failed to remove the property. Please try again.");
    }
  };

  const handleBookmarkClick = (propertyId) => {
    if (isLoggedIn) {
      toggleSaveProperty(propertyId);
    } else {
      alert("Please log in to save properties to your favorites.");
    }
  };

  const settings = {
    infinite: true,
    speed: 500,
    slidesToShow: 3.05,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    arrows: false,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
          infinite: true,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          infinite: true,
        },
      },
    ],
  };

  const openShareModal1 = (url) => {
    setcurrentShareUrl1(url);
    const modal = document.getElementById("shareModal1");
    if (modal) {
      modal.style.display = "block";
    }
  };

  const formatPrice = (price) => {
    if (!price) return "";
    if (price >= 10000000) {
      return (price / 10000000).toFixed(1) + " Cr";
    } else if (price >= 100000) {
      return (price / 100000).toFixed(1) + " L";
    } else if (price >= 1000) {
      return (price / 1000).toFixed(1) + " K";
    } else {
      return price;
    }
  };


  const allAmenities = [
    "Air Conditioning",
    "Lawn",
    "Refrigerator",
    "Dryer",
    "Microwave",
    "Swimming Pool",
    "Gym",
    "Outdoor Shower",
    "TV Cable",
    "Washer",
    "Parking",
    "Security",
    "Balcony",
    "WiFi",
    "Elevator",
    "Fireplace",
    "Spa",
    "Jacuzzi",
    "CCTV",
  ];

  const [showAll, setShowAll] = useState(false);
  const visibleAmenities = showAll ? allAmenities : allAmenities.slice(0, 8);




  return (
    <>
      <div className="max-w-full px-4 sm:px-16 mx-auto">
        {/* Property Details Section */}
        <div className="bg-purple-50 shadow-sm rounded-lg p-2 mb-4 w-full h-auto relative">
          <div className="absolute top-4 right-4 flex items-center space-x-4">
            <p className="text-3xl font-bold text-purple-600 flex mt-5 items-center">
              <FaRupeeSign className="mr-2" /> 84.5 Lacs
            </p>
          </div>
          <h2 className="text-3xl font-normal ml-6 mt-2">2 BHK 880 Sq-ft Flat For Sale</h2>
          <p className="text-xl text-gray-700 font-bold ml-6">Andheri West, Mumbai</p>
          <div className="flex items-center space-x-8 mt-6 ml-5">
            <div className="flex items-center space-x-2">
              <FaBed className="text-purple-600 text-2xl" />
              <span className="text-lg font-bold">2 BHK</span>
            </div>
            <div className="flex items-center space-x-2">
              <FaRulerCombined className="text-purple-600 text-2xl" />
              <span className="text-lg font-bold">1550 sqft</span>
            </div>
            <div className="flex items-center space-x-2 ">
              <FaBath className="text-purple-600 text-2xl" />
              <span className="text-lg font-bold">2 Bathroom</span>
            </div>
          </div>
          <div className="flex justify-end mt-6 space-x-4">
            <button className="bg-white border text-purple-600 px-6 py-2 rounded-lg text-lg flex items-center gap-2">
              <PiCubeFocus size={20} />
              Virtual Tour
            </button>
            <button className="bg-purple-600 text-white px-6 py-2 rounded-lg text-lg">
              Contact Details
            </button>
            <div className="w-10 h-10 bg-white flex items-center justify-center rounded-md cursor-pointer">
              <FiHeart className="text-gray-600 text-2xl" />
            </div>
            <div className="w-10 h-10 bg-white flex items-center justify-center rounded-md cursor-pointer">
              <FiShare2 className="text-gray-600 text-2xl" />
            </div>
          </div>
        </div>

        {/* Image Section & Contact Form */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-2 h-auto md:h-[550px]">
          {/* Left Side Image Section */}
          <div className="col-span-2 grid grid-cols-1 md:grid-cols-1 gap-1">
            {/* Image Section */}
            <div className="flex flex-col md:flex-row gap-2 mt-6">
              {/* Left Side - Main Image (60%) */}
              <div className="md:basis-[60%]">
                <img
                  src="/image/bgbg1.jpg"
                  alt="Living Room"
                  className="rounded-2xl w-full h-48 md:h-[400px] object-cover"
                />
              </div>

              {/* Right Side - Small Images (40%) */}
              <div className="md:basis-[40%] flex flex-col justify-start gap-2 px-2">
                {/* First Small Image */}
                <img
                  src="/image/bgbg2.jpg"
                  alt="Room"
                  className="rounded-2xl w-full h-50 object-cover"
                />

                {/* View All Section */}
                <div className="relative cursor-pointer" onClick={() => setShowAllImages(true)}>
                  <img
                    src="/image/bgbg1.jpg"
                    alt="Room"
                    className="rounded-2xl w-full h-48 object-cover"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50 text-white text-xl font-semibold rounded-2xl">
                    +10 View All
                  </div>
                </div>
              </div>
            </div>


            {/* Add the Overview Component Below */}
            <div className="bg-white shadow-sm rounded-lg w-full p-4">
              <h3 className="text-3xl font-semibold mb-4">Overview</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-2 text-[18px]">
                {[
                  ["Area (sq ft)", "600 sqft"],
                  ["Status", "Ready to Move"],
                  ["Developer", "Lak and Hanware Realty LLP"],
                  ["Additional Rooms", "1 Store Room"],
                  ["Project", "The Residency"],
                  ["Facing", "East"],
                  ["Floor", "12 (Out of 20 Floors)"],
                  ["Lifts", "2"],
                  ["Transaction Type", "Resale"]
                ].map(([key, value], index) => (
                  <div key={index} className="flex justify-start p-2 border-gray-200">
                    <span className="text-gray-500 w-1/2">{key}</span>
                    <span>{value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* More Details Section */}
            <div className="bg-white shadow-sm mt-4 rounded-lg p-2 w-full">
              <h3 className="text-3xl font-semibold ml-4">More Details</h3>
              <div className="grid grid-cols-1 gap-4 mt-4 text-[18px] text-black ml-6">
                <p><span className="text-gray-500">Price:</span> <span className="ml-28">₹1.95 Cr | ₹9,75,000 |</span> Registration Charges ₹5,000 Monthly</p>
                <p><span className="text-gray-500">Booking Amount:</span> <span className="ml-6">₹2 Lac</span></p>
                <p><span className="text-gray-500">RERA ID:</span> <span className="ml-24">P51800004331</span></p>
                <p><span className="text-gray-500">Address:</span><span className="ml-24">SV Road, Andheri West, Mumbai - Western Mumbai, Maharashtra, 400064</span></p>
                <p><span className="text-gray-500">Landmarks:</span> <span className="ml-20">DN Nagar Metro Station</span></p>
                <p><span className="text-gray-500">Furnishing:</span>  <span className="ml-20">Unfurnished</span></p>
                <p><span className="text-gray-500">Flooring:</span>  <span className="ml-24">Wooden, Marble, Granite</span></p>
              </div>
            </div>


            {/* Amenities Section */}
            <div className="bg-white shadow-sm mt-4 rounded-lg p-3 w-full">
              <h3 className="text-lm font-semibold ml-4">Amenities</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-1 mt-4 ml-4 text-[18px]">
                {visibleAmenities.map((amenity, index) => (
                  <p key={index} className="flex items-center">
                    <span className="mr-2">•</span> {amenity}
                  </p>
                ))}
              </div>
              {!showAll && allAmenities.length > 8 && (
                <p
                  className=" font-bold text-purple-500 ml-4 mt-2 cursor-pointer"
                  onClick={() => setShowAll(true)}
                >
                  +{allAmenities.length - 8} More
                </p>
              )}
            </div>


            {/* About Property Section */}
            <div className="bg-white shadow-sm mt-4 rounded-2xl p-3 h-auto md:h-[250px] w-full">
              <h2 className="text-ml font-bold text-gray-700 justify-center ml-4">About property</h2>
              <p className="mt-3 text-gray-700 justify-center ml-4 text-[18px]">
                Welcome to 1940 N Highland Ave #2, a spacious 2-bedroom,
                2-bathroom condo offering 1,220 sq ft of trendy living in
                the heart of Hollywood. Don’t miss out on this opportunity to live in a
                vibrant community while enjoying the comforts of home at{" "}
                1940 N Highland Ave #2!
              </p>
            </div>

            {/* Location Section with Map */}
            <div className="bg-white shadow-sm mt-4 rounded-2xl p-3 h-auto md:h-[600px] w-full">
              <h2 className="text-3xl font-bold text-gray-900 ml-4">Location</h2>
              <div className="mt-4 overflow-hidden rounded-lg">
                <iframe
                  className="w-full h-48 md:h-[450px] rounded-2xl"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3151.8354345090935!2d-122.41941568468179!3d37.7749295797586!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8085809c5b5aaf0d%3A0x4a0b3e62c29d5df!2sHollywood!5e0!3m2!1sen!2sus!4v1633075963435!5m2!1sen!2sus"
                  allowFullScreen
                  loading="lazy"
                ></iframe>
              </div>
            </div>
          </div>
          {/* Right Side Contact Form with Increased Height */}
          <div className="flex flex-col pt-4">
            <div className="bg-white shadow-lg rounded-2xl p-4 justify-center sticky top-0">
              <h3 className="text-xl font-semibold">Contact Details</h3>
              <div className="flex items-center space-x-6 my-6 border-b-2 border-black">
                <img src="/image/dev1.avif" alt="Agent" className="w-16 h-16 rounded-full" />
                <span className="text-lg font-semibold">Augusta Silva</span>
              </div>
              <form>
                <input type="text" placeholder="Name" className="w-full border p-3 rounded-md mb-3 text-lg" />
                <input type="text" placeholder="Phone Number" className="w-full border p-3 rounded-md mb-3 text-lg" />
                <textarea placeholder="Message" className="w-full border p-3 rounded-md mb-3 py-4 text-lg"></textarea>
                <button className="w-full bg-purple-600 text-white py-3 rounded-lg text-lg mb-3">Send an Enquiry</button>
              </form>
            </div>
          </div>
        </div>

        {/* Modal for Viewing All Images */}
        {showAllImages && (
          <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center">
            <div className="bg-white p-6 rounded-lg w-[80%] h-[80%] overflow-auto">
              <button className="absolute top-4 right-4 text-white text-3xl" onClick={() => setShowAllImages(false)}>×</button>
              <h2 className="text-2xl font-semibold mb-4">Gallery</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
                {[...Array(10)].map((_, i) => (
                  <img key={i} src={`/image/bgbg${(i % 3) + 1}.jpg`} alt="Room" className="w-full h-48 object-cover rounded-lg" />
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Exclusive Recommended Section */}
        <div className="w-full sm:px-6 lg:px-4">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pt-3 mb-3 px-4">
            <div className="flex flex-col">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-2 tracking-wide">
                Exclusive Recommended
              </h2>
              <p className="text-gray-500">Go from browsing to buying</p>
            </div>

            <div className="flex items-center space-x-3 sm:space-x-5 mt-4 sm:mt-0">
              <button className="bg-white text-purple-700 border-2 border-purple-700 py-2 px-4 sm:px-6 text-sm rounded-lg">
                View All Properties
              </button>

              <button
                className="bg-white text-gray-700 rounded-full text-lg sm:text-2xl font-semibold p-2 shadow-md hover:shadow-lg"
                onClick={() => sliderRef.current.slickPrev()}
              >
                <GoArrowLeft className="text-black text-3xl" />
              </button>

              <button
                className="bg-white text-gray-700 rounded-full text-lg sm:text-2xl font-semibold p-2 shadow-md hover:shadow-lg"
                onClick={() => sliderRef.current.slickNext()}
              >
                <GoArrowRight className="text-black text-3xl" />
              </button>
            </div>
          </div>

          {properties.length > 0 ? (
            <Slider {...settings} className="slider-container" ref={sliderRef}>
              {properties.map((property) => (
                <div
                  key={property._id}
                  className="p-2 box-border"
                  style={{
                    width: "calc(100% / 3.05)",
                    flex: "0 0 calc(100% / 3.05)",
                  }}
                >
                  <div className="rounded-2xl bg-slate-100 overflow-hidden shadow h-full">
                    <Link
                      key={property._id}
                      to={`/propertydetails/${property._id}`}
                      className="shadow-md rounded-2xl overflow-hidden block no-underline hover:no-underline"
                    >
                      {/* Property Image with Featured Tag */}
                      <div className="relative">
                        <img
                          src={property.cover_image}
                          alt="Property Image"
                          className="w-full h-48 object-cover rounded-t-2xl"
                        />

                        {/* 10 Days Houza Tag (Top Left) */}
                        <span className="absolute top-2 left-2 bg-gray-800/60 backdrop-blur-sm text-white text-xs font-normal py-1 px-2 rounded-full">
                          10 Days Houza
                        </span>

                        {/* Virtual Tour & Heart Icon (Top Right) */}
                        <div className="absolute top-2 right-2 flex items-center space-x-2">
                          <span className="bg-gray-800/60 backdrop-blur-sm text-white text-xs font-normal py-1 px-2 rounded-full flex items-center gap-1">
                            <PiCubeFocus className="text-white text-sm" />
                            Virtual Tour
                          </span>
                          <button className="bg-gray-800/60 backdrop-blur-sm text-white text-xs font-normal bg-opacity-50 rounded-full p-1">
                            ❤️
                          </button>
                        </div>

                        {/* FOR BUY & FEATURED Tags (Bottom of the Image) */}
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

                        {/* Dots Navigation (Bottom Center) */}
                        <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex space-x-1">
                          <span className="w-2 h-2 bg-white rounded-full"></span>
                          <span className="w-2 h-2 bg-gray-400 rounded-full"></span>
                          <span className="w-2 h-2 bg-gray-400 rounded-full"></span>
                          <span className="w-2 h-2 bg-gray-400 rounded-full"></span>
                        </div>
                      </div>

                      {/* Property Description */}
                      <div className="p-1">
                        {/* Property Name & Share Button */}
                        <div className="flex justify-between items-center">
                          <h3 className="text-xl font-semibold text-gray-800 truncate">
                            {property.property_name}
                          </h3>
                          <PiShareNetworkLight className="text-gray-500 bg-white p-2 rounded shadow cursor-pointer" size={32} />
                        </div>

                        {/* Property Details (Only 3 elements on top) */}
                        <div className="flex flex-wrap items-center text-gray-700 mt-1 gap-4">
                          {/* Price */}
                          <div className="flex items-center gap-1 text-lg font-semibold">
                            <FaRupeeSign className="text-purple-600 text-xl" />
                            <span>{property.property_price}</span>
                          </div>

                          {/* BHK Type */}
                          {property.bhk_type && (
                            <div className="flex items-center gap-1">
                              <MdOutlineBedroomParent className="text-purple-600 text-xl" />
                              <p className="m-0 font-semibold">{property.bhk_type}</p>
                            </div>
                          )}

                          {/* Area in Sq Ft */}
                          {property.area_sq && (
                            <div className="flex items-center gap-1">
                              <BiArea className="text-purple-600 text-xl" />
                              <p className="m-0 font-semibold">{property.area_sq} sq ft</p>
                            </div>
                          )}
                        </div>

                        {/* Furnished/Semi-Furnished - Moved Below */}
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

                        {/* Description */}
                        <p className="text-gray-600 text-sm truncate mt-2">
                          {property.property_description}
                        </p>

                        {/* Owner Section */}
                        <div className="flex items-center text-gray-700">
                          {/* User Icon */}
                          <div className="bg-blue-100 rounded-full p-1 ml-2">
                            <AiOutlineUser className="text-gray-600 text-xl" />
                          </div>

                          {/* Owner Info */}
                          <div className="flex flex-col ml-3">
                            <span className="text-sm font-semibold">{property.connect_to_name}</span>
                            <span className="text-sm text-gray-600">{property.property_owner_type}</span>
                          </div>
                        </div>
                      </div>
                    </Link>
                  </div>
                </div>
              ))}
            </Slider>
          ) : (
            <div className="text-center text-purple-600">
              No recommended properties available.
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Detail;