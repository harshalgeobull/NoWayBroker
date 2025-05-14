import React, { useEffect, useState } from "react";
import axios from "axios";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Slider from "react-slick";

import { faVideo } from "@fortawesome/free-solid-svg-icons";
import { CiHeart } from "react-icons/ci";

import { useHistory } from "react-router-dom";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
// import "../styles/RecommendedProperties.css";

import { FaRupeeSign } from "react-icons/fa"; // Icon for price
import { BsHouseDoorFill, BsArrowsFullscreen } from "react-icons/bs"; // Icon for property type
import { faChair } from "@fortawesome/free-solid-svg-icons";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";

import { faShareNodes } from "@fortawesome/free-solid-svg-icons";
import { AiOutlineUser } from "react-icons/ai";
import { GoArrowLeft } from "react-icons/go";
import { GoArrowRight } from "react-icons/go";
import { PiCubeFocus } from "react-icons/pi";
const defaultImage = "/image/appstore.png";

const ManyMore = ( { openRecommendedShareModal,
  closeShareModal,
  copyLink,
  currentShareUrl}) => {
  const [savedProperties, setSavedProperties] = useState([]);
  const [properties, setProperties] = useState([]);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const sliderRef = useRef(null);
  // const [currentShareUrl, setcurrentShareUrl] = useState("");
  const history = useHistory();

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
    const userId = sessionStorage.getItem("AccessToken");
    try {
      const response = await axios.post(
        `${process.env.REACT_APP_API_URL}/cust_api/get_favorite_properties`,
        {
          user_id: userId,
        }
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

  // Fetch recommended properties
  useEffect(() => {
    const fetchRecommendedProperties = async () => {
      try {
        const response = await axios.get(
          `${process.env.REACT_APP_API_URL}/cust_api/get_recommended_properties`,
          {}
        );
        if (response.data.status === 1 && Array.isArray(response.data.data)) {
          setProperties(response.data.data); // Set recommended properties
        } else {
          setProperties([]); // Clear properties if none found
        }
      } catch (error) {
        console.error("Error fetching recommended properties:", error);
      }
    };

    fetchRecommendedProperties();
  }, []);

  const handleClick = () => {
    history.push("/recommendedpropertiesDashboard");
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
      await axios.post(
        `${process.env.REACT_APP_API_URL}/cust_api/add_to_favorite`,
        data
      );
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
        `${process.env.REACT_APP_API_URL}/cust_api/remove_from_favorite`,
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

  // Slider settings
  const settings = {
    infinite: true,
    speed: 500,
    slidesToShow: 3.05,
    slidesToScroll: 1,
    autoplay: false,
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

  // const openShareModal = (url) => {
  //   setcurrentShareUrl(url);
  //   const modal = document.getElementById("shareModal");
  //   if (modal) {
  //     modal.style.display = "block";
  //   }
  // };

  // const closeShareModal = () => {
  //   const modal = document.getElementById("shareModal");
  //   if (modal) {
  //     modal.style.display = "none";
  //   }
  // };

  // const copyLink = (e) => {
  //   e.preventDefault(); // Prevent the default action of the button
  //   console.log("Copy link clicked:", currentShareUrl); // Debugging line
  //   navigator.clipboard.writeText(currentShareUrl);
  //   alert("Link copied: " + currentShareUrl);
  // };
  const [activeIndex, setActiveIndex] = useState(0);
  const images = [properties.cover_image, "image2_url", "image3_url"]; // Add your image URLs here

  // Auto-slide effect
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 3000); // 3000ms = 3 seconds for auto-slide

    return () => clearInterval(interval); // Cleanup on component unmount
  }, [images.length]);

  return (
    <div className="bg-white py-4 px-10 ">
      <div className="bg-slate-50 rounded-2xl">
        <div className="w-full sm:px-6 lg:px-4">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pt-3 mb-3 px-4">
            <div className="flex flex-col">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-2 tracking-wide">
                Exclusive Recommended Properties
              </h2>
              <p className="text-gray-500 text-lg">
                Go from browsing to buying
              </p>
            </div>

            <div className="flex items-center space-x-3 sm:space-x-5 mt-4 sm:mt-0">
              <button
                className="bg-white text-purple-500 border-2 border-purple-500 py-2 px-4 sm:px-6 text-sm rounded-lg"
                onClick={handleClick}
              >
                View All Properties
              </button>

              <button
                className="bg-white text-gray-700 rounded-full text-lg sm:text-2xl font-semibold p-2 shadow-md hover:shadow-lg"
                onClick={() => sliderRef.current.slickPrev()}
              >
                <GoArrowLeft className="text-black text-3xl" />
              </button>

              <button
                className="bg-white text-gray-700 rounded-full text-lg sm:text-2xl font-semibold p-2  shadow-md hover:shadow-lg "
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
                  className="p-4 box-border"
                  style={{
                    width: "calc(100% / 3.05)",
                    flex: "0 0 calc(100% / 3.05)",
                  }}
                >
                  <div className="rounded-2xl bg-slate-100 overflow-hidden shadow h-full">
                    {" "}
                    {/* Fixed height */}
                    <Link
                      to={`/propertydetails/${property._id}`}
                      className="block no-underline hover:no-underline"
                    >
                      <div className="w-full rounded-xl overflow-hidden">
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
                              🤍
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
                            {images.map((_, index) => (
                              <span
                                key={index}
                                className={`w-2 h-2 rounded-full ${
                                  activeIndex === index
                                    ? "bg-white"
                                    : "bg-gray-400"
                                }`}
                              ></span>
                            ))}
                          </div>
                        </div>

                        <div className="p-4 bg-white text-black">
                          <div className="flex items-center justify-between">
                            <h3 className="text-lg font-semibold truncate">
                              {property.property_name}
                            </h3>
                            <FontAwesomeIcon
                              icon={faShareNodes}
                              className="text-gray-500 bg-white p-2 rounded shadow cursor-pointer"
                              onClick={(e) => {
                                e.preventDefault();
                                openRecommendedShareModal(
                                  property._id
                                );
                              }}
                            />
                          </div>
                          <div className="text-sm flex flex-wrap pt-1">
                            <div className="flex flex-wrap items-center space-x-6 w-full">
                              {/* First row */}
                              {property.property_price ? (
                                <p className="flex items-center text-base">
                                  <FaRupeeSign className="mr-1 text-purple-600 text-base" />
                                  {formatPrice(property.property_price)}
                                </p>
                              ) : (
                                <p className="flex items-center opacity-0">
                                  &nbsp;
                                </p>
                              )}
                              {property.bhk_type ? (
                                <p className="flex items-center text-base">
                                  <BsHouseDoorFill className="mr-1 text-purple-600 text-base" />
                                  {property.bhk_type}
                                </p>
                              ) : (
                                <p className="flex items-center opacity-0">
                                  &nbsp;
                                </p>
                              )}
                              {property.area_sq ? (
                                <p className="flex items-center text-base">
                                  <BsArrowsFullscreen className="mr-1 text-purple-60 text-base" />
                                  {property.area_sq} sq.ft
                                </p>
                              ) : (
                                <p className="flex items-center opacity-0">
                                  &nbsp;
                                </p>
                              )}
                            </div>
                            {/* Second row */}
                            <div className="flex items-center w-full mt-2">
                              {property.furnished_type ? (
                                <p className="flex items-center text-base">
                                  <FontAwesomeIcon
                                    icon={faChair}
                                    className="mr-1 text-purple-600 text-base"
                                  />
                                  {property.furnished_type}
                                </p>
                              ) : (
                                <p className="flex items-center opacity-0">
                                  &nbsp;
                                </p>
                              )}
                            </div>
                          </div>

                          <p className="text-base flex items-center truncate mt-2">
                            {property.address}
                          </p>
                          <div className="text-sm flex items-center truncate mt-1 mb-0">
                            <div className="bg-slate-100 rounded-full p-2">
                              <AiOutlineUser className="text-gray-600 text-xl" />
                            </div>
                            <div className="flex flex-col ml-2">
                              <span className="text-sm font-semibold">
                                {property.connect_to_name}
                              </span>
                              <span>{property.property_owner_type}</span>
                            </div>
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
      <div
        id="shareModal"
        className="fixed bottom-0 right-0 flex items-center justify-center bg-black bg-opacity-50 z-50 hidden"
      >
        <div className="bg-white rounded-lg shadow-lg p-4 w-full max-w-lg">
          <div className="flex justify-between items-center mb-4">
            <h5 className="text-lg font-bold">Share this link</h5>
            <button onClick={closeShareModal}>&times;</button>
          </div>
          <div className="flex items-center mb-4">
            <input
              type="text"
              className="form-control border p-2 rounded flex-grow"
              value={currentShareUrl}
              readOnly
            />
            <button
              className="ml-2 p-2 bg-gray-200 rounded"
              onClick={(e) => copyLink(e)}
            >
              Copy Link
            </button>
          </div>
          <div className="flex justify-around">
            <a
              href={`https://wa.me/?text=${encodeURIComponent(
                currentShareUrl
              )}`}
              className="btn btn-success"
            >
              WhatsApp
            </a>
            <a
              href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
                currentShareUrl
              )}`}
              className="btn btn-primary"
            >
              Facebook
            </a>
            <a href="https://www.instagram.com" className="btn btn-danger">
              Instagram
            </a>
            <a
              href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(
                currentShareUrl
              )}`}
              className="btn btn-info"
            >
              Twitter
            </a>
            <a
              href={`mailto:?subject=Check out this page&body=${encodeURIComponent(
                currentShareUrl
              )}`}
              className="btn btn-secondary"
            >
              Email
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ManyMore;
