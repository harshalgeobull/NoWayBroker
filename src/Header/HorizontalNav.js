// import React, { useState, useEffect, useContext } from "react";
// import { FiUser, FiMenu } from "react-icons/fi";
// import { Link, useLocation } from "react-router-dom";
// import { SearchContext } from "../containers/SearchContext";
// import Login1 from "../auth/Login1";
// import SignUp1 from "../auth/SignUp1";
// import { useHistory } from 'react-router-dom';

// const HorizontalNav = () => {
//   const [isLoggedIn, setIsLoggedIn] = useState(false);
//   const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
//   const [isSignUpModalOpen, setIsSignUpModalOpen] = useState(false);
//   const [isDropdownOpen, setIsDropdownOpen] = useState(false);
//   const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

//   const { city, setCity } = useContext(SearchContext);
//   const [searchQuery, setSearchQuery] = useState("");
//   const location = useLocation();
//   const history = useHistory();
  
//   const searchBarRoutes = [
//     "/property",
//     "/advisordashboard",
//     "/searchdashboard",
//     "/allproperties",
//   ];

//   const isSearchBarVisible = searchBarRoutes.includes(location.pathname);

//   const checkLoginStatus = () => {
//     const userId = sessionStorage.getItem("accessToken");
//     setIsLoggedIn(!!userId);
//   };

//   useEffect(() => {
//     checkLoginStatus();
//     const intervalId = setInterval(checkLoginStatus, 1000);
//     return () => clearInterval(intervalId);
//   }, []);

//   const handleLogout = () => {
//     setIsDropdownOpen(false);
//     sessionStorage.removeItem("accessToken");
//     sessionStorage.clear()
//     setIsLoggedIn(false);
//     history.push('/');

//   };

//   return (
//     <nav className="bg-white flex flex-wrap justify-between items-center rounded-lg text-sm font-light px-4 md:px-20 py-3">
//       {/* Left side: Logo and Navigation Tabs */}
//       <div className="flex items-center justify-between w-full md:w-auto">
//         {/* Logo */}
//         <Link to="/">
//           <img
//             src="/image/app.png"
//             alt="Houzza Logo"
//             className="w-[75px] h-[70px]"
//           />
//         </Link>

//         {/* Hamburger Menu for Mobile */}
//         <button
//           onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
//           className="md:hidden focus:outline-none"
//         >
//           <FiMenu className="text-black text-2xl" />
//         </button>
//       </div>

//       {/* Navigation Tabs and Search Bar */}
//       <div
//         className={`${
//           isMobileMenuOpen ? "block" : "hidden"
//         } md:flex md:items-center md:space-x-7 w-full md:w-auto mt-4 md:mt-0`}
//       >
//         {isSearchBarVisible ? (
//           <div className="w-full md:w-[600px] flex justify-center md:justify-start items-center mt-2 bg-white relative">
//             {/* Search Input */}
//             <div className="border p-2 rounded-md w-full md:w-full py-3 flex items-center flex-wrap gap-2">
//               {location.pathname === "/searchdashboard" && city && (
//                 <span className="bg-gray-200 text-black px-3 py-1 rounded-full text-sm flex items-center">
//                   {city}
//                   <button
//                     className="ml-2 text-black hover:text-gray-200 focus:outline-none"
//                     onClick={() => setCity("")}
//                   >
//                     ✕
//                   </button>
//                 </span>
//               )}

//               <input
//                 type="text"
//                 placeholder="Search for properties..."
//                 className="bg-transparent outline-none text-gray-600 text-sm flex-grow px-2"
//                 value={searchQuery}
//                 onChange={(e) => setSearchQuery(e.target.value)}
//               />
//             </div>
//           </div>
//         ) : (
//           <ul className="flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-10 w-full md:w-auto">
//             <li>
//               <Link
//                 to={{
//                   pathname: "/property",
//                   state: { propertyType: "Sell" },
//                 }}
//                 className="no-underline text-gray-600 hover:text-purple-600 transition font-medium hover:no-underline tracking-wider text-lg"
//               >
//                 BUY
//               </Link>
//             </li>
//             <li>
//               <Link
//                 to={{
//                   pathname: "/property",
//                   state: { propertyType: "Rent" },
//                 }}
//                 className="no-underline text-gray-600 hover:text-purple-600 transition font-medium hover:no-underline tracking-wider text-lg"
//               >
//                 RENT
//               </Link>
//             </li>
//             <li>
//               <Link
//                 to={{ pathname: "/property", state: { propertyType: "PG" } }}
//                 className="no-underline text-gray-600 hover:text-purple-600 transition font-medium hover:no-underline tracking-wider text-lg"
//               >
//                 PG
//               </Link>
//             </li>
//             <li>
//               <Link
//                 to={{
//                   pathname: "/property",
//                   state: { propertyType: "Commercial" },
//                 }}
//                 className="no-underline text-gray-600 hover:text-purple-600 transition font-medium hover:no-underline tracking-wider text-lg"
//               >
//                 COMMERCIAL
//               </Link>
//             </li>
//           </ul>
//         )}
//       </div>

