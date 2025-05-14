// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import { AiOutlineUser } from "react-icons/ai";
// import { FaSearch, FaPhoneAlt, FaRegEnvelope, FaSort } from "react-icons/fa";
// import { FiSmartphone } from "react-icons/fi";
// import { User } from "@phosphor-icons/react";
// import { IoCloseCircleOutline } from "react-icons/io5";
// import { toast, ToastContainer } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";
// import GetScheduleModal from "../containers/GetScheduleModal";

//   const MyVirtualTour = () => {
//     const [activeTab, setActiveTab] = useState("sent");
//     const [appointments, setAppointments] = useState([]);
//     const user_id = sessionStorage.getItem("accessToken");
//     const [activeFilter, setActiveFilter] = useState("all");
//     const [isModalOpen, setIsModalOpen] = useState(false);
//     const [currentPage, setCurrentPage] = useState(1);
//     const [senttotalCount, setSendTotalCount] = useState(0);
//     const [recivetotalCount, setReciveTotalCount] = useState(0);
//     const [totalCount, setTotalCount] = useState(0);
//     const itemsPerPage = 5;
//     const totalPages = Math.ceil(totalCount / itemsPerPage);
//     const [showModal, setShowModal] = useState(false);
//     const [selectedAppointment, setSelectedAppointment] = useState(null);
//     const [showPhone, setShowPhone] = useState(false);


//     useEffect(() => {
//       const fetchAppointments = async () => {
//         const formData = new FormData();

//         // Conditional formData field based on activeTab
//         if (activeTab === "sent") {
//           formData.append("user_id", user_id);
//         } else if (activeTab === "received") {
//           formData.append("property_owner_id", user_id);
//         }

//         formData.append("page", currentPage);
//         formData.append("page_size", itemsPerPage);

//     try {
//       const response = await axios.post(
//         `${process.env.REACT_APP_API_URL}/cust_api/get_virtual_tour_schedule`,
//         formData
//       );

//       const mappedAppointments = response.data.data.map((item) => {
//         // Use the correct user info depending on the tab
//         const userInfo =
//         activeTab === "sent"
//           ? item.property_owner_details
//           : item.user_details;

//         let status = item.status || "Pending";
//         let borderColor = {
//           Booked: "border-yellow-400",
//           Accepted: "border-green-400",
//           Rejected: "border-red-400",
//         }[status] || "border-yellow-400";

//         // Determine type based on property_type
//         const type = item.property_details?.property_category_type === "Buy"
//         ? "FOR BUY"
//         : item.property_details?.property_category_type === "Rent"
//         ? "FOR RENT"
//         : "FOR VIRTUAL TOUR"; 

//         return {
//           id: item._id,
//           user_id: item.user_id,
//           property_id:item.property_id,
//           property_owner_id:item.property_owner_id,
//           name: userInfo?.full_name || "N/A",
//           role: userInfo?.user_type || "N/A",
//           phone: userInfo?.mobile_number || "N/A",
//           email: userInfo?.email || "N/A",
//           status: item.status,
//           date: new Date(item.schedule_date).toLocaleDateString("en-IN", {
//             day: "2-digit",
//             month: "short",
//             year: "numeric",
//           }),
//           time: item.timeslot,
//           type: type,
//           property_name: item.property_details.property_name,
//           price: `₹${item.property_details.property_price}/month`,
//           location: item.property_details.address,
//           borderColor,
//           image: item.property_details.cover_image
//             ? `${process.env.REACT_APP_API_URL}/${item.property_details.cover_image}`
//             : "https://via.placeholder.com/300x200?text=No+Image",
//         };
//       });

//       setAppointments(mappedAppointments);
//       setTotalCount(response.data.total_count);
//       const totalPages = Math.ceil(totalCount / itemsPerPage);

//     } catch (error) {
//       console.error("Error fetching appointments:", error);
//     }
//   };

//   fetchAppointments();
// }, [currentPage,user_id, activeTab]);


//       // Sent Invitation API
//       const handleSend = async () => {
//         try {
//           const formData = new FormData();
//           formData.append("user_id", user_id);

//           const send_res = await axios.post(
//             `${process.env.REACT_APP_API_URL}/cust_api/get_virtual_tour_schedule`,
//             formData
//           );

//           if (send_res.data && send_res.data.total_count !== undefined) {
//             setSendTotalCount(send_res.data.total_count);
//           }
//         } catch (err) {
//           console.error("Error fetching sent invitations:", err);
//         }
//       };

//       // Received Invitation API
//       const handleReceive = async () => {
//         try {
//           const formData = new FormData();
//           formData.append("property_owner_id", user_id);

//           const recive_res = await axios.post(
//             `${process.env.REACT_APP_API_URL}/cust_api/get_virtual_tour_schedule`,
//             formData
//           );

//           if (recive_res.data && recive_res.data.total_count !== undefined) {
//             setReciveTotalCount(recive_res.data.total_count);
//           }
//         } catch (err) {
//           console.error("Error fetching received invitations:", err);
//         }
//       };

//       // On load
//       useEffect(() => {
//           handleSend();
//           handleReceive();
//       });

//       const handleStatusUpdate = async (tour_schedule_id, status) => {
//         try {
//           const formData = new FormData();
//           formData.append("tour_schedule_id", tour_schedule_id);
//           formData.append("status", status); // Accepted or Rejected

