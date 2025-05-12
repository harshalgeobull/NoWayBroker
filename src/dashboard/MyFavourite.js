// import React, { useState, useEffect } from "react";
// import { Heart, Camera, Home, Ruler } from "lucide-react";
// import { PiShareNetworkLight } from "react-icons/pi";
// import axios from "axios";
// import ShareModal from "../containers/ShareModal";
// import { Link } from "react-router-dom";

// const MyFavourite = () => {
//   const [currentPage, setCurrentPage] = useState(1);
//   const propPerPage = 2;
//   const [prop, setProp] = useState([]);
//   const [totalPages, setTotalPages] = useState(1);
//   const [errorMsg, setErrorMsg] = useState("");
//   const [currentShareUrl, setCurrentShareUrl] = useState("");
//   const [isShareModalOpen, setIsShareModalOpen] = useState(false);
//   const [activeShareId, setActiveShareId] = useState(null);
//   const [imageIndexes, setImageIndexes] = useState({});

//   const userId = sessionStorage.getItem("accessToken");

//   const [currentIndex, setCurrentIndex] = useState(0);
//   const propertyImages = property?.property_images || [];

//   const currentImage =
//     propertyImages[currentIndex]?.image || property.cover_image;

//   const fetchData = async () => {
//     if (!userId) {
//       setErrorMsg("User not logged in. Please login to view your favorites.");
//       setProp([]);
//       return;
//     }

//     try {
//       const formData = new FormData();
//       formData.append("user_id", userId);
//       formData.append("page", currentPage);
//       formData.append("page_size", propPerPage);

//       const response = await fetch(
//         `${process.env.REACT_APP_API_URL}/cust_api/get_favorite_properties`,
//         {
//           method: "POST",
//           body: formData,
//         }
//       );

//       const data = await response.json();

//       if (data.status === 1 && Array.isArray(data.data)) {
//         setProp(data.data);
//         const totalCount = data.total_count || 0;
//         const calculatedPages = Math.ceil(totalCount / propPerPage);
//         setTotalPages(calculatedPages);
//         setErrorMsg("");
//       } else {
//         setProp([]);
//         setTotalPages(1);
//         setErrorMsg("No favorite properties found.");
//       }
//     } catch (error) {
//       console.error("Error fetching favorite properties:", error);
//       setErrorMsg("Something went wrong while fetching data.");
//     }
//   };

//   useEffect(() => {
//     fetchData();
//   }, [currentPage, userId]);

//   const handleUnfavorite = async (favoriteId) => {
//     const formData = new FormData();
//     formData.append("favorite_id", favoriteId);

//     try {
//       const response = await axios.delete(
//         `${process.env.REACT_APP_API_URL}/cust_api/remove_from_favorite`,
//         { data: formData }
//       );

//       if (response.data.status === 1) {
//         fetchData();
//       } else {
//         console.error("Failed to remove:", response.data.message);
//       }
//     } catch (error) {
//       console.error("Error unfavoriting:", error);
//     }
//   };

//   const handlePrev = (propertyId, imageCount) => {
//     setImageIndexes((prev) => ({
//       ...prev,
//       [propertyId]: prev[propertyId] === 0 ? imageCount - 1 : prev[propertyId] - 1,
//     }));
//   };

//   const handleNext = (propertyId, imageCount) => {
//     setImageIndexes((prev) => ({
//       ...prev,
//       [propertyId]: prev[propertyId] === imageCount - 1 ? 0 : prev[propertyId] + 1,
//     }));
//   };

//   const openShareModal1 = (url, propertyId) => {
//     setCurrentShareUrl(url);
//     setActiveShareId(propertyId);
//     setIsShareModalOpen(true);
//   };

//   const handleCloseShareModal = () => {
//     setIsShareModalOpen(false);
//     setActiveShareId(null);
//   };

