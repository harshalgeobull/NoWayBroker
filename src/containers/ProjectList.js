import React, { useEffect, useState, useRef } from "react";
import { useHistory, Link } from "react-router-dom";
import Slider from "react-slick";
import axios from "axios";
import { GoArrowLeft, GoArrowRight } from "react-icons/go";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { AiFillHome, AiOutlineUser } from "react-icons/ai";
import { MdOutlineNavigateBefore, MdOutlineNavigateNext } from "react-icons/md";
const ProjectList = () => {


  const sliderRef = useRef(null);
  const history = useHistory();

  const projects = [
    {
      name: "LandAsia LA City",
      image: "/image/r1.jpg",
      logoText: "LA",
      description:
        "2,3 BHK Apartment, Independent House/Villa, Chakrata Road, Dehradun",
      price: "₹ 84.5 Lacs - 1.37 Cr",
    },
    {
      name: "DLF The Arbour",
      image: "/image/r2.jpg",
      logoText: "DLF",
      description:
        "2,3 BHK Apartment, Independent House/Villa, Chakrata Road, Dehradun",
      price: "₹ 84.5 Lacs - 1.37 Cr",
    },
    {
      name: "Nyati Elite",
      image: "/image/r3.jpg",
      logoText: "N",
      description:
        "2,3 BHK Apartment, Independent House/Villa, Chakrata Road, Dehradun",
      price: "₹ 84.5 Lacs - 1.37 Cr",
    },
  ];
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 1;

  // Calculate pagination values
  const totalPages = Math.ceil(projects.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const visibleProjects = projects.slice(startIndex, startIndex + itemsPerPage);

  return (
    <>
      <div className="min-h-screen ">
        <div className="bg-white rounded-2xl shadow-lg ">

          {/* Property List 2 */}
          <div className="bg-white py-4 ml-10 mr-10 rounded-2xl">
            <div className=" ml-4">
              <p className="text-2xl font-bold text-black">All Projects</p>
            </div>

            <div className="flex items-center justify-between px-3 py-2">
              {/* Title and Subtitle */}
              {/* Navigation Buttons */}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 px-6">
              {projects.map((project) => (
                <div
                  key={project.id}
                  className="bg-white rounded-3xl shadow-md cursor-pointer"
                  onClick={() => history.push(`/projectdetail/${project.id}`)}
                >
                  {/* Image Section */}
                  <div className="relative">
                    <img
                      src={project.image}
                      alt={project.name}
                      className="w-full h-[350px] object-cover rounded-3xl"
                    />

                    {/* Gradient Overlay - Centered */}
                    <div className="absolute left-1/2 transform -translate-x-1/2 bottom-0 w-[80%] sm:w-80 h-[100px] bg-gray-800/60 backdrop-blur-md flex flex-col justify-end p-4 rounded-t-3xl">
                      {/* Logo inside white circle */}
                      <div className="absolute -top-7 left-1/2 transform -translate-x-1/2 bg-white border-2 border-gray-200 w-[55px] h-[55px] rounded-full flex justify-center items-center shadow-lg overflow-hidden">
                        <img
                          src={project.image}
                          alt={project.name}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      {/* Project Title */}
                      <h3 className="text-center text-white text-lg font-semibold">
                        {project.name}
                      </h3>
                    </div>
                  </div>

                  {/* Project Details */}
                  <div className="px-6 py-4 text-center">
                    <p className="text-xs sm:text-sm text-gray-500">{project.description}</p>
                    <h4 className="text-lg sm:text-md font-bold text-gray-800 mt-2">
                      {project.price}
                    </h4>
                  </div>
                </div>
              ))}
            </div>



          </div>

          <div className="bg-white py-4 ml-10 mr-10 rounded-2xl">
            <div className="flex items-center justify-between px-3 py-2">
              {/* Title and Subtitle */}
              {/* Navigation Buttons */}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 px-6">
              {projects.map((project, index) => (
                <div key={index} className="bg-white rounded-3xl shadow-md">
                  {/* Image Section */}
                  <div className="relative">
                    <img
                      src={project.image}
                      alt={project.name}
                      className="w-full h-[350px] object-cover rounded-3xl"
                    />

                    {/* Gradient Overlay - Centered */}
                    <div className="absolute left-1/2 transform -translate-x-1/2 bottom-0 w-[80%] sm:w-80 h-[100px] bg-gray-800/60 backdrop-blur-md flex flex-col justify-end p-4 rounded-t-3xl">
                      {/* Logo inside white circle */}
                      <div className="absolute -top-7 left-1/2 transform -translate-x-1/2 bg-white border-2 border-gray-200 w-[55px] h-[55px] rounded-full flex justify-center items-center shadow-lg overflow-hidden">
                        <img
                          src={project.image}
                          alt={project.name}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      {/* Project Title */}
                      <h3 className="text-center text-white text-lg font-semibold">
                        {project.name}
                      </h3>
                    </div>
                  </div>

                  {/* Project Details */}
                  <div className="px-6 py-4 text-center">
                    <p className="text-xs sm:text-sm text-gray-500">
                      {project.description}
                    </p>
                    <h4 className="text-lg sm:text-md font-bold text-gray-800 mt-2">
                      {project.price}
                    </h4>
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination Controls */}
            {totalPages > 1 && (
              <div className="flex justify-center items-center mt-6 gap-2">
                <button
                  onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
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
                ${currentPage === i + 1 ? "border-2 border-purple-500 text-black font-normal" : "text-gray-700"}`}
                  >
                    {i + 1}
                  </button>
                ))}

                <button
                  onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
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





    </>
  );
};

export default ProjectList;