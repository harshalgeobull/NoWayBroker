import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { AiFillHome, AiOutlineUser } from "react-icons/ai";
import { FaRupeeSign, FaCube } from "react-icons/fa";
import {
  MdOutlineBedroomParent,
  MdOutlineNavigateBefore,
  MdOutlineNavigateNext,
} from "react-icons/md";
import { PiShareNetworkLight } from "react-icons/pi";
import { UserCheck2 } from "lucide-react";
import { BiArea } from "react-icons/bi";
import { faChair } from "@fortawesome/free-solid-svg-icons";
import { PiCubeFocus } from "react-icons/pi";

const AgentDetail = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const propertiesPerPage = 3; // Show 3 properties at a time
  const [properties, setProperties] = useState([
    // Example properties data
    {
      _id: "1",
      cover_image: "/image/ap.jpg", // Static image path
      property_name: "Luxury Villa",
      property_price: "₹ 2 Cr",
      bhk_type: "3 BHK",
      area_sq: "1800",
      furnished_type: "Furnished",
      address: "Bangalore, Karnataka",
      // property_description: "A beautiful luxury villa with spacious interiors.",
      connect_to_name: "John Doe",
      property_owner_type: "Owner",
    },
    {
      _id: "2",
      cover_image: "/image/ap.jpg", // Static image path
      property_name: "Modern Apartment",
      property_price: "₹ 1.5 Cr",
      bhk_type: "2 BHK",
      area_sq: "1200",
      furnished_type: "Semi-Furnished",
      address: "Mumbai, Maharashtra",
      // property_description: "A modern apartment with all amenities.",
      connect_to_name: "Jane Smith",
      property_owner_type: "Agent",
    },
    {
      _id: "3",
      cover_image: "/image/ap.jpg", // Static image path
      property_name: "Cozy Home",
      property_price: "₹ 80 L",
      bhk_type: "1 BHK",
      area_sq: "800",
      furnished_type: "Unfurnished",
      address: "Pune, Maharashtra",
      // property_description: "A cozy home for small families.",
      connect_to_name: "Michael Brown",
      property_owner_type: "Owner",
    },
    {
      _id: "4",
      cover_image: "/image/ap.jpg", // Static image path
      property_name: "Elegant Mansion",
      property_price: "₹ 5 Cr",
      bhk_type: "4 BHK",
      area_sq: "2500",
      furnished_type: "Fully Furnished",
      address: "Hyderabad, Telangana",
      // property_description: "An elegant mansion with a beautiful garden.",
      connect_to_name: "Sarah White",
      property_owner_type: "Owner",
    },
    {
      _id: "5",
      cover_image: "/image/ap.jpg", // Static image path
      property_name: "Smart City Apartment",
      property_price: "₹ 1.2 Cr",
      bhk_type: "2 BHK",
      area_sq: "1100",
      furnished_type: "Semi-Furnished",
      address: "Delhi, NCR",
      // property_description: "Smart city apartment with modern amenities.",
      connect_to_name: "David Black",
      property_owner_type: "Agent",
    },
  ]);

  // Calculate total pages
  const totalPages = Math.ceil(properties.length / propertiesPerPage);

  // Slice properties based on current page
  const startIndex = (currentPage - 1) * propertiesPerPage;
  const visibleProperties = properties.slice(
    startIndex,
    startIndex + propertiesPerPage
  );

  const handlePrev = () => {
    setCurrentPage((prev) => Math.max(prev - 1, 1));
  };

  const handleNext = () => {
    setCurrentPage((prev) => Math.min(prev + 1, totalPages));
  };
  const [activeTab, setActiveTab] = useState("Buy");

  return (
    <>
      <div className="min-h-screen ">
        <div className="bg-white rounded-2xl shadow-lg ">
          <div className="bg-purple-50 shadow-sm rounded-lg p-2 mb-4 w-full h-auto relative">
            {/* Agent Info */}
            <div className="flex items-center gap-4  ml-4 pb-6">
              <img
                src="/image/ap.jpg"
                alt="Agent"
                className="w-12 h-12 rounded-full object-cover"
              />
              <div>
                <h1 className="text-2xl font-semibold">Augusta Silva</h1>
                <p className="text-gray-600">Agent</p>
              </div>
              <button className="ml-auto bg-purple-600 text-white px-4 py-2 rounded-lg">
                Contact Agent
              </button>
            </div>

            {/* Agent Stats */}
            <div className="flex items-center space-x-8 ml-8">
              {/* First Section */}
              <div className="pr-4 border-r-2 border-purple-100 flex flex-col items-center">
                <p className="flex items-center">
                  <AiFillHome className="text-xl text-purple-700" />
                  <span className="ml-1">17 years</span>
                </p>
                <span className="text-sm text-gray-600 leading-none">
                  Experience
                </span>
              </div>

              {/* Second Section */}
              <div className="px-4 border-r-2 border-purple-100 flex flex-col items-center">
                <p className="flex items-center ">
                  <AiFillHome className="text-xl text-purple-700" />
                  <span className="ml-1">42</span>
                </p>
                <span className="text-sm text-gray-600 leading-none">
                  Properties
                </span>
              </div>

              {/* Third Section */}
              <div className="pl-3 flex flex-col items-center">
                <p className="flex items-center">
                  <UserCheck2 className="text-xl text-purple-700" />
                  <span className="ml-1">Proprietorship</span>
                </p>
                <span className="text-sm text-gray-600 leading-none">
                  Firm Ownership
                </span>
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
                onClick={() => setActiveTab(category)}
                className={`pb-1 ${
                  activeTab === category
                    ? "text-purple-600 border-b-2 border-purple-600"
                    : "text-gray-600"
                }`}
              >
                {category}{" "}
                <span className="bg-green-500 text-white px-2 py-1 text-xs rounded-full">
                  {index === 0 ? "03" : "04"}
                </span>
              </button>
            ))}
          </div>

          {/* Property List 1 */}
          <div className="flex-1 p-4 shadow-2xl overflow-y-auto h-[650px] sm:max-h-[90vh] border-white">
            {/* Property List: Adjust grid layout to show 3 items per row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 px-4">
              {visibleProperties.length > 0 ? (
                visibleProperties.map((property) => (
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
                        <PiShareNetworkLight
                          className="text-gray-500 bg-white p-2 rounded shadow cursor-pointer"
                          size={32}
                        />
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

                      {/* Description */}
                      {/* <p className="text-gray-600 text-sm truncate mt-2">
                        {property.property_description}
                      </p> */}

                      {/* Owner Section */}
                      <div className="flex items-center text-gray-700">
                        {/* User Icon */}
                        <div className="bg-blue-100 rounded-full p-1 ml-2">
                          <AiOutlineUser className="text-gray-600 text-xl" />
                        </div>

                        {/* Owner Info */}
                        <div className="flex flex-col ml-3">
                          <span className="text-sm font-semibold">
                            {property.connect_to_name}
                          </span>
                          <span className="text-sm text-gray-600">
                            {property.property_owner_type}
                          </span>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))
              ) : (
                <div className="text-center text-white">
                  <p>No properties available at the moment.</p>
                </div>
              )}
            </div>

            {/* Property List 2 */}
            <div className="flex-1 p-4 shadow-2xl overflow-y-auto h-[650px] sm:max-h-[90vh] border-white">
              {/* Property List: Adjust grid layout to show 3 items per row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 px-4">
                {visibleProperties.length > 0 ? (
                  visibleProperties.map((property) => (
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
                          <PiShareNetworkLight
                            className="text-gray-500 bg-white p-2 rounded shadow cursor-pointer"
                            size={32}
                          />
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
                          {/* User Icon */}
                          <div className="bg-blue-100 rounded-full p-1 ml-2">
                            <AiOutlineUser className="text-gray-600 text-xl" />
                          </div>

                          {/* Owner Info */}
                          <div className="flex flex-col ml-3">
                            <span className="text-sm font-semibold">
                              {property.connect_to_name}
                            </span>
                            <span className="text-sm text-gray-600">
                              {property.property_owner_type}
                            </span>
                          </div>
                        </div>
                      </div>
                    </Link>
                  ))
                ) : (
                  <div className="text-center text-white">
                    <p>No properties available at the moment.</p>
                  </div>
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
            ${
              currentPage === i + 1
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
        </div>
      </div>
    </>
  );
};

export default AgentDetail;