//       {/* Right side: Download App, Post Property, and Profile/Login */}
//       <div
//         className={`${
//           isMobileMenuOpen ? "block" : "hidden"
//         } md:flex md:items-center md:space-x-6 w-full md:w-auto mt-4 md:mt-0`}
//       >
//         <div className="flex flex-col md:flex-row md:space-x-4 space-y-4 md:space-y-0">
//         <Link
//           to="/download"
//           className="text-base font-medium text-purple-900 border-1 border-purple-700 px-4 py-2 rounded transition duration-300 hover:no-underline no-underline hover:text-purple-900 focus:text-purple-900 active:text-purple-900 text-center"
//         >
//           Download Mobile App
//         </Link>

//         <Link
//           to="/add_new_property"
//           className="text-white font-normal bg-purple-600 border border-gray-300 px-4 py-2 rounded hover:bg-purple-700 transition hover:no-underline no-underline text-base text-center"
//         >
//           Post Property{" "}
//           <span className="bg-green-500 px-2 py-0 rounded-full text-black text-sm">
//             FREE
//           </span>
//         </Link>
//         </div>

//         <div className="relative ">
//           {isLoggedIn ? (
//             <button
//               onClick={() => setIsDropdownOpen(!isDropdownOpen)}
//               className="focus:outline-none"
//             >
//               <FiUser
//                 className="text-black bg-gray-100 p-2 rounded-full"
//                 style={{ fontSize: "40px" }}
//               />
//             </button>
//           ) : (
//             <button
//               onClick={() => setIsLoginModalOpen(true)}
//               className="focus:outline-none"
//             >
//               <FiUser
//                 className="text-black bg-gray-100 p-2 rounded-full"
//                 style={{ fontSize: "40px" }}
//               />
//             </button>
//           )}

//           {isDropdownOpen && isLoggedIn && (
//             <div className="absolute right-0 mt-2 w-44 bg-white border border-gray-200 rounded-md shadow-lg z-50">
//               <ul className="py-2 pl-0">
//                 <li>
//                   <Link
//                     to={{
//                       pathname: "/dashboard",
//                       state: { page: "profile" },
//                     }}
//                     className="block px-4 py-2 text-gray-800 hover:bg-gray-100 no-underline hover:no-underline"
//                   >
//                     Profile
//                   </Link>
//                 </li>
//                 <li>
//                   <Link
//                     to={{
//                       pathname: "/dashboard",
//                       state: { page: "myProperties" },
//                     }}
//                     className="block px-4 py-2 text-gray-800 hover:bg-gray-100 no-underline hover:no-underline"
//                   >
//                     My Properties
//                   </Link>
//                 </li>
//                 <li>
//                   <Link
//                     to={{
//                       pathname: "/dashboard",
//                       state: { page: "myVirtualtour" },
//                     }}
//                     className="block px-4 py-2 text-gray-800 hover:bg-gray-100 no-underline hover:no-underline"
//                   >
//                     My Virtual Trial
//                   </Link>
//                 </li>
//                 <li>
//                   <Link
//                     to={{
//                       pathname: "/dashboard",
//                       state: { page: "myFavourite" },
//                     }}
//                     className="block px-4 py-2 text-gray-800 hover:bg-gray-100 no-underline hover:no-underline"
//                   >
//                     My Favourites
//                   </Link>
//                 </li>
//                 <li>
//                   <Link
//                     to={{
//                       pathname: "/dashboard",
//                       state: { page: "saveSerches" },
//                     }}
//                     className="block px-4 py-2 text-gray-800 hover:bg-gray-100 no-underline hover:no-underline"
//                   >
//                     Saved Serches
//                   </Link>
//                 </li>
//                 <li>
//                   <button
//                     onClick={handleLogout}
//                     className="w-full text-left px-4 py-2 text-gray-800 hover:bg-gray-100 no-underline hover:no-underline"
//                   >
//                     Logout
//                   </button>
//                 </li>
//               </ul>
//             </div>
//           )}
//         </div>
//       </div>

