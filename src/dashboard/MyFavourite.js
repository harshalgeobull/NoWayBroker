import React, { useState, useEffect } from "react";
import { Heart, Camera, Home, Ruler } from "lucide-react";
import { PiShareNetworkLight } from "react-icons/pi";
import axios from "axios";
import ShareModal from "../containers/ShareModal";
import { Link } from "react-router-dom";
import { User } from "@phosphor-icons/react";
import Slider from "react-slick";

const MyFavourite = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const propPerPage = 3;
  const [prop, setProp] = useState([]);
  const [projects, setProjects] = useState([]);
  const [totalPages, setTotalPages] = useState(1);
  const [currentShareUrl, setCurrentShareUrl] = useState("");
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [activeShareId, setActiveShareId] = useState(null);
  const [errorMsg, setErrorMsg] = useState("");
  const [imageIndexes, setImageIndexes] = useState({});
  const [slideInterval, setSlideInterval] = useState(null);
  const [activeTab, setActiveTab] = useState("property");
  const userId = sessionStorage.getItem("accessToken");

  const fetchData = async () => {
    if (!userId) {
      setErrorMsg("User not logged in. Please login to view your favorites.");
      if (activeTab === "property") setProp([]);
      else setProjects([]);
      return;
    }

    try {
      const formData = new FormData();
      formData.append("user_id", userId);
      formData.append("page", currentPage);
      formData.append("page_size", propPerPage);

      const endpoint =
        activeTab === "property"
          ? `${process.env.REACT_APP_API_URL}/cust_api/get_favorite_properties`
          : `${process.env.REACT_APP_API_URL}/cust_api/get_favorite_projects`;

      const response = await fetch(endpoint, {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (data.status === 1 && Array.isArray(data.data)) {
        if (activeTab === "property") {
          setProp(data.data);
          const totalCount = data.total_count || 0;
          setTotalPages(Math.ceil(totalCount / propPerPage));

          // Image index handling for properties
          const newIndexes = {};
          data.data.forEach((property) => {
            newIndexes[property._id] = 0;
          });
          setImageIndexes(newIndexes);

          // Set up auto-slide interval
          const interval = setInterval(() => {
            setImageIndexes((prevIndexes) => {
              const newIndexes = { ...prevIndexes };
              data.data.forEach((property) => {
                const currentIdx = prevIndexes[property._id] || 0;
                const totalImages = property.property_images.length;
                const nextIdx = (currentIdx + 1) % totalImages;
                newIndexes[property._id] = nextIdx;
              });
              return newIndexes;
            });
          }, 2000);
          setSlideInterval(interval);
        } else {
          setProjects(data.data);
          const totalCount = data.total_count || 0;
          setTotalPages(Math.ceil(totalCount / propPerPage));
        }

        setErrorMsg("");
      } else {
        if (activeTab === "property") setProp([]);
        else setProjects([]);
        setTotalPages(1);
        setErrorMsg("No favorites found.");
      }
    } catch (error) {
      console.error(`Error fetching favorite ${activeTab}s:`, error);
      setErrorMsg("Something went wrong while fetching data.");
    }
  };

  useEffect(() => {
    fetchData();
  }, [currentPage, userId, activeTab]);

  const handleUnfavorite = async (favoriteId) => {
    const formData = new FormData();
    formData.append("favorite_id", favoriteId);

    try {
      const response = await axios.delete(
        `${process.env.REACT_APP_API_URL}/cust_api/remove_from_favorite`,
        { data: formData }
      );

      if (response.data.status === 1) {
        fetchData();
      } else {
        console.error("Failed to remove:", response.data.message);
      }
    } catch (error) {
      console.error("Error unfavoriting:", error);
    }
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

  const [activeIndexes, setActiveIndexes] = useState({});
  const BASE_URL = "http://13.127.244.70:4444";
  const imageSliderSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage, activeTab]);


  return (
    <div className="py-8 px-4 max-w-7xl mx-auto">
      <h2 className="text-3xl font-bold mb-6">My Favourites</h2>
      {errorMsg && <p className="text-red-500 mb-4">{errorMsg}</p>}
      {/* Tabs */}
      <div className="flex gap-4 mb-6 border-b">
        <button
          className={`px-4 py-2 font-semibold border-b-2 ${activeTab === "property"
            ? "border-purple-600 text-purple-600"
            : "border-transparent text-gray-500"
            }`}
          onClick={() => {
            setActiveTab("property");
            setCurrentPage(1);
          }}
        >
          Favorite Property
        </button>
        <button
          className={`px-4 py-2 font-semibold border-b-2 ${activeTab === "project"
            ? "border-purple-600 text-purple-600"
            : "border-transparent text-gray-500"
            }`}
          onClick={() => {
            setActiveTab("project");
            setCurrentPage(1);
          }}
        >
          Favorite Project
        </button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {/* For Propertis */}
        {activeTab === "property" && (
          <>
            {prop.map((property) => {
              const propertyImages = property.property_images || [];
              const currentIndex = imageIndexes[property._id] || 0;
              const currentImage =
                propertyImages[currentIndex]?.image || property.cover_image;

              return (
                <div key={property._id} className="bg-white rounded-2xl shadow-md overflow-hidden border relative">
                  <div className="relative">
                    <Link
                      to={`/propertydetails/${property._id}`}
                      className="block rounded-lg overflow-hidden border-2 bg-white no-underline hover:no-underline"
                    >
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
                            setActiveIndexes((prev) => ({
                              ...prev,
                              [property._id]: next,
                            }))
                          }
                          initialSlide={activeIndexes[property._id] || 0}
                          customPaging={(i) => {
                            const activeSlide = activeIndexes[property._id] || 0;
                            const totalImages =
                              1 + (property?.property_images?.length || 0);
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
                            const totalImages =
                              1 + (property?.property_images?.length || 0);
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
                        // Just one image — no slider
                        <div>
                          <img
                            src={property.cover_image}
                            alt="Cover"
                            className="w-full h-48 object-cover rounded-t-2xl"
                          />
                        </div>
                      )}
                    </Link>

                    <div className="absolute top-3 left-3 space-x-2 flex">
                      <span className="bg-black/50 text-white text-xs px-2 py-1 rounded-full">
                        {property?.days_since_created ?? 0} days on Houzza
                      </span>
                      {property?.virtual_tour_availability === "Yes" && (
                        <span className="bg-black/50 text-white text-xs px-2 py-1 rounded-full flex items-center">
                          <Camera size={14} className="mr-1" /> Virtual Tour
                        </span>
                      )}
                    </div>

                    <div className="absolute top-2 right-2 flex space-x-2">
                      <button
                        className="bg-white p-2 rounded-full shadow"
                        onClick={() => handleUnfavorite(property.favorite_id)}
                      >
                        <Heart
                          size={18}
                          color={property.is_favorite ? "red" : "gray"}
                          fill={property.is_favorite ? "red" : "transparent"}
                          stroke={property.is_favorite ? "red" : "gray"}
                        />
                      </button>
                    </div>

                    <div className="absolute bottom-0 left-0 flex space-x-2">
                      <span
                        className={`text-white text-xs px-3 py-1 rounded-ss-lg ${property.property_category_type === "Buy"
                          ? "bg-green-500"
                          : property.property_category_type === "Rent"
                            ? "bg-blue-500"
                            : "bg-gray-400"
                          }`}
                      >
                        {property.property_category_type === "Buy"
                          ? "For Buy"
                          : property.property_category_type === "Rent"
                            ? "For Rent"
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

                  <div className="p-4">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-lg font-semibold">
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
                            navigator.clipboard.writeText(currentShareUrl);
                            alert("Link copied!");
                          }}
                        />
                      </div>
                    )}

                    <div className="flex items-center text-gray-700 text-sm space-x-4 mb-1">
                      <div className="flex items-center gap-1">
                        <Home size={16} className="text-purple-600" />
                        {property.property_category_type === "Rent" ? (
                          <>
                            ₹ {
                              Number(property.rent) >= 10000000
                                ? (Number(property.rent) / 10000000).toFixed(1).replace(/\.0$/, "") + " Cr"
                                : Number(property.rent) >= 100000
                                  ? (Number(property.rent) / 100000).toFixed(1).replace(/\.0$/, "") + " L"
                                  : Number(property.rent) >= 1000
                                    ? (Number(property.rent) / 1000).toFixed(1).replace(/\.0$/, "") + " K"
                                    : property.rent
                            }
                            {property.rent_duration && property.rent_duration !== "N/A"
                              ? ` / ${property.rent_duration}`
                              : ""}
                          </>
                        ) : (
                          property.property_price &&
                          property.property_price !== "N/A" && (
                            <>
                              ₹ {
                                Number(property.property_price) >= 10000000
                                  ? (Number(property.property_price) / 10000000).toFixed(1).replace(/\.0$/, "") + " Cr"
                                  : Number(property.property_price) >= 100000
                                    ? (Number(property.property_price) / 100000).toFixed(1).replace(/\.0$/, "") + " L"
                                    : Number(property.property_price) >= 1000
                                      ? (Number(property.property_price) / 1000).toFixed(1).replace(/\.0$/, "") + " K"
                                      : property.property_price
                              }
                            </>
                          )
                        )}
                      </div>

                      <div className="flex items-center gap-1">
                        <Home size={16} className="text-purple-600" />
                        {property.bhk_type}
                      </div>

                      <div className="flex items-center gap-1">
                        <Ruler size={16} className="text-purple-600" />
                        {property.area} {property.area_in}
                      </div>
                    </div>

                    <p className="text-gray-500 text-sm">{property.furnishing}</p>
                    <p className="text-gray-500 text-sm">{property.address}</p>

                    <div className="flex items-center gap-3 mt-4">
                      <div className="w-10 h-10 rounded-full overflow-hidden">
                        <User className="text-purple-500 text-4xl" />
                      </div>
                      <div>
                        <p className="text-sm font-medium leading-tight mb-1">
                          {property.connect_to_name}
                        </p>
                        <p className="text-xs text-gray-500">{property.user_type}</p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </>
        )}

        {/* For Propertis */}
        {activeTab === "project" && (
          <>
            {projects.map((project) => {
              const projectImages = project.project_images || [];
              const currentIndex = imageIndexes[project._id] || 0;
              const currentImage =
                projectImages[currentIndex]?.image || project.project_cover_image;

              return (
                <div key={project._id} className="bg-white rounded-2xl shadow-md overflow-hidden border relative">
                  <div className="relative">
                    <Link
                      to={`/projectdetail/${project._id}`}
                      className="block rounded-lg overflow-hidden border-2 bg-white no-underline hover:no-underline"
                    >
                      {1 + (project?.project_images?.length || 0) > 1 ? (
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
                              [project._id]: next,
                            }))
                          }
                          initialSlide={activeIndexes[project._id] || 0}
                          customPaging={(i) => {
                            const activeSlide = activeIndexes[project._id] || 0;
                            const totalImages =
                              1 + (project?.project_images?.length || 0);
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
                            const totalImages =
                              1 + (project?.project_images?.length || 0);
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
                          <div key={`cover-${project._id}`}>
                            <img
                              src={project.cover_image}
                              alt="Cover"
                              className="w-full h-48 object-cover rounded-t-2xl"
                            />
                          </div>

                          {/* Other property images */}
                          {(project?.project_images || []).map((imgObj) => (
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
                        // Just one image — no slider
                        <div>
                          <img
                            src={project.cover_image}
                            alt="Cover"
                            className="w-full h-48 object-cover rounded-t-2xl"
                          />
                        </div>
                      )}
                    </Link>

                    <div className="absolute top-2 right-2 flex space-x-2">
                      <button
                        className="bg-white p-2 rounded-full shadow"
                        onClick={() => handleUnfavorite(project.favorite_id)}
                      >
                        <Heart
                          size={18}
                          color={project.is_favorite ? "red" : "gray"}
                          fill={project.is_favorite ? "red" : "transparent"}
                          stroke={project.is_favorite ? "red" : "gray"}
                        />
                      </button>
                    </div>
                    <div className="absolute bottom-0 right-0">
                      {project.mark_as_featured === "Yes" && (
                        <span className="bg-yellow-500 text-white text-xs px-3 py-1 rounded-ss-lg">
                          FEATURED
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="p-4">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-lg font-semibold">
                        {project.project_name}
                      </h3>
                      <PiShareNetworkLight
                        className="text-gray-600 bg-white p-2 rounded shadow cursor-pointer"
                        size={32}
                        onClick={() =>
                          openShareModal1(
                            `${window.location.origin}/projectdetails/${project._id}`,
                            project._id
                          )
                        }
                      />
                    </div>

                    {isShareModalOpen && activeShareId === project._id && (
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
                              textArea.style.position = "fixed"; // Prevent scroll jump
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


                    <div className="flex items-center text-gray-700 text-sm space-x-4 mb-1">
                      <div className="flex items-center gap-1">
                        <Home size={16} className="text-purple-600" />
                        ₹ {project.average_project_price}
                      </div>

                      <div className="flex items-center gap-1">
                        <Home size={16} className="text-purple-600" />
                        {project.congfigurations} BHK
                      </div>
                    </div>
                    <p className="text-gray-500 text-sm">{project.address}</p>
                    <div className="flex items-center gap-3 mt-4">
                      <div className="w-10 h-10 rounded-full overflow-hidden">
                        <User className="text-purple-500 text-4xl" />
                      </div>
                      <div>
                        <p className="text-sm font-medium leading-tight mb-1">
                          {project.connect_to_name}
                        </p>
                        <p className="text-xs text-gray-500">{project.user_type}</p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </>
        )}

      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center mt-8 space-x-2">
          <button
            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
            className="w-10 h-10 flex items-center justify-center rounded-full border border-gray-400 text-gray-600 disabled:opacity-50"
          >
            {"<"}
          </button>
          {Array.from({ length: totalPages }, (_, index) => (
            <button
              key={index + 1}
              onClick={() => setCurrentPage(index + 1)}
              className={`w-10 h-10 flex items-center justify-center rounded-full border transition-all duration-200 ${currentPage === index + 1
                ? "border-purple-600 text-purple-600 font-semibold"
                : "border-gray-400 text-gray-600"
                }`}
            >
              {index + 1}
            </button>
          ))}
          <button
            onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
            disabled={currentPage === totalPages}
            className="w-10 h-10 flex items-center justify-center rounded-full border border-gray-400 text-gray-600 disabled:opacity-50"
          >
            {">"}
          </button>
        </div>
      )}
    </div>
  );
};


export default MyFavourite;
