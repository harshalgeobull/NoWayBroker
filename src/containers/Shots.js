import React, { useEffect, useState } from "react";
import { useRef } from "react";
import Slider from "react-slick";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";


import { GoArrowLeft } from "react-icons/go";
import { GoArrowRight } from "react-icons/go";

const Shots = () => {
  const sliderRef = useRef(null);
  const [currentShareUrl, setCurrentShareUrl] = useState("");

  const settings = {
    infinite: false,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    
    autoplaySpeed: 3000,
    arrows: false,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
          infinite: false,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          infinite: false,
        },
      },
    ],
  };

  return (
    <div className="bg-white p-0">
      <div className="max-w-9xl mx-auto  lg:px-8">
        {/* <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pt-3 mb-3 px-6">
          <div className="flex flex-col sm:justify-items-end">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-2 tracking-wide">
              Houzza Shots
            </h2>
            <p className="text-gray-500">Go from browsing to buying</p>
          </div>

          <div className="flex items-end space-x-3 sm:space-x-5 mt-4 sm:mt-0 ml-20">
           
            <button className="bg-white text-purple-700 border-2 border-purple-700 py-2 px-4 sm:px-6 text-sm rounded-lg">
              View All Shots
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
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pt-3 mb-3 px-4">
            <div className="flex flex-col">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-2 tracking-wide">
              Houzza Shots
              </h2>
              <p className="text-gray-500">Go from browsing to buying</p>
            </div>

            <div className="flex items-center space-x-3 sm:space-x-5 mt-4 sm:mt-0 ml-20">
              <button className="bg-white text-purple-500 border-2 border-purple-500 py-2 px-4 sm:px-6 text-sm rounded-lg">
              View All Shots
              </button>

              <button
                className="bg-white text-gray-700 rounded-full text-lg sm:text-2xl font-semibold p-2 shadow-md hover:shadow-lg"
                onClick={() => sliderRef.current.slickPrev()}
              >
                <GoArrowLeft className="text-black text-3xl" />
              </button>

              <button
                className="bg-white text-gray-700 rounded-full text-lg sm:text-2xl font-semibold p-2  shadow-md hover:shadow-lg "
                onClick={() => sliderRef.current.slickNext()}
              >
                <GoArrowRight className="text-black text-3xl" />
              </button>
            </div>
          </div>

        <Slider
          {...settings}
          className="slider-container space-x-2"
          ref={sliderRef}
        >
          {/* Slider items with images from the public folder */}
          <Link to="#" className="p-1">
            <div className="bg-white rounded-3xl shadow-md mx-4 relative">
              <img
                src="/image/r6.jpg"
                alt="Property 1"
                className="w-full h-[550px] object-cover rounded-3xl mb-3"
              />
              {/* Lighter bottom shadow overlay */}
              <div className="absolute bottom-0 left-0 w-full h-40 bg-gradient-to-t from-gray-950 via-transparent to-transparent rounded-b-3xl"></div>
              {/* Content overlay */}
              <div className="absolute bottom-4 left-4 flex items-center text-gray-800">
                <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-white mb-0">
                  <img
                    src="/image/app.png"
                    alt="Avatar"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="ml-4">
                  <p className="text-white font-semibold text-xl mb-0">
                    New York
                  </p>
                  <p className="text-white text-sm">30 mins</p>
                </div>
              </div>
            </div>
          </Link>

          <Link to="#" className="p-1">
            <div className="bg-white rounded-3xl shadow-md mx-4 relative">
              <img
                src="/image/farmhouse.jpg"
                alt="Property 2"
                className="w-full h-[550px] object-cover rounded-3xl mb-3"
              />
              <div className="absolute bottom-0 left-0 w-full h-40 bg-gradient-to-t from-gray-950 via-transparent to-transparent rounded-b-3xl"></div>
              <div className="absolute bottom-4 left-4 flex items-center text-gray-800">
                <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-white mb-0">
                  <img
                    src="/image/app.png"
                    alt="Avatar"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="ml-4">
                  <p className="text-white font-semibold text-xl mb-1">
                    New York
                  </p>
                  <p className="text-white text-sm">30 mins</p>
                </div>
              </div>
            </div>
          </Link>

          <Link to="#" className="p-1">
            <div className="bg-white rounded-3xl shadow-md mx-4 relative">
              <img
                src="/image/upcoming1.jpg"
                alt="Property 3"
                className="w-full h-[550px] object-cover rounded-3xl mb-3"
              />
              <div className="absolute bottom-0 left-0 w-full h-40 bg-gradient-to-t from-gray-950 via-transparent to-transparent rounded-b-3xl"></div>
              <div className="absolute bottom-4 left-4 flex items-center text-gray-800">
                <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-white mb-0">
                  <img
                    src="/image/app.png"
                    alt="Avatar"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="ml-4">
                  <p className="text-white font-semibold text-xl mb-1">
                    New York
                  </p>
                  <p className="text-white text-sm">30 mins</p>
                </div>
              </div>
            </div>
          </Link>

          <Link to="#" className="p-1">
            <div className="bg-white rounded-3xl shadow-md mx-4 relative">
              <img
                src="/image/mumbai.jpg"
                alt="Property 4"
                className="w-full h-[550px] object-cover rounded-3xl mb-3"
              />
              <div className="absolute bottom-0 left-0 w-full h-40 bg-gradient-to-t from-gray-950 via-transparent to-transparent rounded-b-3xl"></div>
              <div className="absolute bottom-4 left-4 flex items-center text-gray-800">
                <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-white mb-0">
                  <img
                    src="/image/app.png"
                    alt="Avatar"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="ml-4">
                  <p className="text-white font-semibold text-xl mb-1">
                    Mumbai
                  </p>
                  <p className="text-white text-sm">45 mins</p>
                </div>
              </div>
            </div>
          </Link>

          <Link to="#" className="p-1">
            <div className="bg-white rounded-3xl shadow-md mx-4 relative">
              <img
                src="/image/residentalland.jpg"
                alt="Property 1"
                className="w-full h-[550px] object-cover rounded-3xl mb-3"
              />
              <div className="absolute bottom-0 left-0 w-full h-40 bg-gradient-to-t from-gray-950 via-transparent to-transparent rounded-b-3xl"></div>
              <div className="absolute bottom-4 left-4 flex items-center text-gray-800">
                <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-white mb-0">
                  <img
                    src="/image/app.png"
                    alt="Avatar"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="ml-4">
                  <p className="text-white font-semibold text-xl mb-1">
                    San Francisco
                  </p>
                  <p className="text-white text-sm">25 mins</p>
                </div>
              </div>
            </div>
          </Link>

          <Link to="#" className="p-1">
            <div className="bg-white rounded-3xl shadow-md mx-4 relative">
              <img
                src="/image/hyderabad.jpg"
                alt="Property 1"
                className="w-full h-[550px] object-cover rounded-3xl mb-3"
              />
              <div className="absolute bottom-0 left-0 w-full h-40 bg-gradient-to-t from-gray-950 via-transparent to-transparent rounded-b-3xl"></div>
              <div className="absolute bottom-4 left-4 flex items-center text-gray-800">
                <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-white mb-0y">
                  <img
                    src="/image/app.png"
                    alt="Avatar"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="ml-4">
                  <p className="text-white font-semibold text-xl mb-1">
                    Hyderabad
                  </p>
                  <p className="text-white text-sm">20 mins</p>
                </div>
              </div>
            </div>
          </Link>
        </Slider>
      </div>
    </div>
  );
};

export default Shots;