//   return (
//     <div className="py-8 px-4 max-w-7xl mx-auto">
//       <h2 className="text-3xl font-bold mb-6">My Favourites</h2>

//       <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6">
//         {prop.map((property) => {
//           const propertyImages = property.property_images || [];
//           const currentIndex = imageIndexes[property._id] || 0;
//           const currentImage =
//             propertyImages[currentIndex]?.image || property.cover_image;

//           return (
//             <div key={property._id} className="bg-white rounded-2xl shadow-md overflow-hidden border relative">
//               <div className="relative">
//                 <Link to={`/propertydetails/${property._id}`}>
//                   <img
//                     src={
//                       currentImage?.startsWith("http")
//                         ? currentImage
//                         : `${process.env.REACT_APP_API_URL}${currentImage}`
//                     }
//                     alt={property.property_name}
//                     className="w-full h-64 object-cover"
//                   />
//                 </Link>

//                 {propertyImages.length > 1 && (
//                   <>
//                     <button
//                       onClick={(e) => {
//                         e.stopPropagation();
//                         handlePrev(property._id, propertyImages.length);
//                       }}
//                       className="absolute top-1/2 left-2 transform -translate-y-1/2 bg-white text-black px-2 py-1 rounded shadow"
//                     >
//                       <b>&#x3008;</b>
//                     </button>
//                     <button
//                       onClick={(e) => {
//                         e.stopPropagation();
//                         handleNext(property._id, propertyImages.length);
//                       }}
//                       className="absolute top-1/2 right-2 transform -translate-y-1/2 bg-white text-black px-2 py-1 rounded shadow"
//                     >
//                       <b>&#x232A;</b>
//                     </button>
//                   </>
//                 )}

//                 <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex space-x-1">
//                   {propertyImages.map((_, index) => (
//                     <span
//                       key={index}
//                       onClick={(e) => {
//                         e.stopPropagation();
//                         setImageIndexes((prev) => ({
//                           ...prev,
//                           [property._id]: index,
//                         }));
//                       }}
//                       className={`w-2 h-2 rounded-full cursor-pointer ${index === currentIndex ? "bg-white" : "bg-gray-400"}`}
//                     ></span>
//                   ))}
//                 </div>

//                 <div className="absolute top-3 left-3 space-x-2 flex">
//                   <span className="bg-black/50 text-white text-xs px-2 py-1 rounded-full">
//                     {property?.days_since_created ?? 0} days on Houzza
//                   </span>
//                   <span className="bg-black/50 text-white text-xs px-2 py-1 rounded-full flex items-center">
//                     <Camera size={14} className="mr-1" /> Virtual Tour
//                   </span>
//                 </div>
// <div className="absolute top-3 right-3 flex space-x-2">
//   <button className="bg-white p-2 rounded-full shadow"
//     onClick={() => handleUnfavorite(property.favorite_id)}>
//     <Heart size={18} color="gary" fill="red" />
//   </button>
// </div>

//                 {/* Labels */}
//                 <div className="absolute bottom-0 left-0 flex space-x-2">
//                   <span
//                     className={`text-white text-xs px-3 py-1 rounded-ss-lg ${property.property_category_type === "Buy"
//                       ? "bg-green-500"
//                       : property.property_category_type === "Rent"
//                         ? "bg-blue-500"
//                         : "bg-gray-400"
//                       }`}
//                   >
//                     {property.property_category_type === "Buy"
//                       ? "For Buy"
//                       : property.property_category_type === "Rent"
//                         ? "For Rent"
//                         : "UNKNOWN"}
//                   </span>
//                 </div>
//                 <div className="absolute bottom-0 right-0">
//                   <span className="bg-yellow-400 text-gray-900 text-xs px-3 py-1 rounded-ss-lg">
//                     FEATURED
//                   </span>
//                 </div>
//               </div>

