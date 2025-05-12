// import React, { useEffect, useState } from "react";
// import { AiOutlineUser } from "react-icons/ai";

// import { FaSearch, FaPhoneAlt, FaEnvelope, FaSort } from "react-icons/fa";
// import { HouseSimple, Eye, IdentificationCard, User, CloudArrowUp } from "@phosphor-icons/react";
// import { FiSmartphone } from "react-icons/fi";

// import axios from "axios";


// const MyLeads = () => {
//   const [currentPage, setCurrentPage] = useState(1);
//   const [totalCount, setTotalCount] = useState(0);
//   const [search, setSearch] = useState("");
//   const [sortBy, setSortBy] = useState("latest");
//   const user_id=sessionStorage.getItem('accessToken');
//   const [leads, setLeads] = useState([]);
//   const itemsPerPage = 10;
//   const totalPages = Math.ceil(totalCount / itemsPerPage);

//   useEffect(() => {
//     const fetchLeads = async () => {
//       const formData = new FormData();
//       formData.append("user_id", user_id);
//       formData.append("page",currentPage );
//       formData.append("page_size", itemsPerPage );
//       formData.append("search", search);
//       formData.append("sortby", sortBy);

//       try {
//         const response = await axios.post(
//           `${process.env.REACT_APP_API_URL}/cust_api/get_property_enquiry`,
//           formData
//         );

//         if (response.data.status === 1) {
//           const formattedLeads = response.data.data.map((item, index) => ({
//             id: index + 1,
//             name: item.name,
//             type: item.user_type || "Individual",
//             phone: item.contact_number,
//             status: item.enquiry_property_category_type, 
//             title: item.enquiry_property_name,
//             location: item.enquiry_address,
//             price: `₹${item.enquiry_property_price}`,
//             receivedOn: new Date(item.created_at).toLocaleDateString("en-GB", {
//               day: "2-digit",
//               month: "short",
//               year: "numeric",
//             }),
//             message: item.message,
//             image: item.enquiry_cover_image
//               ? `${process.env.REACT_APP_API_URL}/${item.enquiry_cover_image}`
//               : "",
//           }));

//           setLeads(formattedLeads);
//           setTotalCount(response.data.total_count);
//         }
//       } catch (error) {
//         console.error("Error fetching leads:", error);
//       }
//     };

//     fetchLeads();
//   }, [currentPage, search, sortBy]);


//   useEffect(() => {
//     const fetchLeads = async () => {
//       const formData = new FormData();
//       formData.append("user_id", user_id);
//       formData.append("page",currentPage );
//       formData.append("page_size", itemsPerPage );
//       formData.append("search", search);
//       formData.append("sortby", sortBy);

//       try {
//         const response = await axios.post(
//           `${process.env.REACT_APP_API_URL}/cust_api/get_property_enquiry`,
//           formData
//         );

//         if (response.data.status === 1) {
//           const formattedLeads = response.data.data.map((item, index) => ({
//             id: index + 1,
//             name: item.name,
//             type: item.user_type || "Individual",
//             phone: item.contact_number,
//             status: item.enquiry_property_category_type, 
//             title: item.enquiry_property_name,
//             location: item.enquiry_address,
//             price: `₹${item.enquiry_property_price}`,
//             receivedOn: new Date(item.created_at).toLocaleDateString("en-GB", {
//               day: "2-digit",
//               month: "short",
//               year: "numeric",
//             }),
//             message: item.message,
//             image: item.enquiry_cover_image
//               ? `${process.env.REACT_APP_API_URL}/${item.enquiry_cover_image}`
//               : "",
//           }));

//           setLeads(formattedLeads);
//           setTotalCount(response.data.total_count);
//         }
//       } catch (error) {
//         console.error("Error fetching leads:", error);
//       }
//     };

//     fetchLeads();
//   }, [currentPage, search, sortBy]);


