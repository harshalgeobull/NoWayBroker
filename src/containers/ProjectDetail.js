import { React, useState, useRef } from "react";
import { FaRupeeSign } from "react-icons/fa";
import { FiShare2, FiHeart } from "react-icons/fi";
import { AiOutlineGlobal, AiFillHome } from "react-icons/ai";
import { MdDateRange } from "react-icons/md";
import { BiShapeSquare } from "react-icons/bi";
import { PiCubeFocus, PiCricketThin } from "react-icons/pi";
import Slider from "react-slick";
import { GoArrowLeft, GoArrowRight } from "react-icons/go";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { IoCloseCircleOutline } from "react-icons/io5";
import { useHistory } from "react-router-dom";

const ProjectDetail = () => {
  const [showAllImages, setShowAllImages] = useState(false);
  const sliderRef = useRef(null);
  const history = useHistory();

  const handleViewAll = () => {
    history.push("/projectlist");
  };

  const projects = [
    {
      name: "LandAsia LA City",
      image: "/image/r1.jpg",
      description:
        "2,3 BHK Apartment, Independent House/Villa, Chakrata Road, Dehradun",
      price: "₹ 84.5 Lacs - 1.37 Cr",
    },
    {
      name: "DLF The Arbour",
      image: "/image/r2.jpg",
      description:
        "2,3 BHK Apartment, Independent House/Villa, Chakrata Road, Dehradun",
      price: "₹ 84.5 Lacs - 1.37 Cr",
    },
    {
      name: "Nyati Elite",
      image: "/image/r3.jpg",
      description:
        "2,3 BHK Apartment, Independent House/Villa, Chakrata Road, Dehradun",
      price: "₹ 84.5 Lacs - 1.37 Cr",
    },
  ];

  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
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

  const [isOpen, setIsOpen] = useState(false);

  const [showAllAmenities, setShowAllAmenities] = useState(false);

  const amenitiesList = [
    "Cricket Pitch",
    "Reflexology Park",
    "Spa",
    "Landscaping Tree",
    "Gymnasium",
    "Swimming Pool",
    "Gym",
    "Swimming Pool",
    "Kid Pool",
    "Fire Fighting System",
  ];

  const displayedAmenities = showAllAmenities
    ? amenitiesList
    : amenitiesList.slice(0, 8);

  const toggleAmenities = () => {
    setShowAllAmenities(!showAllAmenities);
  };

  return (
    <div className="max-w-full px-4 md:px-16 mx-auto">
      {/* Property Details Section */}
      <div className="bg-purple-50 shadow-sm rounded-lg p-4 mb-4 relative">
        {/* Price Section - Moved to top on mobile */}
        <div className="flex flex-col sm:absolute sm:top-4 sm:right-4 items-start sm:items-end space-y-1 mb-4 sm:mb-0">
          <p className="text-xl sm:text-2xl font-bold text-purple-600 flex items-center">
            <FaRupeeSign className="mr-2" /> 2.50 Cr - ₹6.75 Cr
          </p>
          <p className="text-sm font-bold text-black flex items-center sm:-mt-2">
            ₹34.98 k - ₹43.62 k/sq.ft
          </p>
        </div>

        {/* Property Title and Info */}
        <div className="ml-0 sm:ml-2 mt-0 sm:mt-2">
          <div className="flex items-center gap-2">
            <h2 className="text-2xl sm:text-3xl font-normal">
              Kalpataru Advay
            </h2>

            {/* RERA badge  */}
            <div className="flex items-center gap-1 px-2 py-1 bg-white  shadow-sm">
              <div className="w-6 h-6 rounded-full bg-green-400 flex items-center justify-center">
                <svg
                  className="w-4 h-4 text-white"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2.5}
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
              <span className="text-sm text-gray-700 font-medium">RERA</span>
            </div>
          </div>

          <p className="text-base sm:text-lg text-gray-700 font-bold">
            By <span className="text-purple-500">Sales Enquiry</span>
          </p>
          <p className="text-gray-600 text-xs sm:text-sm mt-1">
            Gen. A.K. Vaidya Marg, Goregaon - Mulund Link Rd, Opp. Lachhiram
            Plaza,
            <br className="hidden sm:block" /> Gokuldham Colony, Goregaon E,
            Western Suburbs, Mumbai
          </p>
        </div>

        {/* Property Features */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between w-full mt-4">
          <div className="flex flex-wrap gap-2 sm:gap-4 w-full sm:w-auto justify-between sm:justify-start">
            <div className="pr-2 sm:pr-4 border-r-2 border-purple-100 flex flex-col items-start sm:items-center">
              <p className="flex items-center text-sm sm:text-base">
                <AiFillHome className="text-lg sm:text-xl text-purple-700" />
                <span className="ml-1">2, 3, 4 BHK</span>
              </p>
              <span className="text-xs sm:text-sm text-gray-600 leading-none">
                Apartment Conf
              </span>
            </div>

            <div className="px-2 sm:px-4 border-r-2 border-purple-100 flex flex-col items-start sm:items-center">
              <p className="flex items-center text-sm sm:text-base">
                <BiShapeSquare className="text-lg sm:text-xl text-purple-700" />
                <span className="ml-1">635 - 1835 sq.ft</span>
              </p>
              <span className="text-xs sm:text-sm text-gray-600 leading-none">
                Carpet Area
              </span>
            </div>

            <div className="pl-2 sm:pl-3 flex flex-col items-start sm:items-center">
              <p className="flex items-center text-sm sm:text-base">
                <MdDateRange className="text-lg sm:text-xl text-purple-700" />
                <span className="ml-1">Jun, 2030</span>
              </p>
              <span className="text-xs sm:text-sm text-gray-600 leading-none">
                Possession Starts
              </span>
            </div>
          </div>

          {/* Action Buttons - Stacked on mobile */}
          <div className="flex flex-wrap gap-2 sm:gap-4 mt-4 md:mt-0 w-full sm:w-auto">
            <button className="bg-white border text-purple-600 px-3 py-1 sm:px-4 sm:py-2 rounded-lg text-sm sm:text-lg flex items-center gap-2 w-full sm:w-auto justify-center">
              <PiCubeFocus size={18} />
              <span>Virtual Tour</span>
            </button>
            <button className="bg-white text-black px-3 py-1 sm:px-4 sm:py-2 border rounded-lg text-sm sm:text-lg w-full sm:w-auto">
              Download Brochure
            </button>
            <button className="bg-purple-600 text-white px-3 py-1 sm:px-4 sm:py-2 rounded-lg text-sm sm:text-lg w-full sm:w-auto">
              Contact Details
            </button>

            <div className="flex gap-2 sm:gap-4 w-full sm:w-auto justify-between sm:justify-start">
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-white flex items-center justify-center rounded-md cursor-pointer">
                <FiHeart className="text-gray-600 text-xl sm:text-2xl" />
              </div>
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-white flex items-center justify-center rounded-md cursor-pointer">
                <FiShare2 className="text-gray-600 text-xl sm:text-2xl" />
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Image Section & Contact Form */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="col-span-2 grid grid-cols-1 md:grid-cols-2 gap-2">
          <img
            src="/image/bgbg1.jpg"
            alt="Living Room"
            className="rounded-2xl w-full h-64 md:h-96 object-cover"
          />
          <div className="flex flex-col gap-2">
            <img
              src="/image/bgbg2.jpg"
              alt="Room"
              className="rounded-2xl w-full h-32 md:h-48 object-cover"
            />
            <div
              className="relative cursor-pointer"
              onClick={() => setShowAllImages(true)}
            >
              <img
                src="/image/bgbg1.jpg"
                alt="Room"
                className="rounded-2xl w-full h-32 md:h-48 object-cover"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50 text-white text-xl font-semibold rounded-2xl">
                +10 View All
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white shadow-lg rounded-2xl p-4">
          <h3 className="text-xl font-semibold">Contact Agent</h3>
          <div className="flex items-center space-x-6 my-6 border-b-2 border-black">
            <img
              src="/image/dev1.avif"
              alt="Agent"
              className="w-16 h-16 rounded-full"
            />
            <span className="text-lg font-semibold">Augusta Silva</span>
          </div>

          <form>
            <input
              type="text"
              placeholder="Name"
              className="w-full border p-3 rounded-md mb-3 text-lg"
            />
            <input
              type="text"
              placeholder="Phone Number"
              className="w-full border p-3 rounded-md mb-3 text-lg"
            />
            <textarea
              placeholder="Message"
              className="w-full border p-3 rounded-md mb-3 py-4 text-lg"
            ></textarea>
            <button className="w-full bg-purple-600 text-white py-3 rounded-lg text-lg mb-3">
              Send Enquiry
            </button>
            <button className="bg-white text-purple-500 border border-purple-900 py-2 px-4 w-full rounded-lg text-lg">
              Download Brochure
            </button>
          </form>
        </div>
      </div>

      {/* Modal for Viewing All Images */}
      {showAllImages && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center">
          <div className="bg-white p-6 rounded-lg w-11/12 h-5/6 overflow-auto">
            <button
              className="absolute top-4 right-4 text-white text-3xl"
              onClick={() => setShowAllImages(false)}
            >
              ×
            </button>
            <h2 className="text-2xl font-semibold mb-4">Gallery</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
              {[...Array(10)].map((_, i) => (
                <img
                  key={i}
                  src={`/image/bgbg${(i % 3) + 1}.jpg`}
                  alt="Room"
                  className="w-full h-48 object-cover rounded-lg"
                />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* About Property Section */}
      <div className="bg-white shadow-md mt-4 rounded-2xl p-4">
        <h3 className="text-xl font-bold text-gray-700">
          About Kalpataru Advay
        </h3>
        <p className="text-gray-600 mt-2">
          When they say there’s no place like home, the adage rings true. Your
          home is a sanctuary whose walls are privy to every joyful moment. It
          is the hearth of your family and a distinct expression of your
          stature. Finding one that ticks all the boxes has been a rarity. Until
          now. Introducing a stellar landmark, designed for families who seek to
          rise above the ordinary and covet an illustrious life. With sizeable
          residences, an abundance of privileges, and the exclusivity of
          community living, there’s no place in the neighborhood quite like
          these homes.
        </p>
      </div>

      {/* Property Location Section */}
      <div className="bg-white shadow-sm mt-6 rounded-lg p-3">
        <h3 className="text-xl font-semibold">Property Location</h3>
        <p className="text-sm font-semibold text-black mt-1">
          C.T.S No.2 (Pt),Ashok Nagar,Nr Don Bosco School,Borivali, Mumbai,40064
        </p>
      </div>

      {/* Overview Section */}
      <div className="bg-white shadow-sm rounded-lg mt-4 p-4">
        <h3 className="text-xl font-semibold mb-3">Overview</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-y-2 text-gray-700 text-sm">
          {[
            ["Project Area", "5.88 Acres (46% open)"],
            ["Sizes", "635-1835 sq.ft."],
            ["Project Size", "3 Buildings-650 units"],
            ["Launch Date", "Aug 2024"],
            ["Avg Price", "34.98k - 43.62k/sq.ft."],
            ["Possessions Starts", "jun 2030"],
            ["Configurations", "2, 3, 4 Bhk Apartments"],
            ["RERA ID", "p51234"],
          ].map(([key, value], index) => (
            <div key={index} className="flex justify-start p-2 border-gray-200">
              <span className="text-gray-500 w-1/2">{key}</span>
              <span
                className={
                  key === "RERA ID"
                    ? "font-semibold text-purple-600"
                    : "font-semibold"
                }
              >
                {value}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Price & Floor Plan Section */}
      <div className="bg-white shadow-sm mt-4 rounded-lg p-4">
        <h2 className="text-xl font-bold">Price & Floor Plan</h2>
        <div className="flex flex-wrap gap-4 mt-4">
          <button className="bg-purple-50 border text-purple-600 px-4 py-2 rounded-lg">
            2 BHK
            <br />
            2.77 Cr - 3.50 Cr
          </button>
          <button className="bg-gray-100 px-4 py-2 border rounded-lg">
            3 BHK
            <br />
            2.77 Cr - 3.50 Cr
          </button>
          <button className="bg-gray-100 px-4 py-2 border rounded-lg">
            4 BHK
            <br />
            2.77 Cr - 3.50 Cr
          </button>
        </div>
        <div className="flex flex-col md:flex-row mt-4 gap-4">
          <div className="w-20 md:w-2/2 space-y-2">
            <p className="text-purple-600 underline">635 sq.ft</p>
            <p className="text-gray-400">646 sq.ft</p>
            <p className="text-gray-400">743 sq.ft</p>
            <p className="text-gray-400">753 sq.ft</p>
          </div>
          <img
            src="/image/plots.jpg"
            alt="Floor Plan"
            className="w-96 object-cover rounded-xl cursor-pointer"
            onClick={() => setIsOpen(true)}
          />
          <div className="w-96 md:w-1/4 text-right">
            <p className="text-gray-400">Price</p>
            <p className="text-xl font-bold">₹ 2.77 Cr</p>
            <p className="text-gray-400 mt-4">Carpet Area</p>
            <p className="font-semibold">635 - 1835 sq.ft.</p>
          </div>
        </div>

        {/* Modal */}
        {isOpen && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
            <div className="bg-white p-4 rounded-lg shadow-lg relative">
              <button
                className="absolute top-2 right-2 text-black hover:text-black text-2xl"
                onClick={() => setIsOpen(false)}
              >
                <IoCloseCircleOutline />
              </button>
              <img
                src="/image/plots.jpg"
                alt="Floor Plan"
                className="w-[500px] h-auto rounded-lg"
              />
            </div>
          </div>
        )}
      </div>

      {/* Amenities Section */}
      <div className="bg-white shadow-sm mt-4 rounded-lg p-4">
        <h3 className="text-xl font-semibold">Amenities</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-4">
          {displayedAmenities.map((amenity, index) => (
            <p key={index} className="flex items-center">
              <PiCricketThin className="text-black text-lg mr-2" /> {amenity}
            </p>
          ))}
        </div>
        {amenitiesList.length > 8 && !showAllAmenities && (
          <p
            className="font-bold text-purple-500 ml-4 mt-2 cursor-pointer"
            onClick={toggleAmenities}
          >
            +{amenitiesList.length - 8} More
          </p>
        )}
      </div>

      {/* Floors, Walls, Ceilings, Counters, Fittings/Fixtures, Door and Window, Electrical, Security System Sections */}
      {[
        "Floors",
        "Walls",
        "Ceilings",
        "Counters",
        "Fittings/Fixtures",
        "Door and Window",
        "Electrical",
        "Security System",
      ].map((section, index) => (
        <div key={index} className="bg-white shadow-sm mt-4 rounded-lg p-4">
          <h3 className="text-xl font-semibold">{section}</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-y-2 text-gray-700 text-sm mt-4">
            {[
              ["Living/Dining (sq ft)", "vitrified Tiles"],
              ["kitchen and Toilets", "Imported marbale Flooring"],
              ["Bedroom", " vitrified Tiles"],
              ["Balcony", "Imported marble"],
            ].map(([key, value], i) => (
              <div key={i} className="flex justify-start p-2 border-gray-200">
                <span className="text-gray-500 w-1/2">{key}</span>
                <span className="font-semibold">{value}</span>
              </div>
            ))}
          </div>
        </div>
      ))}

      {/* Location Section with Map */}
      <div className="bg-white shadow-sm mt-4 rounded-2xl p-4">
        <h2 className="text-xl font-bold text-gray-900">Location</h2>
        <div className="mt-4 overflow-hidden rounded-lg">
          <iframe
            className="w-full h-96 rounded-2xl"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3151.8354345090935!2d-122.41941568468179!3d37.7749295797586!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8085809c5b5aaf0d%3A0x4a0b3e62c29d5df!2sHollywood!5e0!3m2!1sen!2sus!4v1633075963435!5m2!1sen!2sus"
            allowFullScreen
            loading="lazy"
          ></iframe>
        </div>
      </div>
      {/* Other Projects Section Start */}
      <div className="bg-white py-4 rounded-2xl mt-8">
        <div className="flex flex-col md:flex-row items-center justify-between px-4">
          <div className="flex flex-col">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-800">
              View other Projects
            </h2>
            <p className="text-gray-500">Go from browsing to buying</p>
          </div>

          <div className="flex items-center gap-5 mt-4 md:mt-0">
            <button
              className="bg-white text-purple-700 border-2 border-purple-700 py-2 px-4 sm:px-6 text-sm rounded-lg"
              onClick={handleViewAll}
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

        <Slider ref={sliderRef} {...settings} className="mx-auto mt-4">
          {projects.map((project, index) => (
            <div key={index} className="px-4">
              <div className="max-w-[500px] w-full bg-white rounded-3xl">
                <div className="relative">
                  <img
                    src={project.image}
                    alt={project.name}
                    className="w-full h-64 md:h-96 object-cover rounded-3xl"
                  />

                  <div className="absolute left-1/2 transform -translate-x-1/2 bottom-0 w-80 h-24 bg-gray-800/60 backdrop-blur-md flex flex-col justify-end p-4 rounded-t-3xl">
                    <div className="absolute -top-7 left-1/2 transform -translate-x-1/2 bg-white border-2 border-gray-200 w-14 h-14 rounded-full flex justify-center items-center shadow-lg overflow-hidden">
                      <img
                        src={project.image}
                        alt={project.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <h3 className="text-center text-white text-lg font-semibold">
                      {project.name}
                    </h3>
                  </div>
                </div>

                <div className="px-4">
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
      {/* Other Projects Section End */}
    </div>
  );
};

export default ProjectDetail;
