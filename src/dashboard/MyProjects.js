import React, { useState, useEffect, useRef } from "react";
import { IoIosSearch } from "react-icons/io";
import { Trash } from "@phosphor-icons/react";
import { Link } from "react-router-dom";
import { IoCloseCircleOutline } from "react-icons/io5";
import DeleteProject from "./DeleteProject";
import axios from "axios";
import { toast } from 'react-toastify';
import { useHistory } from "react-router-dom";



const MyProjects = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const itemsPerPage = 10;
  const [city, setCity] = useState("");
  const [locality, setLocality] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const userId = sessionStorage.getItem("accessToken");
  const [projects, setProjects] = useState([]);
  const [selectedProject, setSelectedProject] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [searchKeyword, setSearchKeyword] = useState("");
  const history = useHistory();


  const handleDeleteClick = (project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const handleConfirmDelete = async (project_id) => {
    setIsModalOpen(false);

    if (!userId) {
      toast.error("You must be logged in to delete a project.");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("project_id", project_id);

      const res = await axios.delete(
        `${process.env.REACT_APP_API_URL}/cust_api/delete_project`,
        {
          data: formData,
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      if (res.data.status === 1) {
        toast.success("project deleted successfully.");
        setProjects((prev) =>
          prev.filter((item) => item.id !== project_id)
        );
      } else {
        toast.error(res.data.message || "Failed to delete project.");
        console.error("Failed to delete project:", res.data.message);
      }
    } catch (error) {
      toast.error("An error occurred while deleting the project.");
      console.error("Error deleting project:", error);
    }
  };



  const handleStatusClick = (project) => {
    if (project.status === "Project Sold Out") {
      setSelectedProject(project);
      setShowModal(true);
    }
  };


  useEffect(() => {
    const fetchProjects = async () => {
      const formData = new FormData();
      formData.append("user_id", userId);
      formData.append("page", currentPage);
      formData.append("page_size", itemsPerPage);

      try {
        const response = await axios.post(
          `${process.env.REACT_APP_API_URL}/cust_api/get_project_list`,
          formData
        );

        // Log the response for debugging
        console.log(response.data);

        if (response.data.status === 1) {
          const transformed = response.data.data.map((item) => ({
            id: item._id,
            title: item.project_name,
            location: item.address,
            date: item.created_at
              ? new Date(item.created_at).toLocaleDateString("en-GB", {
                day: "2-digit",
                month: "long",
                year: "numeric",
              })
              : "N/A",
            status: "Project Sold Out",
            soldOut: false,
            image: item.cover_image || "https://via.placeholder.com/150",
            admin_approval: item.admin_approval,
            bhk_type: item.congfigurations ? `${item.congfigurations} BHK` : "BHK Not Mentioned",
          }));

          // Log transformed data
          console.log("Transformed projects:", transformed);

          setProjects(transformed);
          setTotalCount(response.data.total_count);
        } else {
          console.error("Failed to fetch projects, status:", response.data.status);
        }
      } catch (err) {
        console.error("Failed to fetch projects", err);
      }
    };

    fetchProjects();
  }, [userId, currentPage, itemsPerPage]);



  const handleSearch = async () => {
    const formData = new FormData();
    formData.append("user_id", userId);
    formData.append("search_keyword", searchKeyword);

    try {
      const response = await axios.post(
        `${process.env.REACT_APP_API_URL}/cust_api/my_project_search`,
        formData
      );
      console.log("Search API Response:", response.data);

      if (response.data.status === 1) {
        const transformed = response.data.data.map((item) => ({
          id: item._id,
          title: item.project_name,
          location: item.address,
          date: item.created_at
            ? new Date(item.created_at).toLocaleDateString("en-GB", {
              day: "2-digit",
              month: "long",
              year: "numeric",
            })
            : "N/A",
          status: "Project Sold Out",
          soldOut: false,
          image: item.cover_image
            ? `${process.env.REACT_APP_API_URL}/${item.cover_image}`
            : "https://via.placeholder.com/150",
          admin_approval: item.admin_approval,
          bhk_type: item.congfigurations ? `${item.congfigurations} BHK` : "BHK Not Mentioned",
        }));

        setProjects(transformed);
        setTotalCount(response.data.total_count);
        const totalPages = Math.ceil(totalCount / itemsPerPage);
        const currentItems = projects;
      }
    } catch (error) {
      console.error("Error calling search API:", error);
    }
  };

  const firstLoad = useRef(true);
  useEffect(() => {
    const fetchFilteredProject = async () => {
      if (!userId) {
        console.warn("No userId found in session storage.");
        setProjects([]);
        return;
      }

      try {
        const formData = new FormData();
        formData.append("user_id", userId);
        if (city) formData.append("city_name", city);
        if (locality) formData.append("address", locality);
        if (minPrice) formData.append("min_price", minPrice);
        if (maxPrice) formData.append("max_price", maxPrice);

        const response = await axios.post(
          `${process.env.REACT_APP_API_URL}/cust_api/my_project_filter`,
          formData
        );

        console.log("Search API Response:", response.data);

        if (response.data.status === 1) {
          const transformed = response.data.data.map((item) => ({
            id: item._id,
            title: item.project_name,
            location: item.address,
            date: item.created_at
              ? new Date(item.created_at).toLocaleDateString("en-GB", {
                day: "2-digit",
                month: "long",
                year: "numeric",
              })
              : "N/A",
            status: "Project Sold Out",
            soldOut: false,
            image: item.cover_image
              || `${process.env.REACT_APP_API_URL}/${item.cover_image}`,
            admin_approval: item.admin_approval,
            bhk_type: item.congfigurations ? `${item.congfigurations} BHK` : "BHK Not Mentioned",
          }));

          setProjects(transformed);
          setTotalCount(response.data.total_count || 0);

        } else {
          setProjects([]);
        }
      } catch (error) {
        console.error("Error fetching filtered properties:", error);
      }
    };

    if (firstLoad.current) {
      firstLoad.current = false;
    } else if (userId) {
      fetchFilteredProject();
    }
  }, [city, locality, minPrice, maxPrice, userId]);


  const totalPages = Math.ceil(totalCount / itemsPerPage);
  const currentItems = projects;

   useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  return (
    <>
      <div className="p-6 max-w-6xl mx-auto">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between">
          <h2 className="text-2xl font-semibold">My Projects</h2>
          <div className="relative md:mt-0">
            <IoIosSearch
              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500"
              onClick={handleSearch}
            />
            <input
              type="text"
              placeholder="Search"
              value={searchKeyword}
              onChange={(e) => setSearchKeyword(e.target.value)}
              className="border rounded-lg px-10 py-2 w-72 outline-none focus:ring-2 focus:ring-purple-400"
            />
          </div>
          <Link to="/add_new_project" className="no-underline">
            <button className="bg-black text-white px-4 py-2 rounded-lg  flex items-center">
              Add New Project{" "}
              <span className="bg-green-500 text-xs text-black px-2 py-0.5 ml-2 rounded-full">
                FREE
              </span>
            </button>
          </Link>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-between mt-6">
          {/* Left Side Fields */}
          <div className="flex gap-4">
            <select
              className="border px-4 py-2 rounded-lg outline-none w-28"
              value={city}
              onChange={(e) => setCity(e.target.value)}
            >
              <option value="">City</option>
              <option value="Nashik">Nashik</option>
              <option value="Mumbai">Mumbai</option>
              <option value="Pune">Pune</option>
              <option value="Delhi">Delhi</option>
              <option value="Bangalore">Bangalore</option>
              <option value="Chennai">Chennai</option>
              <option value="Hyderabad">Hyderabad</option>
              <option value="Kolkata">Kolkata</option>
              <option value="Ahmedabad">Ahmedabad</option>
            </select>
            <input
              type="text"
              placeholder="Enter locality or projects"
              value={locality}
              onChange={(e) => setLocality(e.target.value)}
              className="border px-4 py-2 rounded-lg w-64 outline-none"
            />
          </div>

          {/* Right Side Fields */}
          <div className="flex gap-4">
            <input
              type="number"
              placeholder="₹ Min"
              value={minPrice}
              onChange={(e) => setMinPrice(e.target.value)}
              className="border px-4 py-2 rounded-lg w-28 outline-none"
            />
            <input
              type="number"
              placeholder="₹ Max"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
              className="border px-4 py-2 rounded-lg w-28 outline-none"
            />
          </div>
        </div>

        {/* Property Listings */}
        <div className="mt-6 space-y-4">
          {currentItems.map((project) => (
            <div
              key={project.id}
              className={`bg-white shadow-sm rounded-lg p-4 flex flex-col md:flex-row items-start md:items-center justify-between relative
                  ${project.admin_approval === "Approved"
                  ? "border-2 border-green-500"
                  : project.admin_approval === "Rejected"
                    ? "border-2 border-red-500"
                    : project.admin_approval === "Pending"
                      ? "border-2 border-yellow-500"
                      : "border border-gray-300"
                }`}
            >
              {/* Published Badge (Top Left Corner) */}
              <div
                className={`absolute top-2 left-6 text-xs font-medium px-3 py-1 rounded-md 
                    ${project.admin_approval === "Approved"
                    ? "bg-green-200 text-green-700 border border-green-700"
                    : project.admin_approval === "Rejected"
                      ? "bg-red-200 text-red-700 border border-red-700"
                      : project.admin_approval === "Pending"
                        ? "bg-yellow-200 text-yellow-700 border border-yellow-700"
                        : "bg-gray-300 text-gray-600 border border-gray-600"
                  }`}
              >
                {project.admin_approval === "Approved"
                  ? "Approved"
                  : project.admin_approval === "Rejected"
                    ? "Rejected"
                    : project.admin_approval === "Pending"
                      ? "Pending"
                      : "Not Published"}
              </div>

              {/* Left Section (Image + Badge) */}
              <div className="relative w-40 h-28 mt-3">
                {/* Property Image */}
                <Link to={`/projectdetail/${project.id}`} key={project.id} className="block">
                  <img
                    src={project.image}
                    alt={project.title}
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = "https://via.placeholder.com/150";
                    }}
                    className="w-full h-full object-cover rounded-md"
                  />
                </Link>
              </div>

              {/* Middle Section (Details) */}
              <div className="ml-4 flex-1 mt-3">
                <h3 className="text-lg font-semibold mb-0">{project.title}</h3>
                <p className="text-gray-500 text-sm mb-0">{project.location}</p>
                <p className="text-black font-bold ">{project.bhk_type}</p>
                <p className="text-gray-400 text-sm ">
                  Posted on: {project.date}
                </p>
              </div>

              {/* Right Section (Stats & Actions) */}
              <div className="flex flex-col items-center gap-4 mt-4 md:mt-0">
                {/* Views and Leads - Now stacked */}
                <div className="flex gap-20 mt-3">
                  <div className="text-center">
                    <p className="text-gray-500 text-sm">Views</p>
                    <p className="text-black font-semibold">0</p>
                  </div>
                  <div className="text-center">
                    <p className="text-gray-500 text-sm">Leads</p>
                    <p className="text-black font-semibold">0</p>
                  </div>
                </div>

                {/* Buttons - Now positioned below Views & Leads */}
                <div className="flex gap-4">
                  {/* <button className="border-1 bg-purple-500 text-white px-4 py-1 rounded-lg">
                    Create Offers
                  </button> */}
                  <button
                        className="border-1 border-purple-500 text-purple-500 px-4 py-1 rounded-lg"
                        onClick={(e) => {
                          e.preventDefault();
                          history.push(`/Editproject/${project.id}`);
                        }}
                      >
                        Edit Project
                      </button>
                  <button className="text-red-500 p-2 rounded-lg hover:bg-red-100 transition border-1 border-red-500"
                    onClick={() => handleDeleteClick(project)}>
                    <Trash />
                  </button>
                </div>
              </div>

              {/* Status Badge */}
              {/* <div
                className={`absolute top-2 right-2 px-3 py-2 text-sm rounded-lg cursor-pointer ${project.soldOut
                  ? "bg-gray-300 text-gray-600"
                  : "border border-black"
                  }`}
                onClick={() => handleStatusClick(project)}
              >
                {project.status}
              </div> */}
            </div>
          ))}
        </div>

        {/* Pagination */}
        <div className="flex justify-center items-center space-x-3 mt-6">
          <button
            className={`px-3 py-2 border rounded-full ${currentPage === 1
              ? "text-gray-400 cursor-not-allowed"
              : "hover:bg-gray-100"
              }`}
            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
          >
            &lt;
          </button>

          {[...Array(totalPages)].map((_, index) => (
            <button
              key={index}
              className={`w-10 h-10 flex items-center justify-center rounded-full text-lg font-medium ${currentPage === index + 1
                ? "border-2 border-purple-600 text-purple-600"
                : "text-gray-500 hover:bg-gray-100"
                }`}
              onClick={() => setCurrentPage(index + 1)}
            >
              {index + 1}
            </button>
          ))}

          <button
            className={`px-3 py-2 border rounded-full ${currentPage === totalPages
              ? "text-gray-400 cursor-not-allowed"
              : "hover:bg-gray-100"
              }`}
            onClick={() =>
              setCurrentPage((prev) => Math.min(prev + 1, totalPages))
            }
            disabled={currentPage === totalPages}
          >
            &gt;
          </button>
        </div>
      </div>

      {/* MODAL */}
      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-white rounded-2xl p-6 w-96 text-center shadow-lg relative">
            {/* Close (X) Icon */}
            <button
              className="absolute top-2 right-2 text-black hover:text-black text-2xl"
              onClick={() => setShowModal(false)}
            >
              <IoCloseCircleOutline />
            </button>

            <h2 className="text-2xl font-semibold"> Project Sold Out </h2>
            <p className="text-gray-500 mt-2">
              Are you sure your project is Sold?
            </p>

            <div className="flex justify-center gap-8 mt-4">
              <button
                className="bg-purple-600 text-white px-16 py-2 rounded-md"
                onClick={() => setShowModal(false)}
              >
                Yes
              </button>
              <button
                className="bg-white text-black border-1 border-black px-16 py-2 rounded-md"
                onClick={() => setShowModal(false)}
              >
                No
              </button>
            </div>
          </div>
        </div>
      )}


      {/* Render the modal */}
      <DeleteProject
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onConfirm={() => handleConfirmDelete(selectedProject?.id)}
      />
    </>
  );
};
export default MyProjects;