//   return (
//     <>
//       <div className="p-6 max-w-6xl mx-auto">
//         {/* Header Section */}
//         <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
//           <h2 className="text-2xl font-semibold">View Leads</h2>
//           <div className="flex items-center gap-4 mt-3 md:mt-0">
//             <div className="relative">
//               <input
//                 type="text"
//                 placeholder="Search listing"
//                 className="border rounded-lg pl-10 pr-4 py-2 w-72 outline-none"
//                 value={search}
//                 onChange={(e) => {
//                   setSearch(e.target.value);
//                   setCurrentPage(1);
//                 }}
//               />
//               <FaSearch className="absolute left-3 top-3 text-gray-500" />
//             </div>
//             <button className="flex items-center gap-2 border rounded-lg px-4 py-2 text-gray-600"
//              onClick={() => {
//               setSortBy(prev => (prev === "latest" ? "oldest" : "latest"));
//               setCurrentPage(1); // reset to first page when sorting
//             }}>
//               <FaSort /> Sort by: <span className="font-semibold">{sortBy}</span>
//             </button>
//           </div>
//         </div>

//         {/* Leads List */}
//         {leads.map((lead) => (
//           <div
//             key={lead.id}
//             className="bg-white  rounded-lg p-3 mb-4 border"
//           >
//             {/* Top Section */}
//             <div className="flex justify-between items-center">
//               <div className="flex items-center gap-4">
//                 <div className="bg-purple-100 p-2 rounded-full">
//                   <User className="text-purple-500 text-4xl"/>
//                 </div>
//                 <div className="mt-3">
//                   <p className="font-semibold mb-0">{lead.name}</p>
//                   <p className="text-gray-500 text-sm">{lead.type}</p>
//                 </div>
//               </div>
//               <div className="flex items-center gap-6 ">
//                 <a
//                   href={`tel:${lead.phone}`}
//                   className="flex items-center gap-1 mr-20 text-purple-500 no-underline hover:no-underline hover:text-purple-700"
//                 >
//                   <FiSmartphone /> {lead.phone}
//                 </a>
//               </div>
//             </div>

//             <hr className="my-4" />

//             {/* Property Details */}
//             <div className="flex gap-4 relative">
//               <div className="relative w-36 h-24">
//                 <img
//                   src={lead.image}
//                   alt={lead.title}
//                   className="w-full h-full object-cover rounded-md"
//                 />
//                 <span className="absolute top-0 left-0 bg-blue-600 text-white text-xs font-semibold px-2 py-1 rounded-md">
//                   {lead.status}
//                 </span>
//               </div>
//               <div className="flex-1">
//                 <p className="font-semibold mb-0">{lead.title}</p>
//                 <p className="text-gray-500 text-sm">{lead.location}</p>
//                 <p className="text-black font-semibold">{lead.price}</p>
//               </div>
//               <div className="text-right text-gray-500">
//                 <p className="text-sm">Received On</p>
//                 <p className="font-semibold">{lead.receivedOn}</p>
//               </div>
//             </div>

//             {/* Message */}
//             <div className="mt-3">
//               <p className="text-gray-500 text-sm">Message</p>
//               <p className="text-gray-700">{lead.message}</p>
//             </div>
//           </div>
//         ))}
//       </div>
//       {/* Pagination */}
//       <div className="flex justify-center items-center space-x-3 mt-6">
//         <button
//           className={`px-3 py-2 border rounded-full ${
//             currentPage === 1
//               ? "text-gray-400 cursor-not-allowed"
//               : "hover:bg-gray-100"
//           }`}
//           onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
//           disabled={currentPage === 1}
//         >
//           &lt;
//         </button>

//         {[...Array(totalPages)].map((_, index) => (
//           <button
//             key={index}
//             className={`w-10 h-10 flex items-center justify-center rounded-full text-lg font-medium ${
//               currentPage === index + 1
//                 ? "border-2 border-purple-600 text-purple-600"
//                 : "text-gray-500 hover:bg-gray-100"
//             }`}
//             onClick={() => setCurrentPage(index + 1)}
//           >
//             {index + 1}
//           </button>
//         ))}

