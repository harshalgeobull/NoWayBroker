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
<<<<<<< HEAD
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

=======
  const [activeSection, setActiveSection] = useState(location.state?.page || "profile");

  useEffect(() => {
    if (location.state?.page) {
      setActiveSection(location.state.page);
    }
  }, [location.state]);

>>>>>>> 51b6f382d9fea8dd9c5f323e7ab2a43d28ae4d5a
  const handleLogout = () => {
    sessionStorage.removeItem("accessToken");
    sessionStorage.clear();
    history.push("/");
  };
<<<<<<< HEAD
=======

>>>>>>> 51b6f382d9fea8dd9c5f323e7ab2a43d28ae4d5a

  return (
    <div className="flex flex-col min-h-screen">
      {/* Navbar */}
      <nav className="hidden md:flex w-full bg-gray-100 text-black p-4 justify-between items-center px-20">
        <h1 className="text-xl">Dashboard</h1>
        <div className="flex items-center gap-4">
          <div className="text-gray-500 text-sm">
<<<<<<< HEAD
            <Link
              to="/"
              className="text-gray-500 no-underline hover:no-underline hover:text-gray-700"
            >
              Home
            </Link>
=======
            <Link to="/" className="text-gray-500 no-underline hover:no-underline hover:text-gray-700">Home</Link>
>>>>>>> 51b6f382d9fea8dd9c5f323e7ab2a43d28ae4d5a
            <span className="mx-1">›</span>
            <span className="text-purple-600 font-medium">Dashboard</span>
          </div>
        </div>
      </nav>

      <div className="flex flex-1 flex-col md:flex-row">
        {/* Sidebar */}
        <aside
          className={`w-full md:w-64 bg-white text-black p-4 md:block fixed top-0 bottom-0 left-0 md:sticky`}
          style={{ height: "100vh" }}
        >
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
<<<<<<< HEAD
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
=======
        <main className="flex-1 overflow-y-auto p-4">
          {activeSection === "profile" && <Profile />}
          {activeSection === "myProperties" && <MyProperties />}
          {activeSection === "myProjects" && <MyProjects />}
          {activeSection === "myLeads" && <MyLeads />}
          {activeSection === "myVirtualtour" && <MyVirtualTour />}
          {activeSection === "mySubscriptions" && <Subscription />}
          {activeSection === "saveSerches" && <SavedSerches />}
          {activeSection === "myFavourite" && <MyFavourite />}
          {activeSection === "offers" && <Offer />}
          {activeSection === "advertisement" && <Advertisement />}
          {activeSection === "logout" && <logout />}
>>>>>>> 51b6f382d9fea8dd9c5f323e7ab2a43d28ae4d5a
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
