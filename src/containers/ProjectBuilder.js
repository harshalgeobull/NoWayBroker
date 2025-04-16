import React, { useEffect, useState, useRef } from "react";
import { useHistory, Link } from "react-router-dom";
import Slider from "react-slick";
import axios from "axios";
import { GoArrowLeft, GoArrowRight } from "react-icons/go";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { AiFillHome, AiOutlineUser } from "react-icons/ai";

const ProjectBuilder = () => {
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
                <h1 className="text-2xl font-semibold">LandAsia LA City</h1>
                <p className="text-gray-600">Builder</p>
              </div>
              <button className="ml-auto bg-purple-600 text-white px-4 py-2 rounded-lg">
                Contact Builder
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
            </div>
          </div>
          <div className=" ml-4">
            <p className="text-2xl font-medium text-black">Projects</p>
          </div>

          {/* Property List 2 */}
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
          </div>
        </div>
      </div>
    </>
  );
};

export default ProjectBuilder;