//               <div className="p-1">
//                 <div className="flex justify-between items-start mb-1">
//                   <h3 className="text-xl font-semibold">
//                     {property.property_name}
//                   </h3>
//                   <PiShareNetworkLight
//                     className="text-gray-500bg-white p-2 rounded shadow cursor-pointer"
//                     size={32}
//                     onClick={() =>
//                       openShareModal1(
//                         `${window.location.origin}/property/${property._id}`,
//                         property._id
//                       )
//                     }
//                   />
//                 </div>

//                 {isShareModalOpen && activeShareId === property._id && (
//                   <div className="absolute z-50 right-0">
//                     <ShareModal
//                       currentShareUrl={currentShareUrl}
//                       closeShareModal={handleCloseShareModal}
//                       copyLink={() => {
//                         navigator.clipboard.writeText(currentShareUrl);
//                         alert("Link copied!");
//                       }}
//                     />
//                   </div>
//                 )}

//                 <div className="flex items-center text-gray-700 text-sm space-x-4 mb-2">
//                   <div className="flex items-center gap-1">
//                     <Home size={16} className="text-purple-600" />
//                     {property.property_category_type === "Rent" ? (
//                       <>
//                         ₹ {property.rent}
//                         {property.rent_duration && property.rent_duration !== "N/A"
//                           ? ` / ${property.rent_duration}`
//                           : ""}
//                       </>
//                     ) : (
//                       property.property_price &&
//                       property.property_price !== "N/A" && (
//                         <>₹ {property.property_price}</>
//                       )
//                     )}
//                   </div>
//                   <div className="flex items-center gap-1">
//                     <Home size={16} className="text-purple-600" /> {property.bhk_type}
//                   </div>
//                   <div className="flex items-center gap-1">
//                     <Ruler size={16} className="text-purple-600" /> {property.area} {property.area_in}
//                   </div>
//                 </div>

//                 <p className="text-gray-500 text-sm">{property.furnishing}</p>
//                 <p className="text-gray-500 text-sm mb-2">{property.address}</p>


//                 <div className="flex items-center gap-3 mt-4">
//                   <div className="w-10 h-10 rounded-full overflow-hidden">
//                     <img
//                       src={property.owner_Photo || "https://source.unsplash.com/40x40/?person"}
//                       alt="Photo"
//                       className="w-full h-full object-cover"
//                     />
//                   </div>
//                   <div>
//                     <p className="text-sm font-medium leading-tight">{property.user_name}</p>
//                     <p className="text-xs text-gray-500">{property.user_type}</p>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           );
//         })}
//       </div>

//       {/* Pagination */}
//       <div className="flex justify-center items-center mt-8 space-x-2">
//         <button
//           onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
//           disabled={currentPage === 1}
//           className="w-10 h-10 flex items-center justify-center rounded-full border border-gray-400 text-gray-600 disabled:opacity-50"
//         >
//           {"<"}
//         </button>
//         {Array.from({ length: totalPages }, (_, index) => (
//           <button
//             key={index + 1}
//             onClick={() => setCurrentPage(index + 1)}
//             className={`w-10 h-10 flex items-center justify-center rounded-full border transition-all duration-200 ${currentPage === index + 1
//               ? "border-purple-600 text-purple-600 font-semibold"
//               : "border-gray-400 text-gray-600"
//               }`}
//           >
//             {index + 1}
//           </button>
//         ))}
//         <button
//           onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
//           disabled={currentPage === totalPages}
//           className="w-10 h-10 flex items-center justify-center rounded-full border border-gray-400 text-gray-600 disabled:opacity-50"
//         >
//           {">"}
//         </button>
//       </div>
//     </div>
//   );
// };

// export default MyFavourite;



import React, { useState, useEffect } from "react";
import { Heart, Camera, Home, Ruler } from "lucide-react";
import { PiShareNetworkLight } from "react-icons/pi";
import axios from "axios";
import ShareModal from "../containers/ShareModal";
import { Link } from "react-router-dom";
import { User } from "@phosphor-icons/react";