//           const response = await axios.post(
//             `${process.env.REACT_APP_API_URL}/cust_api/update_tour_status`,
//             formData
//           );

//           if (response.status === 200) {
//             toast.success(`Tour ${status} successfully!`);
//             // Refresh data
//             setAppointments((prev) =>
//               prev.map((appt) =>
//                 appt.id === tour_schedule_id ? { ...appt, status } : appt
//               )
//             );
//           }
//         } catch (error) {
//           console.error("Status update failed:", error);
//           toast.error("Failed to update tour status.");
//         }
//       };

//       const handleRescheduleClick = (appointment) => {
//         setSelectedAppointment(appointment);
//         setShowModal(true);
//       };

//       const filteredSentAppointments = appointments.filter((appointment) =>
//         activeFilter === "all"
//           ? true
//           : appointment.status.toLowerCase() === activeFilter
//       );

//       const filteredReceivedAppointments = appointments.filter((appointment) => {
//         const status = appointment.status.toLowerCase();

//         if (activeFilter === "all") return true;

//         if (activeFilter === "new leads") {
//           return status !== "accepted" && status !== "rejected";
//         }

//         return status === activeFilter;
//       });

//   return (
//     <>
//       <div className="p-6 max-w-6xl mx-auto">
//         <h2 className="text-2xl font-semibold">Virtual Appointment</h2>

//         <div className="flex gap-6 mt-4 border-b">
//           <button
//             className={`pb-2 font-medium text-lg ${
//               activeTab === "sent"
//                 ? "text-purple-600 border-b-2 border-purple-600"
//                 : "text-gray-500"
//             }`}
//             onClick={() => setActiveTab("sent")}
//           >
//             Sent Invitations{" "}
//             <span className="text-black p-1 bg-green-400 rounded-full"> {senttotalCount.toString().padStart(2, "0")}</span>
//           </button>
//           <button
//             className={`pb-2 font-medium text-lg ${
//               activeTab === "received"
//                 ? "text-purple-600 border-b-2 border-purple-600"
//                 : "text-gray-500"
//             }`}
//             onClick={() => setActiveTab("received")}
//           >
//             Received Invitations{" "}
//             <span className="text-black p-1 bg-green-400 rounded-full">{recivetotalCount.toString().padStart(2, "0")}</span>
//           </button>
//         </div>

//         {activeTab === "sent" && (
//           <>
//             <div className="flex gap-4 mt-4">
//               {["All", "Pending", "Accepted", "Rejected"].map((filter) => (
//                 <button
//                   key={filter}
//                   className={`px-4 py-2 rounded-3xl ${
//                     activeFilter === filter.toLowerCase()
//                       ? "bg-purple-100 text-purple-600"
//                       : "bg-gray-100 text-gray-500"
//                   }`}
//                   onClick={() => setActiveFilter(filter.toLowerCase())}
//                 >
//                   {filter}
//                 </button>
//               ))}
//             </div>

//             <div className="mt-6 space-y-4">
//               {filteredSentAppointments.map((appointment) => (
//                 <div
//                   key={appointment.id}
//                   className={`border-2 ${
//                     appointment.status === "Accepted"
//                       ? "border-green-400"
//                       : appointment.status === "Rejected"
//                       ? "border-red-400"
//                       : "border-yellow-400"
//                   } bg-white p-6 rounded-lg shadow-md`}
//                 >
//                   {/* Top Section: Name, Role, Phone, Email in a Row */}
//                   <div className="flex flex-wrap justify-between items-center border-b pb-3">
//                     {/* Name & Role with User Icon */}
//                     <div className="flex items-start gap-3">
//                       <div className="bg-purple-100 p-2 rounded-full">
//                         <User className="text-purple-500 text-4xl" />
//                       </div>
//                       <div>
//                         <span className="text-lg font-semibold block mb-0">
//                           {appointment.name}
//                         </span>
//                         <span className="text-gray-500 text-sm">
//                           {appointment.role}
//                         </span>
//                       </div>
//                     </div>

//                     {/* Contact Details */}
//                     <div className="flex items-center gap-20 text-sm">
//                       {/* Phone */}
//                       <div className="flex items-center gap-2">
//                         <FiSmartphone className="text-lg text-purple-600" />
//                         {showPhone ? (
//                           <span className="text-black">{appointment.phone}</span>
//                         ) : (
//                           <button
//                             onClick={() => setShowPhone(true)}
//                             className="bg-purple-600 text-white px-3 py-1 rounded-md text-sm"
//                           >
//                             Contact
//                           </button>
//                         )}

//                       </div>

//                       {/* Email */}
//                       {/* <div className="flex items-center gap-2 text-purple-600">
//                         <FaRegEnvelope  className="text-lg text-purple-600" />
//                         <span className="text-black">{appointment.email}</span>
//                       </div> */}
//                     </div>
//                   </div>

