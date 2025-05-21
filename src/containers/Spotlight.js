import React, { useEffect, useState, useRef } from "react";
import { useHistory } from "react-router-dom";
import Slider from "react-slick";
import axios from "axios";
import { GoArrowLeft, GoArrowRight } from "react-icons/go";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const Spotlights = () => {
  const sliderRef = useRef(null);
  const history = useHistory();
  const [projectList, setProjectList] = useState([]);

  useEffect(() => {
    axios
      .post(`${process.env.REACT_APP_API_URL}/cust_api/get_project_list`)
      .then((response) => {
        if (response.data && response.data.data) {
          setProjectList(response.data.data);
        } else {
          console.log("No data found");
        }
      })
      .catch((error) => {
        console.error("API Error:", error);
      });
  }, []);

  const handleClick = () => {
    history.push("/ProjectList");
  };

  const handleProjectClick = (projectId) => {
    history.push(`/projectdetail/${encodeURIComponent(projectId)}`);
  };

  const settings = {
    infinite: true,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    arrows: false,
    cssEase: "linear",
    responsive: [
      {
        breakpoint: 300,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 3,
          infinite: true,
        },
      },
      {
        breakpoint: 300,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 3,
          infinite: true,
        },
      },
    ],
  };


  return (
    <div className="bg-white py-4 ml-10 mr-10 rounded-2xl">
      <div className="flex flex-col sm:flex-row items-center justify-between px-2">
        <div className="flex flex-col text-center sm:text-left">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-800">
            Builders Projects
          </h2>
          <p className="text-gray-500">Go from browsing to buying</p>
        </div>

        <div className="flex items-center space-x-3 mt-4 sm:mt-0 w-full sm:w-auto mb-3">
          <button
            className="bg-white text-purple-700 border-2 border-purple-700 py-2 px-4 sm:px-6 text-sm rounded-lg w-full sm:hidden"
            onClick={handleClick}
          >
            View All Projects
          </button>
          <button
            className="bg-white text-purple-500 border-2 border-purple-500 py-2 px-4 sm:px-6 text-sm rounded-lg hidden sm:block"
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

      <Slider ref={sliderRef} {...settings} className="mx-auto">
        {projectList.map((project, index) => (
          <div key={index} className="px-4">
            <div className="max-w-[500px] w-full bg-white rounded-3xl ">
              <div className="relative">
                <img
                  src={project.cover_image}
                  alt={project.name}
                  className="w-full h-[450px] object-cover rounded-3xl cursor-pointer"
                  onClick={() => handleProjectClick(project._id)}
                />
                <div className="absolute left-1/2 transform -translate-x-1/2 bottom-0 w-[80%] sm:w-80 h-[100px] bg-gray-800/60 backdrop-blur-md flex flex-col justify-end p-4 rounded-t-3xl">
                  <div className="absolute -top-7 left-1/2 transform -translate-x-1/2 bg-white border-2 border-gray-200 w-[55px] h-[55px] rounded-full flex justify-center items-center shadow-lg overflow-hidden">
                    <img
                      src={project.cover_image}
                      alt={project.project_name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h3 className="text-center text-white text-lg font-semibold">
                    {project.project_name}
                  </h3>
                </div>
              </div>

              <div className="px-14 sm:px-14">
                <div className="bg-white shadow-sm p-3 text-center rounded-b-3xl">
                  <p className="text-[17px] text-gray-500 line-clamp-2">
                    {project.project_description}
                  </p>
                  <h4 className="text-lg sm:text-md font-bold text-gray-800 mt-2">
                    ₹ {project.average_project_price}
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