const MyFavourite = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const propPerPage = 3;
  const [prop, setProp] = useState([]);
  const [totalPages, setTotalPages] = useState(1);
  const [errorMsg, setErrorMsg] = useState("");
  const [currentShareUrl, setCurrentShareUrl] = useState("");
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [activeShareId, setActiveShareId] = useState(null);
  const [imageIndexes, setImageIndexes] = useState({});
  const [slideInterval, setSlideInterval] = useState(null);

  const userId = sessionStorage.getItem("accessToken");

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
        const totalCount = data.total_count || 0;
        setTotalPages(Math.ceil(totalCount / propPerPage));

        // Initialize image index per property
        const newIndexes = {};
        data.data.forEach((property) => {
          newIndexes[property._id] = 0;
        });
        setImageIndexes(newIndexes);

        setErrorMsg("");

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
        setProp([]);
        setTotalPages(1);
        setErrorMsg("No favorite properties found.");
      }
    } catch (error) {
      console.error("Error fetching favorite properties:", error);
      setErrorMsg("Something went wrong while fetching data.");
    }
  };

  useEffect(() => {
    fetchData();
  }, [currentPage, userId]);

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

  return (
    <div className="py-8 px-4 max-w-7xl mx-auto">
      <h2 className="text-3xl font-bold mb-6">My Favourites</h2>

      {errorMsg && <p className="text-red-500 mb-4">{errorMsg}</p>}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {prop.map((property) => {
          const propertyImages = property.property_images || [];
          const currentIndex = imageIndexes[property._id] || 0;
          const currentImage =
            propertyImages[currentIndex]?.image || property.cover_image;

          return (
            <div key={property._id} className="bg-white rounded-2xl shadow-md overflow-hidden border relative">
              <div className="relative">
                <Link to={`/propertydetails/${property._id}`}>
                  <img
                    src={
                      currentImage?.startsWith("http")
                        ? currentImage
                        : `${process.env.REACT_APP_API_URL}${currentImage}`
                    }
                    alt={property.property_name}
                    className="w-full h-64 object-cover"
                  />
                </Link>
                <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex space-x-1">
                  {propertyImages.map((_, index) => (
                    <span
                      key={index}
                      onClick={(e) => {
                        e.stopPropagation();
                        setImageIndexes((prev) => ({
                          ...prev,
                          [property._id]: index,
                        }));
                      }}
                      className={`w-2 h-2 rounded-full cursor-pointer ${index === currentIndex ? "bg-white" : "bg-gray-400"
                        }`}
                    ></span>
                  ))}
                </div>

                <div className="absolute top-3 left-3 space-x-2 flex">
                  <span className="bg-black/50 text-white text-xs px-2 py-1 rounded-full">
                    {property?.days_since_created ?? 0} days on Houzza
                  </span>
                  <span className="bg-black/50 text-white text-xs px-2 py-1 rounded-full flex items-center">
                    <Camera size={14} className="mr-1" /> Virtual Tour
                  </span>
                </div>
                <div className="absolute top-3 right-3 flex space-x-2">
                  <button className="bg-white p-2 rounded-full shadow"
                    onClick={() => handleUnfavorite(property.favorite_id)}>
                    <Heart size={18} color="gary" fill="red" />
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
                  <span className="bg-yellow-400 text-gray-900 text-xs px-3 py-1 rounded-ss-lg">
                    FEATURED
                  </span>
                </div>
              </div>

              <div className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-lg font-semibold">{property.property_name}</h3>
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
                        ₹ {property.rent}
                        {property.rent_duration &&
                          property.rent_duration !== "N/A"
                          ? ` / ${property.rent_duration}`
                          : ""}
                      </>
                    ) : (
                      property.property_price &&
                      property.property_price !== "N/A" && (
                        <>₹ {property.property_price}</>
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
