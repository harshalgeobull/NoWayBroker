import React, { useEffect, useState } from "react";
import axios from "axios";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Slider from "react-slick";

import { faVideo } from "@fortawesome/free-solid-svg-icons";
import { CiHeart } from "react-icons/ci";
import { Heart, Camera, Home, Ruler } from "lucide-react";
import { toast } from "react-toastify";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
// import "../styles/RecommendedProperties.css";

import { FaRupeeSign } from "react-icons/fa"; // Icon for price
import { BsHouseDoorFill, BsArrowsFullscreen } from "react-icons/bs"; // Icon for property type
import { BiShapeSquare } from "react-icons/bi";
import { faChair } from "@fortawesome/free-solid-svg-icons";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";

import { faShareNodes } from "@fortawesome/free-solid-svg-icons";
import { AiOutlineUser } from "react-icons/ai";
import { GoArrowLeft } from "react-icons/go";
import { GoArrowRight } from "react-icons/go";
import { PiCubeFocus } from "react-icons/pi";
import { useHistory } from "react-router-dom";
const defaultImage = "/image/appstore.png";

const RecommendedProperties = ({
  openRecommendedShareModal,
  closeShareModal,
  copyLink,
  currentShareUrl,
}) => {
  const [savedProperties, setSavedProperties] = useState([]);
  const [properties, setProperties] = useState([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [images, setImages] = useState([]);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const sliderRef = useRef(null);
  const history = useHistory();
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const [openContactModalAfterLogin, setOpenContactModalAfterLogin] = useState(false);
  const accessToken = sessionStorage.getItem("accessToken");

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
  const fetchRecommendedProperties = async () => {
    try {
      const response = await axios.post(
        `${process.env.REACT_APP_API_URL}/cust_api/get_featured_property`,
        {
          user_id: accessToken
        }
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


  useEffect(() => {
    fetchRecommendedProperties();
  }, []);

  const handleClick = () => {
    history.push("/featuredDashboard");
  };

  // Toggle save/unsave property
  const toggleSaveProperty = async (propertyId) => {
    if (savedProperties.includes(propertyId)) {
      await removeFromFavorites(propertyId);
      setSavedProperties(savedProperties.filter((id) => id !== propertyId));
    } else {
      await addToFavorites(propertyId);
      setSavedProperties([...savedProperties, propertyId]);
    }
  };


  //  Add to favorites
  const addToFavorites = async (PropertyId) => {
    if (!accessToken) {
      setIsLoginModalOpen(true);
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
      fetchRecommendedProperties(PropertyId);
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
        fetchRecommendedProperties();
      } else {
        console.error("Failed to remove:", response.data.message);
      }
    } catch (error) {
      console.error("Error unfavoriting:", error);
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
  const [activeIndexes, setActiveIndexes] = useState({});
  const BASE_URL = "http://13.127.244.70:4444";

  const settings = {
    infinite: true,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    arrows: false,
    cssEase: "linear",
    responsive: [
      {
        breakpoint: 300,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 3,
          infinite: true,
        },
      },
      {
        breakpoint: 300,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 3,
          infinite: true,
        },
      },
    ],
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


  return (
    <div className="bg-white py-4 px-10 ">
      <div className="bg-slate-50 rounded-2xl">
        <div className="w-full sm:px-6 lg:px-4">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pt-3 mb-3 px-4">
            <div className="flex flex-col">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-2 tracking-wide">
                Featured Properties
              </h2>
              <p className="text-gray-500">Go from browsing to buying</p>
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

          <Slider {...settings} className="slider-container" ref={sliderRef}>
            {properties.map((property) => {
              // Format cover image
              const coverImage = property.cover_image?.startsWith("http")
                ? property.cover_image
                : BASE_URL + property.cover_image;

              // Format additional property images
              const additionalImages =
                property.property_images?.map((img) =>
                  img.startsWith("http") ? img : BASE_URL + img
                ) || [];

              // Combine all images into one array
              const allImages = [coverImage, ...additionalImages];

              return (
                <div key={property._id} className="p-4 box-border">
                  <div className="rounded-2xl bg-slate-100 overflow-hidden shadow h-full">
                    <div className="w-full rounded-xl overflow-hidden">
                      {/* Property Slider */}
                      <div className="relative">
                        <Link
                          to={`/propertydetails/${property._id}?property_owner_id=${property.user_id}`}
                          className="block"
                        >
                          <Slider
                            key={`${property._id}-${activeIndexes[property._id] || 0}`}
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
                              const activeSlide = activeIndexes[property._id] || 0;
                              const isActive = i === activeSlide % allImages.length;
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
                            appendDots={(dots) => (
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
                                {dots.slice(0, allImages.length)}
                              </div>
                            )}
                            className="rounded-t-2xl"
                          >
                            {allImages.map((imgUrl, index) => (
                              <div key={`image-${index}`}>
                                <img
                                  src={imgUrl}
                                  alt={`Property ${index + 1}`}
                                  className="w-full h-48 object-cover rounded-t-2xl"
                                />
                              </div>
                            ))}
                          </Slider>
                        </Link>

                        {/* Days on Houzza */}
                        <span className="absolute top-2 left-2 bg-gray-800/60 backdrop-blur-sm text-white text-xs font-normal py-1 px-2 rounded-full">
                          {property.days_since_created} days on Houzza
                        </span>

                        {/* Virtual Tour & Favorite Button */}
                        <div className="absolute top-2 right-2 flex items-center space-x-2">
                          {property.virtual_tour_availability === "Yes" && (
                            <span className="bg-gray-800/60 backdrop-blur-sm text-white text-xs font-normal py-1 px-2 rounded-full flex items-center gap-1">
                              <PiCubeFocus className="text-white text-sm" />
                              Virtual Tour
                            </span>
                          )}
                          <button
                            className="bg-gray-800/60 backdrop-blur-sm p-2 rounded-full shadow"
                            onClick={() => {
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

                        {/* FOR BUY / RENT & FEATURED tags */}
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
                        <div className="absolute bottom-0 right-0">
                          {property.mark_as_featured === "Yes" && (
                            <span className="bg-yellow-500 text-white text-xs px-3 py-1 rounded-ss-lg">
                              FEATURED
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Property Details */}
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
                              openRecommendedShareModal(property._id);
                            }}
                          />
                        </div>
                        <div className="text-sm flex flex-wrap pt-1">
                          <div className="flex flex-wrap items-center space-x-6 w-full">
                            {property.property_category_type === "Rent" ? (
                              property.rent ? (
                                <p className="flex items-center text-base">
                                  <FaRupeeSign className="mr-1 text-blue-600 text-base" />
                                  {formatPrice(property.rent)}
                                  {property.rent_duration && (
                                    <span className="ml-1 text-sm text-gray-500">
                                      / {property.rent_duration}
                                    </span>
                                  )}
                                </p>
                              ) : (
                                <p className="flex items-center opacity-0">&nbsp;</p>
                              )
                            ) : property.property_price ? (
                              <p className="flex items-center text-base">
                                <FaRupeeSign className="mr-1 text-purple-600 text-base" />
                                {formatPrice(property.property_price)}
                              </p>
                            ) : (
                              <p className="flex items-center opacity-0">&nbsp;</p>
                            )}

                            {property.bhk_type ? (
                              <p className="flex items-center text-base">
                                <BsHouseDoorFill className="mr-1 text-purple-600 text-base" />
                                {property.bhk_type}
                              </p>
                            ) : (
                              <p className="flex items-center opacity-0">&nbsp;</p>
                            )}

                            {property.area_sq ? (
                              <p className="flex items-center text-base">
                                <BiShapeSquare className="mr-1 text-purple-600 text-base" />
                                {property.area_sq} sq.ft
                              </p>
                            ) : (
                              <p className="flex items-center opacity-0">&nbsp;</p>
                            )}
                          </div>
                          <div className="flex items-center w-full mt-2">
                            {property.furnished_type ? (
                              <p className="flex items-center text-base">
                                <FontAwesomeIcon
                                  icon={faChair}
                                  className="mr-1 text-purple-600"
                                />
                                {property.furnished_type}
                              </p>
                            ) : (
                              <p className="flex items-center opacity-0">&nbsp;</p>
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
                  </div>
                </div>
              );
            })}
          </Slider>

        </div>
      </div>
      <div
        id="shareModal"
        className="fixed bottom-0 right-0 items-center justify-center bg-black bg-opacity-50 z-50 hidden"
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

export default RecommendedProperties;
