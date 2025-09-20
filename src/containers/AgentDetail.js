import React, { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { AiFillHome, AiOutlineUser } from "react-icons/ai";
import { FaRupeeSign, FaCube } from "react-icons/fa";
import {
  MdOutlineBedroomParent,
  MdOutlineNavigateBefore,
  MdOutlineNavigateNext,
} from "react-icons/md";
import { Heart, Camera, Home, Ruler } from "lucide-react";
import { PiShareNetworkLight } from "react-icons/pi";
import { UserCheck2 } from "lucide-react";
import { BiArea } from "react-icons/bi";
import { faChair } from "@fortawesome/free-solid-svg-icons";
import { PiCubeFocus } from "react-icons/pi";
import axios from "axios";
import ContactDetails from "../containers/ContactDetails";
import { toast } from "react-toastify";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import ShareModal from "../containers/ShareModal";
import Login1 from "../auth/Login1";
import SignUp1 from "../auth/SignUp1";

const AgentDetail = () => {
  const [properties, setProperties] = useState([]);
  const [userDetails, setUserDetails] = useState([]);
  const [images, setImages] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [nextPage, setNextPages] = useState(1);
  const [previousPage, setPreviousPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [totalCount, setTotalCount] = useState();
  const propertiesPerPage = 6;
  const [rentCount, setRentCount] = useState();
  const [buyCount, setBuyCount] = useState();
  const [commercialCount, setCommercialCount] = useState();

  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const [openContactModalAfterLogin, setOpenContactModalAfterLogin] = useState(false);

  const [activeTab, setActiveTab] = useState("Buy");

  const accessToken = sessionStorage.getItem("accessToken");
  const [currentShareUrl, setCurrentShareUrl] = useState("");
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [activeShareId, setActiveShareId] = useState(null);
  const [errorMsg, setErrorMsg] = useState("");
  const [imageIndexes, setImageIndexes] = useState({});
  const { id } = useParams();

  // Modal open states
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isSignUpModalOpen, setIsSignUpModalOpen] = useState(false);



  useEffect(() => {
    if (id) {
      fetchAgentProperties();
    }
  }, [currentPage, activeTab, accessToken]);


  // Scroll to top on page load - 
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);


  const fetchAgentProperties = async () => {
    try {
      const formData = new FormData();
      formData.append("user_id", id);
      formData.append("customer_id", accessToken);
      formData.append("page", currentPage);
      formData.append("page_size", propertiesPerPage);

      // Conditional category handling
      if (activeTab === "Commercial") {
        formData.append("building_type", activeTab);
      } else {
        formData.append("property_category_type", activeTab);
      }

      const response = await axios.post(`${process.env.REACT_APP_API_URL}/cust_api/agent_property_list`, formData);

      if (response.data.status === 1) {
        const data = response.data;
        setProperties(data?.data);
        setUserDetails(data?.user_details?.[0]);
        setImages(data?.property_images?.[0]);
        setBuyCount(data?.buy_count || 0);
        setRentCount(data?.rent_count || 0);
        setCommercialCount(data?.commercial_count || 0);
        setTotalCount(data?.total_count || 0);
        setTotalPages(data?.total_pages || 0);
        setCurrentPage(data?.current_page || 0);
        setNextPages(data?.next_page || 0);
        setPreviousPage(data?.previous_page || 0);

      } else {
        console.error("Failed to fetch properties:", response.data);
      }
    } catch (error) {
      console.error("Error fetching properties:", error);
    }
  };

  // useState(false);
  useEffect(() => {
    if (sessionStorage.getItem("accessToken") && openContactModalAfterLogin) {
      setIsContactModalOpen(true);
      setOpenContactModalAfterLogin(false);
    }
  }, [openContactModalAfterLogin]);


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
      fetchAgentProperties(PropertyId);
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
        fetchAgentProperties();
      } else {
        console.error("Failed to remove:", response.data.message);
      }
    } catch (error) {
      console.error("Error unfavoriting:", error);
    }
  };


  // Pagination Handlers
  const handlePrev = () => {
    previousPage && setCurrentPage(currentPage + 1);
  };

  const handleNext = () => {
    nextPage && setCurrentPage(currentPage - 1);
  };

  const handleTabClick = (category) => {
    setActiveTab(category);
    setCurrentPage(1);
  };

  useEffect(() => {
    setCurrentPage(1);
  }, [activeTab]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  const [activeIndexes, setActiveIndexes] = useState({});

  const openShareModal1 = (url, propertyId) => {
    setCurrentShareUrl(url);
    setActiveShareId(propertyId);
    setIsShareModalOpen(true);
  };

  const handleCloseShareModal = () => {
    setIsShareModalOpen(false);
    setActiveShareId(null);
  };


  return (
    <>
      <div className="min-h-screen ">
        <div className="bg-white rounded-2xl shadow-lg ">
          <div className="bg-purple-50 shadow-sm rounded-lg p-2 mb-4 w-full h-auto relative">
            {/* Agent Info */}
            <div className="flex items-center gap-4 ml-4 pb-6">
              <img
                src={userDetails?.profile_image || "/image/ap.jpg"}
                alt="Agent"
                className="w-12 h-12 rounded-full object-cover"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = "/image/ap.jpg";
                }}
              />
              <div>
                <h1 className="text-2xl font-semibold">{userDetails?.full_name}</h1>
                <p className="text-gray-600">{userDetails?.user_type}</p>
              </div>
              <button
                className="ml-auto bg-purple-600 text-white px-4 py-2 rounded-lg"
                onClick={() => {
                  const token = sessionStorage.getItem("accessToken");
                  if (token) {
                    setIsContactModalOpen(true);
                  } else {
                    setOpenContactModalAfterLogin(true);
                    setIsLoginModalOpen(true);
                  }
                }}
              >
                Contact Agent
              </button>
            </div>

            {isContactModalOpen && (
              <ContactDetails
                onClose={() => setIsContactModalOpen(false)}
                fullName={userDetails.full_name} // pass user's name
                mobile={userDetails.mobile_number} // pass user's mobile
              />
            )}

            {/* Agent Status */}
            <div className="flex items-center space-x-8 ml-8">
              {/* First Section */}
              <div className="pr-4 border-r-2 border-purple-100 flex flex-col items-center">
                <p className="flex items-center">
                  <AiFillHome className="text-xl text-purple-700" />
                  <span className="ml-1">{userDetails?.experience ?? "N/A"} years</span>
                </p>
                <span className="text-sm text-gray-600 leading-none">Experience</span>
              </div>

              {/* Second Section */}
              <div className="px-4 border-r-2 border-purple-100 flex flex-col items-center">
                <p className="flex items-center">
                  <AiFillHome className="text-xl text-purple-700" />
                  <span className="ml-1">{totalCount}</span>
                </p>
                <span className="text-sm text-gray-600 leading-none">Properties</span>
              </div>

              {/* Third Section */}
              <div className="pl-3 flex flex-col items-center">
                <p className="flex items-center">
                  <UserCheck2 className="text-xl text-purple-700" />
                  <span className="ml-1">{userDetails?.proprietorship || "N/A"}</span>
                </p>
                <span className="text-sm text-gray-600 leading-none">Firm Ownership</span>
              </div>
            </div>
          </div>
          <div className=" ml-4">
            <p className="text-2xl font-medium text-black">Properties</p>
          </div>

          {/* Property Categories */}
          <div className="flex space-x-8 border-b ml-4">
            {["Buy", "Rent", "Commercial"].map((category, index) => (
              <button
                key={category}
                onClick={() => handleTabClick(category)}
                className={`pb-1 ${activeTab === category
                  ? "text-purple-600 border-b-2 border-purple-600"
                  : "text-gray-600"
                  }`}
              >
                {category}{" "}
                <span className="bg-green-500 text-white px-2 py-1 text-xs rounded-full">
                  <span className="bg-green-500 text-white px-2 py-1 text-xs rounded-full">
                    {index === 0 ? buyCount : index === 1 ? rentCount : commercialCount}
                  </span>
                </span>
              </button>
            ))}
          </div>

          {/* Property List */}
          <div className="flex-1 p-4 shadow-2xl border-white">
            {/* Property List: Adjust grid layout to show 3 items per row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 px-4">
              {properties
                .map((property) => (
                  <div
                    key={property._id}
                    className="shadow-md rounded-2xl overflow-hidden block no-underline hover:no-underline"
                  >
                    {/* Property Slider */}
                    <div className="relative">
                      <Link to={`/propertydetails/${property._id}`} className="block">
                        {(property.property_images?.length || 0) > 0 ? (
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
                              const isActive = i === activeSlide % 3;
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
                            {/* Cover image */}
                            <div key={`cover-${property._id}`}>
                              <img
                                src={property.cover_image}
                                alt="Cover"
                                className="w-full h-48 object-cover rounded-t-2xl"
                              />
                            </div>

                            {/* Other property images */}
                            {(property.property_images || []).map((imgObj) => (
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
                          // Show only single image without slider
                          <img
                            src={property.cover_image}
                            alt="Cover"
                            className="w-full h-48 object-cover rounded-t-2xl"
                          />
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
                        {/* <div className="absolute top-0 right-0 flex space-x-2"> */}
                        <button
                          className="bg-gray-800/60 backdrop-blur-sm p-2 rounded-full shadow"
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
                            size={22}
                            stroke={property.is_favorite ? "none" : "white"}
                            color={property.is_favorite ? "red" : "rgba(75, 85, 99, 0.4) "}
                            fill={property.is_favorite ? "red" : "rgba(75, 85, 99, 0.4) "}
                            strokeWidth={2}
                          />
                        </button>
                        {/* </div> */}
                      </div>

                      {/* FOR BUY & FEATURED Tags (Bottom of the Image) */}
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
                        <span className="bg-yellow-500 text-white text-xs px-3 py-1 rounded-ss-lg">
                          FEATURED
                        </span>
                      </div>
                    </div>

                    {/* Property Description */}
                    <div className="p-1">
                      {/* Property Name & Share Button */}
                      <div className="flex justify-between items-center">
                        <h3 className="text-xl font-semibold text-gray-800 truncate">
                          {property.property_name}
                        </h3>
                        <PiShareNetworkLight
                          className="text-gray-600 bg-white p-2 rounded shadow cursor-pointer"
                          size={32}
                          onClick={() =>
                            openShareModal1(
                              `${window.location.origin}/propertydetails/${property._id}`,
                              property._id
                            )
                          }
                        />
                      </div>

                      {isShareModalOpen && activeShareId === property._id && (
                        <div className="absolute z-50 right-0">
                          <ShareModal
                            currentShareUrl={currentShareUrl}
                            closeShareModal={handleCloseShareModal}
                            copyLink={() => {
                              const url = currentShareUrl;

                              if (navigator.clipboard && window.isSecureContext) {
                                navigator.clipboard.writeText(url)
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
                                textArea.style.position = "fixed"; // Avoid scrolling to bottom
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

                      {/* Property Details (Only 3 elements on top) */}
                      <div className="flex flex-wrap items-center text-gray-700 mt-1 gap-4">
                        {/* Price */}
                        <div className="flex items-center gap-1 text-lg font-semibold">
                          <FaRupeeSign className="text-purple-600 text-xl" />
                          <span>
                            {property.property_category_type === "Rent"
                              ? `${property.rent} / ${property.rent_duration}`
                              : property.property_price}
                          </span>
                        </div>

                        {/* BHK Type */}
                        {property.bhk_type && (
                          <div className="flex items-center gap-1">
                            <MdOutlineBedroomParent className="text-purple-600 text-xl" />
                            <p className="m-0 font-semibold">
                              {property.bhk_type}
                            </p>
                          </div>
                        )}

                        {/* Area in Sq Ft */}
                        {property.area_sq && (
                          <div className="flex items-center gap-1">
                            <BiArea className="text-purple-600 text-xl" />
                            <p className="m-0 font-semibold">
                              {property.area_sq} sq ft
                            </p>
                          </div>
                        )}
                      </div>

                      {/* Furnished/Semi-Furnished */}
                      {property.furnished_type && (
                        <div className="flex items-center mt-2">
                          <FontAwesomeIcon
                            icon={faChair}
                            className="mr-1 text-purple-600"
                          />
                          <p className="m-0 font-semibold text-black">
                            {property.furnished_type}
                          </p>
                        </div>
                      )}

                      {/* Address */}
                      <p className="text-gray-400 text-sm truncate mt-2">
                        <b>{property.address}</b>
                      </p>



                      {/* Owner Section */}
                      <div className="flex items-center text-gray-700">
                        {/* Owner Info */}
                        <div className="text-sm flex items-center truncate mt-1 mb-0">
                          <div className="bg-slate-100 rounded-full p-2">
                            {property.property_owner_image ? (
                              <img
                                src={`http://13.127.244.70:4444/media/${property.property_owner_image}`}
                                alt="Owner"
                                className="w-6 h-6 rounded-full object-cover"
                              />
                            ) : (
                              <AiOutlineUser className="text-gray-600 text-xl" size={25} />
                            )}
                          </div>
                          <div className="flex flex-col ml-2">
                            <span className="text-sm font-semibold">
                              {property.connect_to_name}
                            </span>
                            <span>{property.user_type}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )
                )}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex justify-center items-center mt-4 gap-2">
                <button
                  onClick={handlePrev}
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
                    className={`w-8 h-8 flex items-center justify-center rounded-full text-sm transition-colors 
            ${currentPage === i + 1
                        ? "border-2 border-purple-500 text-black font-normal"
                        : "text-gray-700"
                      }`}
                  >
                    {i + 1}
                  </button>
                ))}

                <button
                  onClick={handleNext}
                  disabled={currentPage === totalPages}
                  className={`w-8 h-8 flex items-center justify-center rounded-full border-2 border-gray-300 
          ${currentPage === totalPages ? "opacity-50 cursor-not-allowed" : ""}`}
                >
                  <MdOutlineNavigateNext className="text-xl text-gray-700" />
                </button>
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

export default AgentDetail;

