import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

import { FaBars, FaTimes } from "react-icons/fa";
import Profile from "./Profile";
import MyProperties from "./MyProperties";
import MyProjects from "./MyProjects";
import MyLeads from "./MyLeads";
import MyVirtualTour from "./MyVirtualTour";
import Subscription from "./Subscription";
import SavedSerches from "./SavedSerches";
import MyFavourite from "./MyFavourite";
import Offer from "./Offer";
import Advertisement from "./Advertisement";
import { useHistory } from "react-router-dom";

const Dashboard = () => {
  const location = useLocation();
  const page = location.state?.page || "dashboard";
  const history = useHistory();

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // const [activeSection, setActiveSection] = useState("profile");
  // Set active section based on received state or default to "profile"
  const [activeSection, setActiveSection] = useState(
    location.state?.page || "profile"
  );

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (location.state?.page) {
      setActiveSection(location.state.page);
    }
  }, [location.state]);

  const handleLogout = () => {
    sessionStorage.removeItem("accessToken");
    sessionStorage.clear();
    history.push("/");
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Navbar */}
      <nav className="hidden md:flex w-full bg-gray-100 text-black p-4 justify-between items-center px-20">
        <h1 className="text-xl">Dashboard</h1>
        <div className="flex items-center gap-4">
          <div className="text-gray-500 text-sm">
            <Link
              to="/"
              className="text-gray-500 no-underline hover:no-underline hover:text-gray-700"
            >
              Home
            </Link>
            <span className="mx-1">›</span>
            <span className="text-purple-600 font-medium">Dashboard</span>
          </div>
        </div>
      </nav>

      <div className="flex flex-1 flex-col md:flex-row">
        {/* Sidebar */}
        <aside
          className={`w-full md:w-64 bg-white text-black p-4 md:block ${
            isSidebarOpen ? "block" : "hidden"
          }`}
        >
          {/* <h2 className="text-xl font-bold mb-4">Dashboard</h2> */}
          <nav className="flex flex-col space-y-2">
            <button
              onClick={() => setActiveSection("profile")}
              className={`py-3 px-4 rounded-md text-left ${
                activeSection === "profile"
                  ? "bg-gray-200 text-purple-600"
                  : " text-gray-700 hover:bg-gray-300"
              }`}
            >
              Profile
            </button>
            <button
              onClick={() => setActiveSection("myProperties")}
              className={`py-3 px-4 rounded-md text-left ${
                activeSection === "myProperties"
                  ? "bg-gray-200 text-purple-600"
                  : " text-gray-700 hover:bg-gray-300"
              }`}
            >
              My Properties
            </button>
            <button
              onClick={() => setActiveSection("myProjects")}
              className={`py-3 px-4 rounded-md text-left ${
                activeSection === "myProjects"
                  ? "bg-gray-200 text-purple-600"
                  : " text-gray-700 hover:bg-gray-300"
              }`}
            >
              My Projects
            </button>
            <button
              onClick={() => setActiveSection("myLeads")}
              className={`py-3 px-4 rounded-md text-left ${
                activeSection === "myLeads"
                  ? "bg-gray-200 text-purple-600"
                  : " text-gray-700 hover:bg-gray-300"
              }`}
            >
              My Leads
            </button>
            <button
              onClick={() => setActiveSection("myVirtualtour")}
              className={`py-3 px-4 rounded-md text-left ${
                activeSection === "myVirtualtour"
                  ? "bg-gray-200 text-purple-600"
                  : " text-gray-700 hover:bg-gray-300"
              }`}
            >
              My Virtual Tour
            </button>

            <button
              onClick={() => setActiveSection("mySubscriptions")}
              className={`py-3 px-4 rounded-md text-left ${
                activeSection === "mySubscriptions"
                  ? "bg-gray-200 text-purple-600"
                  : " text-gray-700 hover:bg-gray-300"
              }`}
            >
              Subscriptions
            </button>
            <button
              onClick={() => setActiveSection("myFavourite")}
              className={`py-3 px-4 rounded-md text-left ${
                activeSection === "myFavourite"
                  ? "bg-gray-200 text-purple-600"
                  : " text-gray-700 hover:bg-gray-300"
              }`}
            >
              My Favourites
            </button>
            <button
              onClick={() => setActiveSection("saveSerches")}
              className={`py-3 px-4 rounded-md text-left ${
                activeSection === "saveSerches"
                  ? "bg-gray-200 text-purple-600"
                  : " text-gray-700 hover:bg-gray-300"
              }`}
            >
              Saved Searches
            </button>
            <button
              onClick={() => setActiveSection("offers")}
              className={`py-3 px-4 rounded-md text-left ${
                activeSection === "offers"
                  ? "bg-gray-200 text-purple-600"
                  : " text-gray-700 hover:bg-gray-300"
              }`}
            >
              Offers
            </button>
            <button
              onClick={() => setActiveSection("advertisement")}
              className={`py-3 px-4 rounded-md text-left ${
                activeSection === "advertisement"
                  ? "bg-gray-200 text-purple-600"
                  : " text-gray-700 hover:bg-gray-300"
              }`}
            >
              Advertisement
            </button>

            <button
              onClick={handleLogout}
              className={`py-3 px-4 rounded-md text-left ${
                activeSection === "logout"
                  ? "bg-gray-200 text-purple-600"
                  : " text-gray-700 hover:bg-gray-300"
              }`}
            >
              Logout
            </button>
          </nav>
        </aside>

        {/* Mobile Sidebar Toggle */}
        <div className="md:hidden bg-gray-800 text-white p-4 flex justify-between items-center">
          <h2 className="text-xl font-bold">Dashboard</h2>
          <button
            className="text-white"
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          >
            {isSidebarOpen ? (
              <FaTimes className="text-2xl" />
            ) : (
              <FaBars className="text-2xl" />
            )}
          </button>
        </div>

        {/* Main Content */}
        <main className="flex-1">
          {activeSection === "profile" && (
            <>
              <Profile />
            </>
          )}

          {activeSection === "myProperties" && (
            <>
              <MyProperties />
            </>
          )}

          {activeSection === "myProjects" && (
            <>
              <MyProjects />
            </>
          )}

          {activeSection === "myLeads" && (
            <>
              <MyLeads />
            </>
          )}

          {activeSection === "myVirtualtour" && (
            <>
              <MyVirtualTour />
            </>
          )}

          {activeSection === "mySubscriptions" && (
            <>
              <Subscription />
            </>
          )}

          {activeSection === "saveSerches" && (
            <>
              <SavedSerches />
            </>
          )}

          {activeSection === "myFavourite" && (
            <>
              <MyFavourite />
            </>
          )}

          {activeSection === "offers" && (
            <>
              <Offer />
            </>
          )}

          {activeSection === "advertisement" && (
            <>
              <Advertisement />
            </>
          )}

          {activeSection === "logout" && (
            <>
              <logout />
            </>
          )}
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