//                   {/* Bottom Section: Two Columns Layout */}
//                   <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
//                     {/* Left Column: Property Details */}
//                     <div className="flex items-start gap-4">
//                       {/* Image Wrapper with Appointment Type at the Top Left Corner */}
//                       <div className="relative w-32 h-24">
//                         <img
//                           src={appointment.image}
//                           alt="Property"
//                           className="w-full h-full object-cover rounded-lg"
//                         />
//                         <span
//                           className={`absolute top-0 left-0 text-white text-xs px-2 py-1 rounded-md ${
//                             appointment.type === "FOR BUY"
//                               ? "bg-green-500"
//                               : "bg-purple-500"
//                           }`}
//                         >
//                           {appointment.type}
//                         </span>
//                       </div>
//                       {/* Property Details */}
//                       <div>
//                         <h4 className="font-semibold mb-0">
//                           {appointment.property_name}
//                         </h4>
//                         <p className="text-gray-500">{appointment.location}</p>
//                         <p className="font-bold">{appointment.price}</p>
//                         {appointment.status === "Accepted" ? (
//                           <p className="text-green-600 font-medium mt-2 flex items-center gap-2">
//                             <span className="bg-green-100 px-2 py-1 rounded-md text-sm">
//                               Accepted
//                             </span>
//                             <span className="text-black">
//                             {appointment.date}
//                             </span>

//                           </p>
//                         ) : appointment.status === "Rejected" ? (
//                           <p className="text-red-600 font-medium mt-2 flex items-center gap-2">
//                             <span className="bg-red-100 px-2 py-1 rounded-md text-sm">
//                               Rejected
//                             </span>
//                             <span className="text-black">
//                             {appointment.date}
//                             </span>

//                           </p>
//                         ) : (
//                           <p className="text-yellow-600 font-medium mt-2">
//                             {appointment.status}  <span className="text-black"> {appointment.date}</span>
//                           </p>
//                         )}
//                       </div>
//                     </div>

//                     {/* Right Column: Appointment Details */}
//                     <div className="flex justify-between text-sm">
//                       {/* Left: Appointment Date */}
//                       <div className="text-gray-500 ">
//                         <p className="mb-0 ">Appointment Date:</p>
//                         <span className="text-black block font-bold">
//                           {appointment.date}
//                         </span>
//                       </div>

//                       {/* Right: Appointment Time */}
//                       <div className="text-gray-500">
//                         <p className="mb-0">Appointment Time:</p>
//                         <span className="text-black block font-bold">
//                           {appointment.time}
//                         </span>
//                       </div>
//                     </div>
//                   </div>
//                   {appointment.status === "Accepted" && (
//                     <div className="flex justify-end">
//                       <button
//                         className=" bg-white  text-purple-500 px-4 py-2 rounded-lg border-1 border-purple-500"
//                         onClick={() => setIsModalOpen(true)}
//                       >
//                         Go To Mobile App
//                       </button>
//                     </div>
//                   )}

//                   {/* Modal */}
//                   {isModalOpen && (
//                     <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
//                       <div className="bg-white p-6 rounded-2xl shadow-lg w-80 text-center relative">
//                         {/* Close Button */}
//                         <button
//                           onClick={() => setIsModalOpen(false)}
//                           className="absolute top-3 right-3 text-gray-500"
//                         >
//                           <IoCloseCircleOutline size={18} />
//                         </button>

//                         <h2 className="text-lg font-semibold">
//                           Go to Mobile App
//                         </h2>
//                         <p className="text-gray-500 text-sm mt-2">
//                           This feature works only in the Housezo App.
//                         </p>

//                         <button className="bg-purple-500 text-white w-full py-2 rounded-lg mt-4">
//                           Download
//                         </button>

//                         {/* App Store and Play Store Icons */}
//                         <div className="flex justify-center mt-3 space-x-4">
//                           <img
//                             src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
//                             alt="Google Play"
//                             className="h-10"
//                           />
//                           <img
//                             src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg"
//                             alt="App Store"
//                             className="h-10"
//                           />
//                         </div>
//                       </div>
//                     </div>
//                   )}

//                   {appointment.status === "Rejected" && (
//                     <div className="flex justify-end">
//                       <button 
//                         onClick={() => handleRescheduleClick(appointment)}
//                         className="bg-purple-500 text-white px-4 py-2 rounded-lg"
//                       >
//                         Resheduled Appointment
//                       </button>
//                     </div>
//                   )}
//                   {showModal && (
//                       <GetScheduleModal
//                         appointment={selectedAppointment}
//                         onClose={() => setShowModal(false)}
//                         activeTab={activeTab}
//                       />
//                         )}
//                 </div>
//               ))}
//             </div>
//           </>
//         )}

//         {activeTab === "received" && (
//           <>
//             {/* Filter Buttons */}
//             <div className="flex gap-4 mt-4">
//               {["All", "New Leads", "Accepted", "Rejected"].map((filter) => (
//                 <button
//                   key={filter}
//                   className={`px-4 py-2 rounded-3xl ${
//                     activeFilter === filter.toLowerCase()
//                       ? "bg-purple-100 text-purple-600"
//                       : "bg-gray-100 text-gray-500"
//                   }`}
//                   onClick={() => setActiveFilter(filter.toLowerCase())}
//                 >
//                   {filter}
//                 </button>
//               ))}
//             </div>

//             {/* Appointment Cards */}
//             <div className="mt-6 space-y-4">
//               {filteredReceivedAppointments.map((appointment) => (
//                 <div
//                   key={appointment.id}
//                   className={`border-2 ${
//                     appointment.status === "Accepted"
//                       ? "border-green-400"
//                       : appointment.status === "Rejected"
//                       ? "border-red-400"
//                       : "border-yellow-400"
//                   } bg-white p-6 rounded-lg shadow-md`}
//                 >
//                   {/* Top Section: Name, Role, Phone, Email */}
//                   <div className="flex flex-wrap justify-between items-center border-b pb-3">
//                     {/* Name & Role */}
//                     <div className="flex items-start gap-3">
//                       <div className="bg-purple-100 p-2 rounded-full">
//                         <User className="text-purple-500 text-4xl" />
//                       </div>
//                       <div>
//                         <span className="text-lg font-semibold block">
//                           {appointment.name}
//                         </span>
//                         <span className="text-gray-500 text-sm">
//                           {appointment.role}
//                         </span>
//                       </div>
//                     </div>

