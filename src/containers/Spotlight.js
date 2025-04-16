import React, { useEffect, useState, useRef } from "react";
import { useHistory, Link } from "react-router-dom";
import Slider from "react-slick";
import axios from "axios";
import { GoArrowLeft, GoArrowRight } from "react-icons/go";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const Spotlights = () => {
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

  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 3, // Adjust based on screen size
    slidesToScroll: 1,
    arrows: false,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  const handleClick = () => {
    history.push('/ProjectList');
  };
  const handleProjectClick = (projectName) => {
    history.push(`/projectdetail/${encodeURIComponent(projectName)}`);
  };
  

  return (
    <div className="bg-white py-4 ml-10 mr-10 rounded-2xl">
      {/* <div className="flex items-center justify-between px-3 py-2">
        <div className="flex flex-col">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-800">
            Builders Projects
          </h2>
          <p className="text-gray-500">Go from browsing to buying</p>
        </div>

        <div className="flex items-center space-x-3">
          <button className="bg-white text-purple-700 border-2 border-purple-700 py-2 px-4 sm:px-6 text-sm rounded-lg"
             onClick={handleClick}>
            View All Projects
          </button>

          <button
            className="bg-white text-gray-700 rounded-full text-lg sm:text-2xl font-semibold p-2 shadow-md hover:shadow-lg"
            onClick={() => sliderRef.current.slickPrev()}
          >
            <GoArrowLeft className="text-black text-3xl" />
          </button>

          <button
            className="bg-white text-gray-700 rounded-full text-lg sm:text-2xl font-semibold p-2 shadow-md hover:shadow-lg"
            onClick={() => sliderRef.current.slickNext()}
          >
            <GoArrowRight className="text-black text-3xl" />
          </button>
        </div>
      </div> */}
      <div className="flex flex-col sm:flex-row items-center justify-between px-2">
        {/* Title and Subtitle */}
        <div className="flex flex-col text-center sm:text-left">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-800">
          Builders Projects
          </h2>
          <p className="text-gray-500">Go from browsing to buying</p>
        </div>

        {/* Navigation Buttons */}
        <div className="flex items-center space-x-3 mt-4 sm:mt-0 w-full sm:w-auto mb-3">
          {/* Mobile View Button */}
          <button
            className="bg-white text-purple-700 border-2 border-purple-700 py-2 px-4 sm:px-6 text-sm rounded-lg w-full sm:hidden"
            onClick={handleClick}
          >
            View All Projects
          </button>

          {/* Desktop View Button */}
          <button
            className="bg-white text-purple-700 border-2 border-purple-700 py-2 px-4 sm:px-6 text-sm rounded-lg hidden sm:block"
            onClick={handleClick}
          >
            View All Projects
          </button>

          <button
            className="bg-white text-gray-700 rounded-full text-lg sm:text-2xl font-semibold p-2 shadow-md hover:shadow-lg"
            onClick={() => sliderRef.current.slickPrev()}
          >
            <GoArrowLeft className="text-black text-3xl" />
          </button>

          <button
            className="bg-white text-gray-700 rounded-full text-lg sm:text-2xl font-semibold p-2 shadow-md hover:shadow-lg"
            onClick={() => sliderRef.current.slickNext()}
          >
            <GoArrowRight className="text-black text-3xl" />
          </button>
        </div>
      </div>

      {/* Slider */}
      <Slider ref={sliderRef} {...settings} className="mx-auto">
        {projects.map((project, index) => (
          <div key={index} className="px-4">
            <div className="max-w-[500px] w-full bg-white rounded-3xl ">
              {/* Image Section */}
              <div className="relative">
                <img
                  src={project.image}
                  alt={project.name}
                  className="w-full h-[450px] object-cover rounded-3xl"
                  onClick={() => handleProjectClick(project.name)}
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
              <div className="px-14 sm:px-14">
                <div className="bg-white shadow-sm p-3 text-center rounded-b-3xl">
                  <p className="text-xs sm:text-sm text-gray-500">
                    {project.description}
                  </p>
                  <h4 className="text-lg sm:text-md font-bold text-gray-800 mt-2">
                    {project.price}
                  </h4>
                </div>
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default Spotlights;