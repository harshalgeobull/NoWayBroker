import React, { useState, useEffect, useContext, useRef } from "react";
import { FiUser, FiMenu } from "react-icons/fi";
import { Link, useLocation } from "react-router-dom";
import { SearchContext } from "../containers/SearchContext";
import { SearchPropertyContext } from "../containers/SearchPropertyContext";
import Login1 from "../auth/Login1";
import SignUp1 from "../auth/SignUp1";
import { useHistory } from 'react-router-dom';
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import axios from "axios";


const HorizontalNav = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isSignUpModalOpen, setIsSignUpModalOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const dropdownRef = useRef(null); // Reference to the dropdown menu
  const { propertyCity, setPropertyCity } = useContext(SearchContext);
  const { searchCity, setSearchCity } = useContext(SearchContext);
  const [inputValue, setInputValue] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [type, setType] = useState("");
  const location = useLocation();
  const history = useHistory();
  const isPropertyDashboard = location.pathname === "/property-dashboard";

  const searchBarRoutes = [
    "/property",
    "/advisordashboard",
    "/searchdashboard",
    "/allproperties",
  ];

  const isSearchBarVisible = searchBarRoutes.includes(location.pathname);

  const checkLoginStatus = () => {
    const userId = sessionStorage.getItem("accessToken");
    setIsLoggedIn(!!userId);
  };

  useEffect(() => {
    checkLoginStatus();
    const intervalId = setInterval(checkLoginStatus, 1000);
    return () => clearInterval(intervalId);
  }, []);

  const handleLogout = () => {
    setIsDropdownOpen(false);
    sessionStorage.removeItem("accessToken");
    sessionStorage.clear()
    setIsLoggedIn(false);
    history.push('/');
    toast.success("Logout Successfully");

  };

  useEffect(() => {
    if (isDropdownOpen) {
      const timer = setTimeout(() => {
        setIsDropdownOpen(false);
      }, 3000); // 3000ms = 3 seconds

      return () => clearTimeout(timer);
    }
  }, [isDropdownOpen]);


  const [freePostCount, setFreePostCount] = useState(0);
  const userId = sessionStorage.getItem("accessToken");

  useEffect(() => {
    const checkPostLimits = async () => {
      try {
        const profileForm = new FormData();
        profileForm.append("user_id", userId);

        const profileResponse = await axios.post(
          `${process.env.REACT_APP_API_URL}/cust_api/get_profile`,
          profileForm,
          {
            headers: {
              "Content-Type": "multipart/form-data",
            },
          }
        );

        const countData = profileResponse?.data?.count_data;

        if (countData) {
          setFreePostCount(countData.free_post_count || 0);
        }
      } catch (error) {
        console.error("Error checking post limits:", error);
      }
    };

    if (userId) {
      checkPostLimits();
    }
  }, [userId]);


  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Prevent background scrolling when modal is open
  useEffect(() => {
    if (isLoginModalOpen || isSignUpModalOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    // Cleanup when component unmounts
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isLoginModalOpen, isSignUpModalOpen]);

  return (
    <nav className="bg-white flex flex-wrap justify-between items-center rounded-lg text-sm font-light px-4 md:px-20 py-3">
      {/* Left side: Logo and Navigation Tabs */}
      <div className="flex items-center justify-between w-full md:w-auto">
        {/* Logo */}
        <Link to="/">
          <img
            src="/image/app.png"
            alt="Houzza Logo"
            className="w-[75px] h-[70px]"
          />
        </Link>

        {/* Hamburger Menu for Mobile */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden focus:outline-none"
        >
          <FiMenu className="text-black text-2xl" />
        </button>
      </div>

      {/* Navigation Tabs and Search Bar */}
      <div
        className={`${isMobileMenuOpen ? "block" : "hidden"
          } md:flex md:items-center md:space-x-7 w-full md:w-auto mt-4 md:mt-0`}
      >
        {/* Show Search Bar on specific pages */}
        {location.pathname === "/searchdashboard" ? (
          <div className="w-full md:w-auto flex flex-col md:flex-row items-center justify-between gap-4 mt-2 md:mt-0">
            {/* Search Bar for /searchdashboard */}
            <div className="flex items-center flex-wrap gap-2 border-2 border-purple-600 rounded-md px-3 py-2 w-full md:w-[500px] bg-white min-h-12">
              {/* Tags */}
              {searchCity && (
                <span className="bg-gray-200 text-black px-3 py-1 rounded-full text-sm flex items-center">
                  {searchCity}
                  <button
                    className="ml-2 text-black hover:text-gray-600 focus:outline-none"
                    onClick={() => setSearchCity("")}
                  >
                    ✕
                  </button>
                </span>
              )}

              {searchQuery && (
                <span className="bg-gray-200 text-black px-3 py-1 rounded-full text-sm flex items-center">
                  {searchQuery}
                  <button
                    className="ml-2 text-black hover:text-gray-600 focus:outline-none"
                    onClick={() => setSearchQuery("")}
                  >
                    ✕
                  </button>
                </span>
              )}
              {/* Input - always visible */}
              <input
                type="text"
                className="border-none outline-none bg-transparent"
                placeholder="Search Location..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && inputValue.trim() !== "") {
                    setSearchCity(inputValue.trim());
                    setInputValue("");
                  }
                }}
              />
            </div>
          </div>
        ) : ["/property", "/advisordashboard", "/featuredDashboard", "/citywiseproperties/"].includes(location.pathname) && (
          <div className="w-full md:w-auto flex flex-col md:flex-row items-center justify-between gap-4 mt-2 md:mt-0">
            <div className="flex items-center h-12 border-2 border-purple-600 rounded-md px-3 w-full md:w-[500px] bg-white">
              {searchCity && (
                <span className="bg-gray-200 text-black px-3 py-1 rounded-full text-sm flex items-center mr-2">
                  {searchCity}
                  <button
                    className="ml-2 text-black hover:text-gray-600 focus:outline-none"
                    onClick={() => setSearchCity("")}
                  >
                    ✕
                  </button>
                </span>
              )}

              <input
                type="text"
                placeholder="Search Location..."
                className="bg-transparent outline-none text-sm w-full h-full"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    const trimmedValue = inputValue.trim();
                    if (trimmedValue !== "") {
                      setSearchCity(trimmedValue);
                      setInputValue("");
                    }
                  }
                }}
              />
            </div>
          </div>
        )}

        {/* Show tab links only if NOT on dashboard/search pages */}
        {
          !["/searchdashboard", "/property", "/advisordashboard", "/featuredDashboard", "/citywiseproperties/"].includes(location.pathname) && (
            <ul className="flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-10 w-full md:w-auto">
              <li>
                <Link
                  to={{
                    pathname: "/property",
                    state: { propertyType: "Buy" },
                  }}
                  className="no-underline text-gray-600 hover:text-purple-600 transition font-medium hover:no-underline tracking-wider text-lg"
                >
                  BUY
                </Link>
              </li>
              <li>
                <Link
                  to={{
                    pathname: "/property",
                    state: { propertyType: "Rent" },
                  }}
                  className="no-underline text-gray-600 hover:text-purple-600 transition font-medium hover:no-underline tracking-wider text-lg"
                >
                  RENT
                </Link>
              </li>
              <li>
                <Link
                  to={{ pathname: "/property", state: { propertyType: "PG" } }}
                  className="no-underline text-gray-600 hover:text-purple-600 transition font-medium hover:no-underline tracking-wider text-lg"
                >
                  PG
                </Link>
              </li>
              <li>
                <Link
                  to={{
                    pathname: "/property",
                    state: { propertyType: "Commercial" },
                  }}
                  className="no-underline text-gray-600 hover:text-purple-600 transition font-medium hover:no-underline tracking-wider text-lg"
                >
                  COMMERCIAL
                </Link>
              </li>
            </ul>
          )
        }
      </div >


      {/* Right side: Download App, Post Property, and Profile/Login */}
      < div
        className={`${isMobileMenuOpen ? "block" : "hidden"
          } md:flex md:items-center md:space-x-6 w-full md:w-auto mt-4 md:mt-0`}
      >
        <div className="flex flex-col md:flex-row md:space-x-4 space-y-4 md:space-y-0">
          <Link
            to="/download"
            className="text-base font-medium text-purple-500 border-1 border-purple-500 px-4 py-2 rounded transition duration-300 hover:no-underline no-underline hover:text-purple-900 focus:text-purple-900 active:text-purple-900 text-center"
          >
            Download Mobile App
          </Link>
          {isLoggedIn ? (
            <Link
              to="/add_new_property"
              className="text-white font-normal bg-purple-600 border border-gray-300 px-4 py-2 rounded hover:bg-purple-700 transition hover:no-underline no-underline text-base text-center"
            >
              Post Property{" "}
              {freePostCount > 0 && (
                <span className="bg-green-500 px-2 py-0 rounded-full text-black text-sm">
                  FREE
                </span>
              )}
            </Link>
          ) : (
            <button
              onClick={() => setIsLoginModalOpen(true)}
              className="text-white font-normal bg-purple-600 border border-gray-300 px-4 py-2 rounded hover:bg-purple-700 transition hover:no-underline no-underline text-base text-center"
            >
              Post Property{" "}
              <span className="bg-green-500 px-2 py-0 rounded-full text-black text-sm">
                FREE
              </span>
            </button>
          )}
        </div>

        <div className="relative ">
          {isLoggedIn ? (
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="focus:outline-none"
            >
              <FiUser
                className="text-black bg-gray-100 p-2 rounded-full"
                style={{ fontSize: "40px" }}
              />
            </button>
          ) : (
            <button
              onClick={() => setIsLoginModalOpen(true)}
              className="focus:outline-none"
            >
              <FiUser
                className="text-black bg-gray-100 p-2 rounded-full"
                style={{ fontSize: "40px" }}
              />
            </button>
          )}

          {isDropdownOpen && isLoggedIn && (
            <div className="absolute right-0 mt-2 w-44 bg-white border border-gray-200 rounded-md shadow-lg z-50">
              <ul className="py-2 pl-0">
                <li>
                  <Link
                    to={{
                      pathname: "/dashboard",
                      state: { page: "profile" },
                    }}
                    className="block px-4 py-2 text-gray-800 hover:bg-gray-100 no-underline hover:no-underline"
                  >
                    Profile
                  </Link>
                </li>
                <li>
                  <Link
                    to={{
                      pathname: "/dashboard",
                      state: { page: "myProperties" },
                    }}
                    className="block px-4 py-2 text-gray-800 hover:bg-gray-100 no-underline hover:no-underline"
                  >
                    My Properties
                  </Link>
                </li>
                <li>
                  <Link
                    to={{
                      pathname: "/dashboard",
                      state: { page: "myVirtualtour" },
                    }}
                    className="block px-4 py-2 text-gray-800 hover:bg-gray-100 no-underline hover:no-underline"
                  >
                    My Virtual Trial
                  </Link>
                </li>
                <li>
                  <Link
                    to={{
                      pathname: "/dashboard",
                      state: { page: "myFavourite" },
                    }}
                    className="block px-4 py-2 text-gray-800 hover:bg-gray-100 no-underline hover:no-underline"
                  >
                    My Favourites
                  </Link>
                </li>
                <li>
                  <Link
                    to={{
                      pathname: "/dashboard",
                      state: { page: "saveSerches" },
                    }}
                    className="block px-4 py-2 text-gray-800 hover:bg-gray-100 no-underline hover:no-underline"
                  >
                    Saved Serches
                  </Link>
                </li>
                <li>
                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-2 text-gray-800 hover:bg-gray-100 no-underline hover:no-underline"
                  >
                    Logout
                  </button>
                </li>
              </ul>
            </div>
          )}
        </div>
      </div >

      {/* Modals */}
      < Login1
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
        onSwitchToSignUp={() => {
          setIsLoginModalOpen(false);
          setIsSignUpModalOpen(true);
        }}
      />

      < SignUp1
        isOpen={isSignUpModalOpen}
        onClose={() => setIsSignUpModalOpen(false)}
        onSwitchToLogin={() => {
          setIsSignUpModalOpen(false);
          setIsLoginModalOpen(true);
        }}
      />

    </nav >
  );
};

export default HorizontalNav;