//       {/* Modals */}
//       <Login1
//         isOpen={isLoginModalOpen}
//         onClose={() => setIsLoginModalOpen(false)}
//         onSwitchToSignUp={() => {
//           setIsLoginModalOpen(false);
//           setIsSignUpModalOpen(true);
//         }}
//       />

//       <SignUp1
//         isOpen={isSignUpModalOpen}
//         onClose={() => setIsSignUpModalOpen(false)}
//         onSwitchToLogin={() => {
//           setIsSignUpModalOpen(false);
//           setIsLoginModalOpen(true);
//         }}
//       />
//     </nav>
//   );
// };

// export default HorizontalNav;


import React, { useState, useEffect, useContext } from "react";
import { FiUser, FiMenu } from "react-icons/fi";
import { Link, useLocation } from "react-router-dom";
import { SearchContext } from "../containers/SearchContext";
import Login1 from "../auth/Login1";
import SignUp1 from "../auth/SignUp1";
import { useHistory } from 'react-router-dom';

const HorizontalNav = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isSignUpModalOpen, setIsSignUpModalOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const { city, setCity } = useContext(SearchContext);
  const [searchQuery, setSearchQuery] = useState("");
  const location = useLocation();
  const history = useHistory();
  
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

  };
  
  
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
        className={`${
          isMobileMenuOpen ? "block" : "hidden"
        } md:flex md:items-center md:space-x-7 w-full md:w-auto mt-4 md:mt-0`}
      >
        <ul className="flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-10 w-full md:w-auto">
          <li>
            <Link
              to={{
                pathname: "/property",
                state: { propertyType: "Sell" },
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
      </div>

      {/* Right side: Download App, Post Property, and Profile/Login */}
      <div
        className={`${
          isMobileMenuOpen ? "block" : "hidden"
        } md:flex md:items-center md:space-x-6 w-full md:w-auto mt-4 md:mt-0`}
      >
        <div className="flex flex-col md:flex-row md:space-x-4 space-y-4 md:space-y-0">
          <Link
            to="/download"
            className="text-base font-medium text-purple-900 border-1 border-purple-700 px-4 py-2 rounded transition duration-300 hover:no-underline no-underline hover:text-purple-900 focus:text-purple-900 active:text-purple-900 text-center"
          >
            Download Mobile App
          </Link>

          <Link
            to="/add_new_property"
            className="text-white font-normal bg-purple-600 border border-gray-300 px-4 py-2 rounded hover:bg-purple-700 transition hover:no-underline no-underline text-base text-center"
          >
            Post Property{" "}
            <span className="bg-green-500 px-2 py-0 rounded-full text-black text-sm">
              FREE
            </span>
          </Link>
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
      </div>

      {/* Modals */}
      <Login1
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
        onSwitchToSignUp={() => {
          setIsLoginModalOpen(false);
          setIsSignUpModalOpen(true);
        }}
      />

      <SignUp1
        isOpen={isSignUpModalOpen}
        onClose={() => setIsSignUpModalOpen(false)}
        onSwitchToLogin={() => {
          setIsSignUpModalOpen(false);
          setIsLoginModalOpen(true);
        }}
      />
        {isSearchBarVisible  && (
          <div className="w-full flex justify-center md:  w-full flex justify-start items-center mt-2 bg-white relative ">
            {/* Search Input */}
            <div className="border p-2 rounded-md w-full md:w-full py-3 flex items-center flex-wrap gap-2">
              {location.pathname === "/searchdashboard" && city && (
                <span className="bg-gray-200 text-black px-3 py-1 rounded-full text-sm flex items-center">
                  {city}
                  <button
                    className="ml-2 text-black hover:text-gray-200 focus:outline-none"
                    onClick={() => setCity("")}
                  >
                    ✕
                  </button>
                </span>
              )}

              <input
                type="text"
                placeholder="Search for properties..."
                className="bg-transparent outline-none text-gray-600 text-sm flex-grow px-2"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
        )}
    </nav>
  );
};

export default HorizontalNav;