//                     {/* Contact Details */}
//                     <div className="flex items-center gap-20 text-sm">
//                       {/* Phone */}
//                       <div className="flex items-center gap-2">
//                         <FiSmartphone className="text-lg text-purple-600" />
//                         {showPhone ? (
//                           <span className="text-black">{appointment.phone}</span>
//                         ) : (
//                           <button
//                             onClick={() => setShowPhone(true)}
//                             className="bg-purple-600 text-white px-3 py-1 rounded-md text-sm"
//                           >
//                             Contact
//                           </button>
//                         )}

//                       </div>

//                       {/* Email */}
//                       {/* <div className="flex items-center gap-2 text-purple-600">
//                         <FaRegEnvelope className="text-lg text-purple-600" />
//                         <span className="text-black">{appointment.email}</span>
//                       </div> */}
//                     </div>
//                   </div>

//                   {/* Bottom Section: Two Columns Layout */}
//                   <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
//                     {/* Left Column: Property Details */}
//                     <div className="flex items-start gap-4">
//                       {/* Image Wrapper */}
//                       <div className="relative w-32 h-24">
//                         <img
//                           src={appointment.image}
//                           alt="Property"
//                           className="w-full h-full object-cover rounded-lg"
//                         />
//                         <span className="absolute top-2 left-2 bg-gray-800 text-white text-xs px-2 py-1 rounded-md">
//                           {appointment.type}
//                         </span>
//                       </div>
//                       {/* Property Details */}
//                       <div>
//                         <h4 className="font-semibold mb-0">
//                           {appointment.property_name}
//                         </h4>
//                         <p className="text-gray-500">{appointment.location}</p>
//                         <p className="font-bold">{appointment.price}</p>
//                         {appointment.status === "Accepted" ? (
//                           <p className="text-green-600 font-medium mt-2 flex items-center gap-2">
//                             <span className="bg-green-100 px-2 py-1 rounded-md text-sm">
//                               Accepted
//                             </span>
//                             <span className="text-black"> {appointment.date}</span>
//                           </p>
//                         ) : appointment.status === "Rejected" ? (
//                           <p className="text-red-600 font-medium mt-2 flex items-center gap-2">
//                             <span className="bg-red-100 px-2 py-1 rounded-md text-sm">
//                               Rejected
//                             </span>
//                             <span className="text-black"> {appointment.date}</span>
//                           </p>
//                         ) : (
//                           <p 
//                           className="text-yellow-600 font-medium mt-2">
//                             {appointment.status} 
//                             <span className="text-black"> {appointment.date}</span>
//                           </p>
//                         )}
//                       </div>
//                     </div>

//                     {/* Right Column: Appointment Details */}
//                     <div className="flex justify-between text-sm">
//                       <p className="text-gray-500">
//                         Appointment Date
//                         <span className="text-black block font-bold">
//                           {appointment.date}
//                         </span>
//                       </p>
//                       <p className="text-gray-500">
//                         Appointment Time
//                         <span className="text-black block font-bold">
//                           {appointment.time}
//                         </span>
//                       </p>
//                     </div>
//                   </div>

//                   {/* Action Buttons */}
//                   <div className="mt-4 flex gap-4 justify-end">
//                     {appointment.status === "Pending" ? (
//                       <>
//                         <button 
//                           className="bg-green-500 text-white px-4 py-2 rounded-md"
//                           onClick={() => handleStatusUpdate(appointment.id, "Accepted")}
//                         >
//                           Accept
//                         </button>
//                         <button 
//                           className="bg-red-500 text-white px-4 py-2 rounded-md"
//                           onClick={() => handleStatusUpdate(appointment.id, "Rejected")}
//                         >
//                           Reject
//                         </button>
//                         {/* <button 
//                             className="border border-purple-600 text-purple-600 px-4 py-2 rounded-md"
//                             onClick={() => handleRescheduleClick(appointment)}
//                           >
//                           Reschedule Appointment
//                         </button> */}
//                         {showModal && (
//                           <GetScheduleModal
//                             appointment={selectedAppointment}
//                             onClose={() => setShowModal(false)}
//                             activeTab={activeTab}
//                           />
//                         )}
//                       </>
//                     ) : (
//                       <>
//                         {appointment.status === "Accepted" && (
//                           <button className="bg-purple-600 text-white px-4 py-2 rounded-md">
//                             Go To Mobile App
//                           </button>
//                         )}

//                         {appointment.status === "Rejected" && (
//                           <div className="flex justify-end">
//                             {/* <button 
//                               className="bg-white  text-purple-500 px-4 py-2 rounded-lg border-1 border-purple-500 "
//                               onClick={() => handleRescheduleClick(appointment)}
//                             >
//                               Resheduled Appointment
//                             </button> */}
//                           </div>
//                         )}
//                         {showModal && (
//                           <GetScheduleModal
//                             appointment={selectedAppointment}
//                             onClose={() => setShowModal(false)}
//                             activeTab={activeTab}
//                           />
//                         )}
//                       </>
//                     )}
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </>
//         )}
//       </div>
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
// export default MyVirtualTour;













