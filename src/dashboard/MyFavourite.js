import React, { useState, useEffect } from "react";
import { Heart, Camera, Home, Ruler } from "lucide-react";
import { PiShareNetworkLight } from "react-icons/pi";

const MyFavourite = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const propPerPage = 2;
  const [prop, setProp] = useState([]);
  const [totalPages, setTotalPages] = useState(1);
  const [errorMsg, setErrorMsg] = useState("");

  const userId = sessionStorage.getItem("accessToken");
  // const userId = "67f0fbcfd7908f15767d3e62"
  useEffect(() => {
    const fetchData = async () => {
      if (!userId) {
        setErrorMsg("User not logged in. Please login to view your favorites.");
        setProp([]);
        return;
      }

      try {
        const formData = new FormData();
        formData.append("user_id", userId);
        formData.append("page", currentPage);
        formData.append("page_size", propPerPage);

        const response = await fetch(
          `${process.env.REACT_APP_API_URL}/cust_api/get_favorite_properties`,
          {
            method: "POST",
            body: formData,
          }
        );

        const data = await response.json();

        if (data.status === 1 && Array.isArray(data.data)) {
          setProp(data.data);

          // Automatically calculate total pages using total_count
          const totalCount = data.total_count || 0;
          const calculatedPages = Math.ceil(totalCount / propPerPage);
          setTotalPages(calculatedPages);

          setErrorMsg("");
        } else {
          setProp([]);
          setTotalPages(1);
          setErrorMsg("No favorite properties found.");
        }
      } catch (error) {
        console.error("Error fetching favorite properties:", error);
        setErrorMsg("Something went wrong while fetching data.");
      }
    };

    fetchData();
  }, [currentPage, userId]);

  return (
    <div className="py-8 px-4 max-w-7xl mx-auto">
      <h2 className="text-3xl font-bold mb-6">My Favourites</h2>

      <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {prop.map((property) => (
          <div
            key={property._id}
            className="bg-white rounded-2xl shadow-md overflow-hidden border"
          >
            <div className="relative">
              <img
                src={
                  property.cover_image?.startsWith("http")
                    ? property.cover_image
                    : `${process.env.REACT_APP_API_URL}${property.cover_image}`
                }
                alt="Property Cover Image"
                className="w-full h-64 object-cover"
              />
              
              <div className="absolute top-3 left-3 space-x-2 flex">
                <span className="bg-black/50 text-white text-xs px-2 py-1 rounded-full">
                  {property?.days_since_created ?? 0} days on Houzza
                </span>
                <span className="bg-black/50 text-white text-xs px-2 py-1 rounded-full flex items-center">
                  <Camera size={14} className="mr-1" /> Virtual Tour
                </span>
              </div>
              <div className="absolute top-3 right-3 flex space-x-2">
                <button className="bg-white p-2 rounded-full shadow">
                  <Heart size={18} color="gary" fill="red" />
                </button>
              </div>

              {/* Labels */}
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
                <span className="bg-yellow-400 text-gray-900 text-xs px-3 py-1 rounded-ss-lg">
                  FEATURED
                </span>
              </div>
            </div>

            <div className="p-1">
              <div className="flex justify-between items-start mb-1">
                <h3 className="text-xl font-semibold">
                  {property.property_name}
                </h3>
                <PiShareNetworkLight
                  className="text-gray-500 bg-white p-2 rounded shadow cursor-pointer"
                  size={32}
                />
              </div>

              <div className="flex items-center text-gray-700 text-sm space-x-4 mb-2">
                <div className="flex items-center gap-1">
                  <Home size={16} className="text-purple-600" /> {property.property_price}
                </div>
                <div className="flex items-center gap-1">
                  <Home size={16} className="text-purple-600" /> {property.bhk_type}
                </div>
                <div className="flex items-center gap-1">
                  <Ruler size={16} className="text-purple-600" /> {property.area} {property.area_in}
                </div>
              </div>

              <p className="text-gray-500 text-sm">{property.furnishing}</p>
              <p className="text-gray-500 text-sm mb-2">{property.address}</p>


              <div className="flex items-center gap-3 mt-4">
                <div className="w-10 h-10 rounded-full overflow-hidden">
                  <img
                    src={property.owner_Photo || "https://source.unsplash.com/40x40/?person"}
                    alt="Photo"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <p className="text-sm font-medium leading-tight">{property.user_name}</p>
                  <p className="text-xs text-gray-500">{property.user_type}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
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
    </div>
  );
};

export default MyFavourite;
