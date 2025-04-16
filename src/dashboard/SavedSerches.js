import React, { useState } from "react";
import { FaDollarSign, FaCog } from "react-icons/fa";
import { AiOutlineUser } from "react-icons/ai";
import { FaCloudUploadAlt } from "react-icons/fa";
import { IoCloseCircleOutline } from "react-icons/io5";
import { IoIosSearch } from "react-icons/io";
import { FaSearch, FaPhoneAlt, FaEnvelope, FaSort } from "react-icons/fa";
import { Heart, Share2, Camera, Home, Ruler } from "lucide-react";
import { FaTrash, FaShareAlt } from "react-icons/fa";

import {
  FaHome,
  FaEye,
  FaVideo,
  FaUser,
  FaBars,
  FaTimes,
} from "react-icons/fa";

import { FiSmartphone } from "react-icons/fi";

const savedSearches = [
  { id: 1, location: "Kandivali West", date: "20 Jan, 2025" },
  { id: 2, location: "Kandivali West", date: "20 Jan, 2025" },
  { id: 3, location: "Kandivali West", date: "20 Jan, 2025" },
  { id: 4, location: "Kandivali West", date: "20 Jan, 2025" },
  { id: 5, location: "Kandivali West", date: "20 Jan, 2025" },
  { id: 6, location: "Kandivali West", date: "20 Jan, 2025" },
  { id: 7, location: "Kandivali West", date: "20 Jan, 2025" },
  { id: 8, location: "Kandivali West", date: "20 Jan, 2025" },
  { id: 9, location: "Kandivali West", date: "20 Jan, 2025" },
  { id: 10, location: "Kandivali West", date: "20 Jan, 2025" },
];

const SavedSerches = () => {
  const [activeTa, setActiveTa] = useState("Buy");
  const tabs = ["Buy", "Rent", "PG", "Commercial"];

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 3;
  const totalPages = Math.ceil(savedSearches.length / itemsPerPage);

  const currentItems = savedSearches.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );
  return (
    <>
      <div className="p-6 max-w-6xl mx-auto">
        <h2 className="text-2xl font-semibold text-gray-900 mb-4">
          Saved Searches
        </h2>

        {/* Tabs */}
        <div className="flex space-x-6 border-b">
          {tabs.map((tab) => (
            <button
              key={tab}
              className={`pb-2 text-lg font-medium ${
                activeTa === tab
                  ? "text-purple-600 border-b-2 border-purple-600"
                  : "text-gray-500"
              }`}
              onClick={() => setActiveTa(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Search List */}
        <div className="mt-6 space-y-4">
          {currentItems.map((search) => (
            <div
              key={search.id}
              className="flex justify-between items-center p-4 bg-white shadow-md rounded-lg"
            >
              <div>
                <p className="text-lg font-medium text-gray-800">
                  {search.location}
                </p>
                <p className="text-sm text-gray-500">Saved on {search.date}</p>
              </div>
              <div className="flex space-x-3">
                <button className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200">
                  <FaShareAlt className="text-gray-600" />
                </button>
                <button className="p-2 rounded-lg bg-red-100 hover:bg-red-200">
                  <FaTrash className="text-red-600" />
                </button>
              </div>
            </div>
          ))}
        </div>
        {/* Pagination */}
        <div className="flex justify-center items-center space-x-3 mt-6">
          <button
            className={`px-3 py-2 border rounded-full ${
              currentPage === 1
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
              className={`w-10 h-10 flex items-center justify-center rounded-full text-lg font-medium ${
                currentPage === index + 1
                  ? "border-2 border-purple-600 text-purple-600"
                  : "text-gray-500 hover:bg-gray-100"
              }`}
              onClick={() => setCurrentPage(index + 1)}
            >
              {index + 1}
            </button>
          ))}

          <button
            className={`px-3 py-2 border rounded-full ${
              currentPage === totalPages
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
export default SavedSerches;