import React, { useEffect, useState } from "react";
import axios from "axios";
import { AiOutlineUser } from "react-icons/ai";
import { FaSearch, FaPhoneAlt, FaRegEnvelope, FaSort } from "react-icons/fa";
import { FiSmartphone } from "react-icons/fi";
import { User } from "@phosphor-icons/react";
import { IoCloseCircleOutline } from "react-icons/io5";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import GetScheduleModal from "../containers/GetScheduleModal";

const MyVirtualTour = () => {
  const [activeTab, setActiveTab] = useState("sent");
  const [appointments, setAppointments] = useState([]);
  const user_id = sessionStorage.getItem("accessToken");
  const [activeFilter, setActiveFilter] = useState("all");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [senttotalCount, setSendTotalCount] = useState(0);
  const [recivetotalCount, setReciveTotalCount] = useState(0);
  const [totalCount, setTotalCount] = useState(0);
  const itemsPerPage = 10;
  const totalPages = Math.ceil(totalCount / itemsPerPage);
  const [showModal, setShowModal] = useState(false);
  const [selectedAppointment, setSelectedAppointment] = useState(null);
  const [showPhone, setShowPhone] = useState(false);


  useEffect(() => {
    const fetchAppointments = async () => {
      const formData = new FormData();

      // Conditional formData field based on activeTab
      if (activeTab === "sent") {
        formData.append("property_owner_id", user_id);
      } else if (activeTab === "received") {
        formData.append("user_id", user_id);
      }

      formData.append("page", currentPage);
      formData.append("page_size", itemsPerPage);

      try {
        const response = await axios.post(
          `${process.env.REACT_APP_API_URL}/cust_api/get_virtual_tour_schedule`,
          formData
        );
        const mappedAppointments = response.data.data.map((item) => {
          // Use the correct user info depending on the tab
          const userInfo =
            activeTab === "sent" ? item.user_details : item.property_owner_details;

          let status = item.status || "Pending";
          let borderColor = {
            Booked: "border-yellow-400",
            Accepted: "border-green-400",
            Rejected: "border-red-400",
          }[status] || "border-yellow-400";

          // Common keys to be used in UI
          let appointmentData = {
            id: item._id,
            user_id: item.user_id,
            property_id: item.property_id,
            property_owner_id: item.property_owner_id,
            name: userInfo?.full_name || "N/A",
            role: userInfo?.user_type || "N/A",
            phone: userInfo?.mobile_number || "N/A",
            email: userInfo?.email || "N/A",
            status: item.status,
            date: new Date(item.schedule_date).toLocaleDateString("en-IN", {
              day: "2-digit",
              month: "short",
              year: "numeric",
            }),
            time: item.timeslot,
            time_unit: item.time_unit,
            borderColor

          };

          // If the tour type is Property, set the property details
          if (item.tour_type === "Property") {
            appointmentData = {
              ...appointmentData,
              property_name: item.property_details.property_name,
              price: `₹${item.property_details.property_price}`,
              location: item.property_details.address,
              type: item.property_details.property_category_type,
              image: item.property_details.cover_image,
              rent: item.property_details.rent,
              rent_duration: item.property_details.rent_duration
            };
          }
          // If the tour type is Project, set the project details
          else if (item.tour_type === "Project") {
            appointmentData = {
              ...appointmentData,
              property_name: item.project_details.project_name,
              price: `₹${item.project_details.average_project_price}`,
              location: item.project_details.address,
              image: item.project_details.cover_image

            };
          }

          return appointmentData;
        });


        setAppointments(mappedAppointments);
        setTotalCount(response.data.total_count);
        const totalPages = Math.ceil(totalCount / itemsPerPage);

      } catch (error) {
        console.error("Error fetching appointments:", error);
      }
    };

    fetchAppointments();
  }, [currentPage, user_id, activeTab, totalCount, itemsPerPage]);



  // // Sent Invitation API
  const handleSend = async () => {
    try {
      const formData = new FormData();
      formData.append("property_owner_id", user_id);

      const send_res = await axios.post(
        `${process.env.REACT_APP_API_URL}/cust_api/get_virtual_tour_schedule`,
        formData
      );

      if (send_res.data && send_res.data.total_count !== undefined) {
        setSendTotalCount(send_res.data.total_count);
      }
    } catch (err) {
      console.error("Error fetching sent invitations:", err);
    }
  };


  // Received Invitation API
  const handleReceive = async () => {
    try {
      const formData = new FormData();
      formData.append("user_id", user_id);

      const recive_res = await axios.post(
        `${process.env.REACT_APP_API_URL}/cust_api/get_virtual_tour_schedule`,
        formData
      );

      if (recive_res.data && recive_res.data.total_count !== undefined) {
        setReciveTotalCount(recive_res.data.total_count);
      }
    } catch (err) {
      console.error("Error fetching received invitations:", err);
    }
  };

  // On load
  useEffect(() => {
    handleSend();
    handleReceive();
  });

  const handleStatusUpdate = async (tour_schedule_id, status) => {
    try {
      const formData = new FormData();
      formData.append("tour_schedule_id", tour_schedule_id);
      formData.append("status", status);

      const response = await axios.post(
        `${process.env.REACT_APP_API_URL}/cust_api/update_tour_status`,
        formData
      );

      if (response.status === 200) {
        toast.success(`Tour ${status} successfully!`);
        // Refresh data
        setAppointments((prev) =>
          prev.map((appt) =>
            appt.id === tour_schedule_id ? { ...appt, status } : appt
          )
        );
      }
    } catch (error) {
      console.error("Status update failed:", error);
      toast.error("Failed to update tour status.");
    }
  };

  const handleRescheduleClick = (appointment) => {
    setSelectedAppointment(appointment);
    setShowModal(true);
  };

  const filteredSentAppointments = appointments.filter((appointment) =>
    activeFilter === "all"
      ? true
      : appointment.status.toLowerCase() === activeFilter
  );

  const filteredReceivedAppointments = appointments.filter((appointment) => {
    const status = appointment.status.toLowerCase();

    if (activeFilter === "all") return true;

    if (activeFilter === "new leads") {
      return status !== "accepted" && status !== "rejected";
    }

    return status === activeFilter;
  });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  return (
    <>
      <div className="p-6 max-w-6xl mx-auto">
        <h2 className="text-2xl font-semibold">Virtual Appointment</h2>

        <div className="flex gap-6 mt-4 border-b">
          <button
            className={`pb-2 font-medium text-lg ${activeTab === "sent"
              ? "text-purple-600 border-b-2 border-purple-600"
              : "text-gray-500"
              }`}
            onClick={() => setActiveTab("sent")}
          >
            Sent Invitations{" "}
            <span className="text-black p-1 bg-green-400 rounded-full"> {senttotalCount.toString().padStart(2, "0")}</span>
          </button>
          <button
            className={`pb-2 font-medium text-lg ${activeTab === "received"
              ? "text-purple-600 border-b-2 border-purple-600"
              : "text-gray-500"
              }`}
            onClick={() => setActiveTab("received")}
          >
            Received Invitations{" "}
            <span className="text-black p-1 bg-green-400 rounded-full">{recivetotalCount.toString().padStart(2, "0")}</span>
          </button>
        </div>

        {activeTab === "sent" && (
          <>
            <div className="flex gap-4 mt-4">
              {["All", "Pending", "Accepted", "Rejected"].map((filter) => (
                <button
                  key={filter}
                  className={`px-4 py-2 rounded-3xl ${activeFilter === filter.toLowerCase()
                    ? "bg-purple-100 text-purple-600"
                    : "bg-gray-100 text-gray-500"
                    }`}
                  onClick={() => setActiveFilter(filter.toLowerCase())}
                >
                  {filter}
                </button>
              ))}
            </div>

            <div className="mt-6 space-y-4">
              {filteredSentAppointments.map((appointment) => (
                <div
                  key={appointment.id}
                  className={`border-2 ${appointment.status === "Accepted"
                    ? "border-green-400"
                    : appointment.status === "Rejected"
                      ? "border-red-400"
                      : "border-yellow-400"
                    } bg-white p-6 rounded-lg shadow-md`}
                >
                  {/* Top Section: Name, Role, Phone, Email in a Row */}
                  <div className="flex flex-wrap justify-between items-center border-b pb-3">
                    {/* Name & Role with User Icon */}
                    <div className="flex items-start gap-3">
                      <div className="bg-purple-100 p-2 rounded-full">
                        <User className="text-purple-500 text-4xl" />
                      </div>
                      <div>
                        <span className="text-lg font-semibold block mb-0">
                          {appointment.name}
                        </span>
                        <span className="text-gray-500 text-sm">
                          {appointment.role}
                        </span>
                      </div>
                    </div>

                    {/* Contact Details */}
                    <div className="flex items-center gap-20 text-sm">
                      {/* Phone */}
                      <div className="flex items-center gap-2">
                        <FiSmartphone className="text-lg text-purple-600" />
                        {showPhone ? (
                          <span className="text-black">{appointment.phone}</span>
                        ) : (
                          <button
                            onClick={() => setShowPhone(true)}
                            className="bg-purple-600 text-white px-3 py-1 rounded-md text-sm"
                          >
                            Contact
                          </button>
                        )}

                      </div>

                      {/* Email */}
                      {/* <div className="flex items-center gap-2 text-purple-600">
                        <FaRegEnvelope  className="text-lg text-purple-600" />
                        <span className="text-black">{appointment.email}</span>
                      </div> */}
                    </div>
                  </div>

                  {/* Bottom Section: Two Columns Layout */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                    {/* Left Column: Property Details */}
                    <div className="flex items-start gap-4">
                      {/* Image Wrapper */}
                      <div className="relative w-32 h-24">
                        <img
                          src={
                            appointment.image?.startsWith("http")
                              ? appointment.image
                              : `${process.env.REACT_APP_API_URL}/media/${appointment.image}`
                          }
                          alt="Property Cover"
                          className="w-full h-full object-cover rounded-md"
                        />
                        <span
                          className={`absolute top-2 left-2 text-white text-xs px-2 py-1 rounded-md ${appointment.type === "Buy"
                            ? "bg-green-500"
                            : appointment.type === "Rent"
                              ? "bg-blue-500"
                              : "bg-gray-800"
                            }`}
                        >
                          {appointment.type === 'Buy'
                            ? 'For Buy'
                            : appointment.type === 'Rent'
                              ? 'For Rent'
                              : 'For Project'
                          }
                        </span>
                      </div>
                      {/* Property Details */}
                      <div>
                        <h4 className="font-semibold mb-0">
                          {appointment.property_name}
                        </h4>
                        <p className="text-gray-500">{appointment.location}</p>
                        <p className="font-bold">
                          {appointment.type === "Rent" ? (
                            <>
                              ₹ {appointment.rent}
                              {appointment.rent_duration && appointment.rent_duration !== "N/A"
                                ? ` / ${appointment.rent_duration}`
                                : ""}
                            </>
                          ) : (
                            appointment.price && appointment.price !== "N/A" && (
                              <>{appointment.price}</>
                            )
                          )}
                        </p>
                        {appointment.status === "Accepted" ? (
                          <p className="text-green-600 font-medium mt-2 flex items-center gap-2">
                            <span className="bg-green-100 px-2 py-1 rounded-md text-sm">
                              Accepted
                            </span>
                            <span className="text-black">
                              {appointment.date}
                            </span>

                          </p>
                        ) : appointment.status === "Rejected" ? (
                          <p className="text-red-600 font-medium mt-2 flex items-center gap-2">
                            <span className="bg-red-100 px-2 py-1 rounded-md text-sm">
                              Rejected
                            </span>
                            <span className="text-black">
                              {appointment.date}
                            </span>

                          </p>
                        ) : (
                          <p className="text-yellow-600 font-medium mt-2">
                            {appointment.status}  <span className="text-black"> {appointment.date}</span>
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Right Column: Appointment Details */}
                    <div className="flex justify-between text-sm">
                      {/* Left: Appointment Date */}
                      <div className="text-gray-500 ">
                        <p className="mb-0 ">Appointment Date:</p>
                        <span className="text-black block font-bold">
                          {appointment.date}
                        </span>
                      </div>

                      {/* Right: Appointment Time */}
                      <div className="text-gray-500">
                        <p className="mb-0">Appointment Time:</p>
                        <span className="text-black block font-bold">
                          {appointment.time} {appointment.time_unit}
                        </span>
                      </div>
                    </div>
                  </div>
                  {appointment.status === "Accepted" && (
                    <div className="flex justify-end">
                      <button
                        className=" bg-white  text-purple-500 px-4 py-2 rounded-lg border-1 border-purple-500"
                        onClick={() => setIsModalOpen(true)}
                      >
                        Go To Mobile App
                      </button>
                    </div>
                  )}

                  {/* Modal */}
                  {isModalOpen && (
                    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
                      <div className="bg-white p-6 rounded-2xl shadow-lg w-80 text-center relative">
                        {/* Close Button */}
                        <button
                          onClick={() => setIsModalOpen(false)}
                          className="absolute top-3 right-3 text-gray-500"
                        >
                          <IoCloseCircleOutline size={18} />
                        </button>

                        <h2 className="text-lg font-semibold">
                          Go to Mobile App
                        </h2>
                        <p className="text-gray-500 text-sm mt-2">
                          This feature works only in the Housezo App.
                        </p>

                        <button className="bg-purple-500 text-white w-full py-2 rounded-lg mt-4">
                          Download
                        </button>

                        {/* App Store and Play Store Icons */}
                        <div className="flex justify-center mt-3 space-x-4">
                          <img
                            src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
                            alt="Google Play"
                            className="h-10"
                          />
                          <img
                            src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg"
                            alt="App Store"
                            className="h-10"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {appointment.status === "Rejected" && (
                    <div className="flex justify-end">
                      <button
                        onClick={() => handleRescheduleClick(appointment)}
                        className="bg-purple-500 text-white px-4 py-2 rounded-lg"
                      >
                        Resheduled Appointment
                      </button>
                    </div>
                  )}
                  {showModal && (
                    <GetScheduleModal
                      appointment={selectedAppointment}
                      onClose={() => setShowModal(false)}
                      activeTab={activeTab}
                    />
                  )}
                </div>
              ))}
            </div>
          </>
        )}

        {activeTab === "received" && (
          <>
            {/* Filter Buttons */}
            <div className="flex gap-4 mt-4">
              {["All", "New Leads", "Accepted", "Rejected"].map((filter) => (
                <button
                  key={filter}
                  className={`px-4 py-2 rounded-3xl ${activeFilter === filter.toLowerCase()
                    ? "bg-purple-100 text-purple-600"
                    : "bg-gray-100 text-gray-500"
                    }`}
                  onClick={() => setActiveFilter(filter.toLowerCase())}
                >
                  {filter}
                </button>
              ))}
            </div>

            {/* Appointment Cards */}
            <div className="mt-6 space-y-4">
              {filteredReceivedAppointments.map((appointment) => (
                <div
                  key={appointment.id}
                  className={`border-2 ${appointment.status === "Accepted"
                    ? "border-green-400"
                    : appointment.status === "Rejected"
                      ? "border-red-400"
                      : "border-yellow-400"
                    } bg-white p-6 rounded-lg shadow-md`}
                >
                  {/* Top Section: Name, Role, Phone, Email */}
                  <div className="flex flex-wrap justify-between items-center border-b pb-3">
                    {/* Name & Role */}
                    <div className="flex items-start gap-3">
                      <div className="bg-purple-100 p-2 rounded-full">
                        <User className="text-purple-500 text-4xl" />
                      </div>
                      <div>
                        <span className="text-lg font-semibold block">
                          {appointment.name}
                        </span>
                        <span className="text-gray-500 text-sm">
                          {appointment.role}
                        </span>
                      </div>
                    </div>

                    {/* Contact Details */}
                    <div className="flex items-center gap-20 text-sm">
                      {/* Phone */}
                      <div className="flex items-center gap-2">
                        <FiSmartphone className="text-lg text-purple-600" />
                        {showPhone ? (
                          <span className="text-black">{appointment.phone}</span>
                        ) : (
                          <button
                            onClick={() => setShowPhone(true)}
                            className="bg-purple-600 text-white px-3 py-1 rounded-md text-sm"
                          >
                            Contact
                          </button>
                        )}

                      </div>

                      {/* Email */}
                      {/* <div className="flex items-center gap-2 text-purple-600">
                        <FaRegEnvelope className="text-lg text-purple-600" />
                        <span className="text-black">{appointment.email}</span>
                      </div> */}
                    </div>
                  </div>

                  {/* Bottom Section: Two Columns Layout */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                    {/* Left Column: Property Details */}
                    <div className="flex items-start gap-4">
                      {/* Image Wrapper */}
                      <div className="relative w-32 h-24">
                        <img
                          src={
                            appointment.image?.startsWith("http")
                              ? appointment.image
                              : `${process.env.REACT_APP_API_URL}/media/${appointment.image}`
                          }
                          alt="Property Cover"
                          className="w-full h-full object-cover rounded-md"
                        />
                        <span
                          className={`absolute top-2 left-2 text-white text-xs px-2 py-1 rounded-md ${appointment.type === 'Buy'
                            ? 'bg-green-600'
                            : appointment.type === 'Rent'
                              ? 'bg-blue-600'
                              : 'bg-gray-800'
                            }`}
                        >
                          {appointment.type === 'Buy'
                            ? 'For Buy'
                            : appointment.type === 'Rent'
                              ? 'For Rent'
                              : 'For Project'}
                        </span>
                      </div>
                      {/* Property Details */}
                      <div>
                        <h4 className="font-semibold mb-0">
                          {appointment.property_name}
                        </h4>
                        <p className="text-gray-500">{appointment.location}</p>
                        <p className="font-bold">
                          {appointment.type === "Rent" ? (
                            <>
                              ₹ {appointment.rent}
                              {appointment.rent_duration && appointment.rent_duration !== "N/A"
                                ? ` / ${appointment.rent_duration}`
                                : ""}
                            </>
                          ) : (
                            appointment.price && appointment.price !== "N/A" && (
                              <>{appointment.price}</>
                            )
                          )}
                        </p>
                        {appointment.status === "Accepted" ? (
                          <p className="text-green-600 font-medium mt-2 flex items-center gap-2">
                            <span className="bg-green-100 px-2 py-1 rounded-md text-sm">
                              Accepted
                            </span>
                            <span className="text-black"> {appointment.date}</span>
                          </p>
                        ) : appointment.status === "Rejected" ? (
                          <p className="text-red-600 font-medium mt-2 flex items-center gap-2">
                            <span className="bg-red-100 px-2 py-1 rounded-md text-sm">
                              Rejected
                            </span>
                            <span className="text-black"> {appointment.date}</span>
                          </p>
                        ) : (
                          <p
                            className="text-yellow-600 font-medium mt-2">
                            {appointment.status}
                            <span className="text-black"> {appointment.date}</span>
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Right Column: Appointment Details */}
                    <div className="flex justify-between text-sm">
                      <p className="text-gray-500">
                        Appointment Date
                        <span className="text-black block font-bold">
                          {appointment.date}
                        </span>
                      </p>
                      <p className="text-gray-500">
                        Appointment Time
                        <span className="text-black block font-bold">
                          {appointment.time} {appointment.time_unit}
                        </span>
                      </p>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="mt-4 flex gap-4 justify-end">
                    {appointment.status === "Pending" ? (
                      <>
                        <button
                          className="bg-green-500 text-white px-4 py-2 rounded-md"
                          onClick={() => handleStatusUpdate(appointment.id, "Accepted")}
                        >
                          Accept
                        </button>
                        <button
                          className="bg-red-500 text-white px-4 py-2 rounded-md"
                          onClick={() => handleStatusUpdate(appointment.id, "Rejected")}
                        >
                          Reject
                        </button>
                        {/* <button
                          className="border border-purple-600 text-purple-600 px-4 py-2 rounded-md"
                          onClick={() => handleRescheduleClick(appointment)}
                        >
                          Reschedule Appointment
                        </button> */}
                        {showModal && (
                          <GetScheduleModal
                            appointment={selectedAppointment}
                            onClose={() => setShowModal(false)}
                            activeTab={activeTab}
                          />
                        )}
                      </>
                    ) : (
                      <>
                        {appointment.status === "Accepted" && (
                          <div className="flex justify-end">
                            <button
                              className=" bg-white  text-purple-500 px-4 py-2 rounded-lg border-1 border-purple-500"
                              onClick={() => setIsModalOpen(true)}
                            >
                              Go To Mobile App
                            </button>
                          </div>
                        )}
                        {appointment.status === "Rejected" && (
                          <div className="flex justify-end">
                            {/* <button
                              onClick={() => handleRescheduleClick(appointment)}
                              className="bg-purple-500 text-white px-4 py-2 rounded-lg"
                            >
                              Resheduled Appointment
                            </button> */}
                          </div>
                        )}
                        {showModal && (
                          <GetScheduleModal
                            appointment={selectedAppointment}
                            onClose={() => setShowModal(false)}
                            activeTab={activeTab}
                          />
                        )}
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>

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
    </>
  );
};
export default MyVirtualTour;