//         <button
//           className={`px-3 py-2 border rounded-full ${
//             currentPage === totalPages
//               ? "text-gray-400 cursor-not-allowed"
//               : "hover:bg-gray-100"
//           }`}
//           onClick={() =>
//             setCurrentPage((prev) => Math.min(prev + 1, totalPages))
//           }
//           disabled={currentPage === totalPages}
//         >
//           &gt;
//         </button>
//       </div>
//     </>
//   );
// };
// export default MyLeads;


import React, { useEffect, useState } from "react";
import { FaSearch, FaSort } from "react-icons/fa";
import { FiSmartphone } from "react-icons/fi";
import { User } from "@phosphor-icons/react";
import axios from "axios";

const MyLeads = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("latest");
  const [leads, setLeads] = useState([]);
  const [activeTab, setActiveTab] = useState("property");
  const user_id = sessionStorage.getItem("accessToken");

  const itemsPerPage = 10;
  const totalPages = Math.ceil(totalCount / itemsPerPage);

  useEffect(() => {
    const fetchLeads = async () => {
      const formData = new FormData();
      formData.append("user_id", user_id);
      formData.append("page", currentPage);
      formData.append("page_size", itemsPerPage);
      formData.append("search", search);
      formData.append("sortby", sortBy);

      const endpoint =
        activeTab === "property"
          ? "/cust_api/get_property_enquiry"
          : "/cust_api/get_project_enquiry";

      try {
        const response = await axios.post(
          `${process.env.REACT_APP_API_URL}${endpoint}`,
          formData
        );

        if (response.data.status === 1) {
          const formattedLeads = response.data.data.map((item, index) => {
            const isProperty = !!item.enquiry_property_name || !!item.enquiry_property_price;
            const isProject = !!item.enquiry_average_project_price || !!item.enquiry_project_name;

            return {
              id: index + 1,
              name: item.name,
              type: item.user_type || "Individual",
              phone: item.contact_number,
              status: item.enquiry_property_category_type,
              title: item.enquiry_property_name || item.enquiry_project_name,
              location: item.enquiry_address || item.enquiry_address || "Not provided",
              price: isProperty
                ? `₹${Number(item.enquiry_property_price).toLocaleString("en-IN")}`
                : isProject
                  ? `₹${Number(item.enquiry_average_project_price).toLocaleString("en-IN")}`
                  : "N/A",
              receivedOn: new Date(item.created_at).toLocaleDateString("en-GB", {
                day: "2-digit",
                month: "short",
                year: "numeric",
                rent: item.enquiry_property_rent,
                rent_duration: item.enquiry_property_rent_duration
              }),
              message: item.message || "",
              image: item.enquiry_cover_image
            };
          });
          setLeads(formattedLeads);
          setTotalCount(response.data.total_count);
        }
      } catch (error) {
        console.error("Error fetching leads:", error);
      }
    };

    fetchLeads();
  }, [currentPage, search, sortBy, activeTab]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);


  return (
    <>
      <div className="p-6 max-w-6xl mx-auto">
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
            Leads on Property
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
            Leads on Project
          </button>
        </div>

        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
          <h2 className="text-2xl font-semibold">View Leads</h2>
          <div className="flex items-center gap-4 mt-3 md:mt-0">
            <div className="relative">
              <input
                type="text"
                placeholder="Search listing"
                className="border rounded-lg pl-10 pr-4 py-2 w-72 outline-none"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setCurrentPage(1);
                }}
              />
              <FaSearch className="absolute left-3 top-3 text-gray-500" />
            </div>
            <button
              className="flex items-center gap-2 border rounded-lg px-4 py-2 text-gray-600"
              onClick={() => {
                setSortBy((prev) => (prev === "latest" ? "oldest" : "latest"));
                setCurrentPage(1);
              }}
            >
              <FaSort /> Sort by:{" "}
              <span className="font-semibold">{sortBy}</span>
            </button>
          </div>
        </div>

        {/* Leads List */}
        {leads.map((lead) => (
          <div key={lead.id} className="bg-white rounded-lg p-3 mb-4 border">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-4">
                <div className="bg-purple-100 p-2 rounded-full">
                  <User className="text-purple-500 text-4xl" />
                </div>
                <div className="mt-3">
                  <p className="font-semibold mb-0">{lead.name}</p>
                  <p className="text-gray-500 text-sm">{lead.type}</p>
                </div>
              </div>
              <a
                href={`tel:${lead.phone}`}
                className="flex items-center gap-1 mr-20 text-purple-500"
              >
                <FiSmartphone /> {lead.phone}
              </a>
            </div>

            <hr className="my-4" />

            <div className="flex gap-4 relative">
              <div className="relative w-36 h-24">
                <img
                  src={
                    lead?.image
                      ? `http://13.127.244.70:4444/media/${lead.image}`
                      : "https://via.placeholder.com/400x300?text=No+Image"
                  }
                  alt={lead?.title || "Image"}
                  className="w-full h-full object-cover rounded-md"
                />
                {activeTab === "property"
                  && (
                    <span
                      className={`absolute top-0 left-0 text-white text-xs font-semibold px-2 py-1 rounded-md ${lead.status === "Buy"
                        ? "bg-green-600"
                        : lead.status === "Rent"
                          ? "bg-blue-600"
                          : lead.status === "Residential"
                            ? "bg-purple-600"
                            : "bg-yellow-600"
                        }`}
                    >
                      {lead.status === "Buy"
                        ? "For Buy"
                        : lead.status === "Rent"
                          ? "For Rent"
                          : lead.status === "Residential"
                            ? "Residential"
                            : "Commercial"}
                    </span>
                  )}
              </div>
              <div className="flex-1">
                <p className="font-semibold mb-0">{lead.title}</p>
                <p className="text-gray-500 text-sm">{lead.location}</p>
                {lead.status === "Rent" ? (
                  <p className="text-black font-semibold">
                    ₹{lead.rent} / {lead.rent_duration}
                  </p>
                ) : (
                  <p className="text-black font-semibold">{lead.price}</p>
                )}
              </div>
              <div className="text-right text-gray-500">
                <p className="text-sm">Received On</p>
                <p className="font-semibold">{lead.receivedOn}</p>
              </div>
            </div>

            <div className="mt-3">
              <p className="text-gray-500 text-sm">Message</p>
              <p className="text-gray-700">{lead.message}</p>
            </div>
          </div>
        ))}

        {/* Pagination */}
        <div className="flex justify-center items-center space-x-3 mt-6">
          <button
            className={`px-3 py-2 border rounded-full ${currentPage === 1
              ? "text-gray-400 cursor-not-allowed"
              : "hover:bg-gray-100"
              }`}
            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
          >
            &lt;
          </button>

          {[...Array(totalPages)].map((_, index) => (
            <button
              key={index}
              className={`w-10 h-10 flex items-center justify-center rounded-full text-lg font-medium ${currentPage === index + 1
                ? "border-2 border-purple-600 text-purple-600"
                : "text-gray-500 hover:bg-gray-100"
                }`}
              onClick={() => setCurrentPage(index + 1)}
            >
              {index + 1}
            </button>
          ))}

          <button
            className={`px-3 py-2 border rounded-full ${currentPage === totalPages
              ? "text-gray-400 cursor-not-allowed"
              : "hover:bg-gray-100"
              }`}
            onClick={() =>
              setCurrentPage((prev) => Math.min(prev + 1, totalPages))
            }
            disabled={currentPage === totalPages}
          >
            &gt;
          </button>
        </div>
      </div>
    </>
  );
};

export default MyLeads;
