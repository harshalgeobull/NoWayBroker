import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { IoCloseCircleOutline } from "react-icons/io5";
import { IoArrowBackCircleOutline } from "react-icons/io5";
import { IoIosSearch } from "react-icons/io";
import axios from "axios";
import { Trash } from "lucide-react";
import { Toast } from "bootstrap";
import { toast } from "react-toastify";
import { useHistory } from 'react-router-dom'

const Offer = () => {
  const [projects, setProjects] = useState([])
  const [offerProjects, setOfferProjects] = useState([])
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [showNextModal, setShowNextModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const [totalCount, setTotalCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const userId = sessionStorage.getItem("accessToken");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedProperties, setSelectedProperties] = useState([]);
  const [selectedProperty, setSelectedProperty] = useState(null);
  const history = useHistory();

  // For Edit a Offer -
  const [offerName, setOfferName] = useState("");
  const [offerTime, setOfferTime] = useState("");
  const [offerDescription, setOfferDescription] = useState("");
  const [offerPhoto, setOfferPhoto] = useState(null);

  // For cretae a new Offer - 
  const [createOfferName, setCreateOfferName] = useState("");
  const [createOfferTime, setCreateOfferTime] = useState("");
  const [createOfferDescription, setCreateOfferDescription] = useState("");
  const [createOfferPhoto, setCreateOfferPhoto] = useState(null);
  const [offerPhotoPreview, setOfferPhotoPreview] = useState(null);

  const totalPages = Math.ceil(totalCount / itemsPerPage);

  const [showOfferCountModal, setShowOfferCountModal] = useState(false);
  const [offerCount, setOfferCount] = useState(0);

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
          setOfferCount(countData.offer_count || 0);
        }
      } catch (error) {
        console.error("Error checking post limits:", error);
      }
    };

    if (userId) {
      checkPostLimits();
    }
  }, [userId]);


  const fetchProjects = async () => {
    try {
      const formData2 = new FormData();
      formData2.append("user_id", userId);

      const response = await axios.post(
        `${process.env.REACT_APP_API_URL}/cust_api/get_property_list`,
        formData2
      );

      if (response.data?.data) {
        setProjects(response.data.data);
      }
    } catch (error) {
      console.error("Failed to fetch properties:", error);
    }
  };


  const fetchOffers = async () => {
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("user_id", userId);
      formData.append("page", currentPage);
      formData.append("page_size", itemsPerPage);


      const response = await axios.post(
        `${process.env.REACT_APP_API_URL}/cust_api/get_offer`,
        formData
      );

      if (response.data && response.data.data) {
        setOfferProjects(response.data.data);
        setTotalCount(response.data.total_count || 0);
      } else {
        setOfferProjects([]);
        setTotalCount(0);
      }
    } catch (error) {
      console.error("Failed to fetch offers:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (userId) {
      fetchOffers();
    }
  }, [userId, currentPage]);

  const toggleSelect = (propertyId) => {
    if (selectedProperties.includes(propertyId)) {
      setSelectedProperties([]);
      setSelectedProperty({});
    } else {
      const selected = filteredProjects.find((p) => p._id === propertyId);
      setSelectedProperties([propertyId]);
      setSelectedProperty(selected);
    }
  };

  const filteredProjects = (projects || []).filter((project) => {
    if (!project || typeof project !== "object") return false;

    const search = String(searchTerm).toLowerCase().trim();
    const title = String(project.property_name).toLowerCase().trim();
    const location = String(project.address).toLowerCase().trim();

    return title.includes(search) || location.includes(search);
  });

  const filteredProjectsOffer = (offerProjects || []).filter((OfferProject) => {
    if (!OfferProject || typeof OfferProject !== "object") return false;

    const search = String(searchTerm).toLowerCase().trim();
    const title = String(OfferProject.property_nama).toLowerCase().trim();
    const location = String(OfferProject.address).toLowerCase().trim();

    return title.includes(search) || location.includes(search);
  });


  const handlePropertyClick = (project) => {
    setSelectedProperty(project);
    setOfferName(project.offer_name || "");
    setOfferTime(project.offer_time || "");
    setOfferDescription(project.offer_description || "");
    setOfferPhoto(null);
    setShowEditModal(true);
  };


  const handleOfferSubmit = async () => {
    if (!userId) {
      Toast.error("You must be logged in to create an offer.");
      return;
    }

    if (!offerName || !offerTime || !offerDescription || !offerPhoto || !selectedProperty?._id) {
      toast.error("Please fill all fields and upload an image.");
      return;
    }

    const formData3 = new FormData();
    formData3.append("user_id", selectedProperty.user_id);
    formData3.append("offer_auto_id", selectedProperty._id);
    formData3.append("offer_name", offerName);
    formData3.append("offer_time", offerTime);
    formData3.append("offer_description", offerDescription);
    formData3.append("offer_img", offerPhoto);

    try {
      const res = await fetch(`${process.env.REACT_APP_API_URL}/cust_api/update_offer`, {
        method: "POST",
        body: formData3,
      });

      const data = await res.json();
      if (res.ok) {
        toast.success("Offer Edite successfully!");
        fetchOffers();
        // Reset state or close modals
        setShowNextModal(false);
        setSelectedProperties([]);
        setSelectedProperty({});
        setOfferName("");
        setOfferTime("");
        setOfferDescription("");
        setOfferPhoto("");
        setTotalCount(res.data.total_count || 0);
      } else {
        setTotalCount(0);
        toast.error(data?.message || "Something went wrong");
      }
    } catch (error) {
      console.error("Error submitting offer:", error);
    }
  };

  useEffect(() => {
    if (showEditModal && selectedProperty) {
      setOfferName(selectedProperty.offer_name);
      setOfferTime(selectedProperty.offer_time);
      setOfferDescription(selectedProperty.offer_description);
      setOfferPhoto(null);
    }
  }, [showEditModal, selectedProperty]);

  const handleAddOffer = async () => {

    if (!userId) {
      toast.error("You must be logged in to create an offer.");
      return;
    }

    if (!createOfferName || !createOfferTime || !createOfferDescription || !createOfferPhoto || !selectedProperty?._id) {
      toast.error("Please fill all fields and upload an image.");
      return;
    }

    const formData4 = new FormData();
    formData4.append("user_id", selectedProperty.user_id);
    formData4.append("property_id", selectedProperty._id);
    formData4.append("offer_name", createOfferName);
    formData4.append("offer_time", createOfferTime);
    formData4.append("offer_description", createOfferDescription);
    formData4.append("offer_img", createOfferPhoto);



    const res = await fetch(`${process.env.REACT_APP_API_URL}/cust_api/add_offer`, {
      method: "POST",
      body: formData4,
    });

    const data = await res.json();
    if (res.ok && data.status === 1) {
      toast.success("Offer created successfully!");
      // Reset state or close modals
      setShowNextModal(false);
      fetchOffers();
      setSelectedProperties([]);
      setSelectedProperty({});
      setCreateOfferName("");
      setCreateOfferTime("");
      setCreateOfferDescription("");
      setCreateOfferPhoto(null);

    } else {
      setTotalCount(0);
      toast.error(data?.message || "Something went wrong");
    }
  };

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  useEffect(() => {
    if (showModal) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [showModal]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);


  return (
    <>
      <div className="p-6 max-w-6xl mx-auto">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <h2 className="text-2xl font-semibold">My Offers</h2>

          {/* Search Box in the middle */}
          <div className="relative">
            <IoIosSearch
              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500"
            />
            <input
              type="text"
              placeholder="Search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="border rounded-lg px-10 py-2 w-72 outline-none focus:ring-2 focus:ring-purple-400"
            />
          </div>

          <button
            className="bg-purple-500 text-white px-4 py-2 rounded-lg flex items-center"
            onClick={() => {
              if (offerCount <= 0) {
                setShowOfferCountModal(true);
              } else {
                setShowModal(true)
                fetchProjects();
              }
            }
            }
          >
            Create New Offer
          </button>
        </div>

        {/* Property Listings */}
        <div className="mt-6 space-y-4">
          {filteredProjectsOffer.map((OfferProject) => (
            <div
              key={OfferProject._id}
              className={`bg-white shadow-sm rounded-lg p-4 flex flex-col md:flex-row items-start md:items-center justify-between relative 
                  ${OfferProject.status === "Approved"
                  ? "border-1 border-green-500"
                  : OfferProject.status === "Rejected"
                    ? "border-1 border-red-500"
                    : OfferProject.status === "Pending"
                      ? "border-1 border-yellow-500"
                      : ""
                }`}
            >
              {/* Published Badge (Top Left Corner) */}
              <div
                className={`absolute top-2 left-6 text-xs font-medium px-3 py-1 rounded-md ${OfferProject.status === "Approved"
                  ? "bg-green-200 text-green-700"
                  : OfferProject.status === "Rejected"
                    ? "bg-red-200 text-red-700"
                    : "bg-yellow-200 text-yellow-700"
                  }`}
              >
                {OfferProject.status}

              </ div>

              {/* Left Section (Image + Badge) */}
              <div className="relative w-40 h-28 mt-3">
                {/* Property Image */}
                <Link
                  to={{
                    pathname: `/propertydetails/${OfferProject.property_id}`,
                  }}
                  state={{ propertyId: OfferProject.property_id }}
                >
                  <img
                    src={
                      OfferProject.property_data?.cover_image
                        ? `${process.env.REACT_APP_API_URL}${OfferProject.property_data?.cover_image}`
                        : "/default-image.jpg"
                    }
                    alt={OfferProject.property_data?.property_name || "Property Image"}
                    className="w-full h-full object-cover rounded-md"
                  />
                </Link>
              </div>

              {/* Middle Section (Details) */}
              <div className="ml-4 flex-1 mt-3">
                <h3 className="text-lg font-semibold mb-0">{OfferProject.property_data?.property_name}</h3>
                <p className="text-gray-500 text-sm mb-0">{OfferProject.property_data?.address}</p>
                <p className="text-black font-bold ">{OfferProject.property_data?.bhk_type}</p>
                <p className="text-gray-400 text-sm ">
                  Posted on: {new Date(OfferProject.created_at).toLocaleDateString('en-GB', {
                    day: '2-digit',
                    month: 'short',
                    year: 'numeric',
                  })}
                </p>
              </div>

              {/* Right Section (Stats & Actions) */}
              <div className="flex flex-col items-center gap-4 mt-4 md:mt-0">
                {/* Views and Leads - Now stacked */}
                <div className="flex gap-20 mt-3">
                  <div className="text-center">
                    <p className="text-gray-500 text-sm">Views</p>
                    <p className="text-black font-semibold">{OfferProject.property_data?.views || 0}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-gray-500 text-sm">Leads</p>
                    <p className="text-black font-semibold">{OfferProject.property_data?.leads || 0}</p>
                  </div>
                </div>

                {/* Buttons - Now positioned below Views & Leads */}
                <div className="flex gap-4">
                  <button
                    onClick={() => handlePropertyClick(OfferProject)}
                    className="border-1 border-purple-500 text-purple-500 px-4 py-1 rounded-lg"
                  >
                    Edit Offer
                  </button>

                  {OfferProject.status === "Approved" ? (
                    <button
                      className="border bg-white text-red-500 px-4 py-1 rounded-lg border-red-500"
                    >
                      Stop
                    </button>
                  ) : OfferProject.status === "Rejected" ? (
                    <button
                      className="border bg-white text-black px-4 py-1 rounded-lg border-black border-1"
                    >
                      View Reason
                    </button>
                  ) : null}
                </div>
              </div>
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

      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-gray-100 rounded-lg w-full max-w-md md:max-w-3xl relative">
            {/* Header */}
            <div className="bg-white p-4 flex justify-center items-center border-b">
              <h2 className="text-xl font-semibold">Select Property</h2>
              <button
                className="absolute top-2 right-2 text-black hover:text-black text-2xl"
                onClick={() => setShowModal(false)}
              >
                <IoCloseCircleOutline />
              </button>
            </div>

            {/* Search Box */}
            <div className="px-4 pt-4">
              <div className="relative w-full">
                <IoIosSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" />
                <input
                  type="text"
                  placeholder="Search properties..."
                  className="border rounded-lg px-10 py-2 w-full outline-none focus:ring-2 focus:ring-purple-400"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>

            {/* Property List */}
            <div className="max-h-80 overflow-y-auto px-4 pt-4">
              {filteredProjects.map((project) => (
                <div
                  key={project._id}
                  className="flex items-center gap-4 bg-white rounded-xl p-2 mb-3 shadow-sm hover:shadow-md transition"
                >
                  <input
                    type="checkbox"
                    checked={selectedProperties.includes(project._id)}
                    onChange={() => toggleSelect(project._id)}
                    className="h-5 w-5 accent-purple-600"
                  />

                  {/* Image */}
                  <div className="relative w-24 h-24">
                    <img
                      src={project.cover_image}
                      alt="Cover Image"
                      className="w-full h-full rounded-lg object-cover"
                    />
                    <span
                      className={`absolute top-1 left-1 text-xs px-2 rounded-md ${project.property_category_type === "Buy"
                        ? "bg-purple-600 text-white"
                        : project.property_category_type === "Rent"
                          ? "bg-green-600 text-white"
                          : "bg-gray-400 text-white"
                        }`}
                    >
                      {project.property_category_type === "Buy"
                        ? "FOR SALE"
                        : project.property_category_type === "Rent"
                          ? "FOR RENT"
                          : "UNKNOWN"}
                    </span>
                  </div>

                  {/* Info */}
                  <div className="flex-1">
                    <h3 className="text-lg font-medium">{project.property_name}</h3>
                    <p className="text-gray-500 text-sm">{project.address}</p>
                    {project.property_category_type === "Rent" ? (
                      <p className="text-black font-bold mt-1">
                        ₹ {project.rent}
                        {project.rent_duration && project.rent_duration !== "N/A"
                          ? ` / ${project.rent_duration}`
                          : ""}
                      </p>
                    ) : (
                      project.property_price &&
                      project.property_price !== "N/A" && (
                        <p className="text-black font-bold mt-1">₹ {project.property_price}</p>
                      )
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Footer */}
            <div className="bg-white flex justify-between items-center p-4 border-t">
              <p className="text-gray-700">
                {selectedProperties.length} Property Selected
              </p>
              <button
                className="bg-purple-600 text-white px-6 py-2 rounded-lg font-semibold disabled:opacity-50"
                disabled={selectedProperties.length === 0}
                onClick={() => {
                  setShowModal(false);
                  setShowNextModal(true);
                }}
              >
                Next
              </button>
            </div>
          </div>
        </div>
      )}


      {/* Offer Edite Modal */}
      {showEditModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-gray-100 rounded-lg w-full max-w-md md:max-w-3xl relative max-h-[90vh] overflow-y-auto">
            <div className="bg-white p-4 flex justify-center items-center border-b">
              <h2 className="text-xl font-semibold">Edit A Offer</h2>
              <button
                className="absolute top-2 right-2 text-black hover:text-black text-2xl"
                onClick={() => {
                  fetchOffers();
                  setShowEditModal(false);
                }}
              >
                <IoCloseCircleOutline />
              </button>
            </div>

            {/* Property Card */}
            <div className="flex items-center bg-white p-3 rounded-lg">
              <div className="relative w-24 h-24">
                <img
                  src={
                    selectedProperty.property_data?.cover_image
                      ? `${process.env.REACT_APP_API_URL}${selectedProperty.property_data?.cover_image}`
                      : "/default-image.jpg"
                  }
                  alt="Property Image"
                  className="w-full h-full rounded-lg object-cover"
                />
                <span
                  className={`absolute top-1 left-1 text-xs px-2 rounded-md ${selectedProperty.property_data?.property_category_type === "Buy"
                    ? "bg-purple-600 text-white"
                    : selectedProperty.property_data?.property_category_type === "Rent"
                      ? "bg-green-600 text-white"
                      : "bg-gray-400 text-white"
                    }`}
                >
                  {selectedProperty.property_data?.property_category_type === "Buy"
                    ? "FOR SALE"
                    : selectedProperty.property_data?.property_category_type === "Rent"
                      ? "FOR RENT"
                      : "UNKNOWN"}
                </span>
              </div>
              <div className="ml-3">
                <p className="font-semibold">{selectedProperty.property_data?.property_name}</p>
                <p className="text-gray-500 text-sm">
                  {selectedProperty.property_data?.address}
                </p>
                {selectedProperty.property_data?.property_category_type === "Rent" ? (
                  <p className="text-black font-bold mt-1">
                    ₹ {selectedProperty.property_data?.rent}
                    {selectedProperty.property_data?.rent_duration && selectedProperty.property_data?.rent_duration !== "N/A"
                      ? ` / ${selectedProperty.property_data?.rent_duration}`
                      : ""}
                  </p>
                ) : (
                  selectedProperty.property_data?.property_price &&
                  selectedProperty.property_data?.property_price !== "N/A" && (
                    <p className="text-black font-bold mt-1">₹ {selectedProperty.property_data?.property_price}</p>
                  )
                )}
              </div>
            </div>

            {/* Modal Body with Two Columns */}
            <div className="flex flex-col md:flex-row p-4 gap-6 bg-white">
              {/* Left Section - Upload Images */}
              <div className="md:w-1/2 flex flex-col items-center justify-center bg-gray-100 p-2 border-dashed border-2 border-gray-300 rounded-xl">
                <div className="p-6 text-center w-full">
                  <p className="text-gray-500 mb-2">Upload Images</p>
                  <button
                    type="button"
                    className="bg-purple-500 text-white px-4 py-2 rounded-lg text-sm"
                    onClick={() => document.getElementById("offer_img").click()}
                  >
                    + Add Photos
                  </button>
                  {/* Hidden file input */}
                  <input
                    id="offer_img"
                    type="file"
                    accept="image/*"
                    style={{ display: "none" }}
                    onChange={(e) => setOfferPhoto(e.target.files[0])}
                  />
                </div>
              </div>

              {/* Right Section - Form Fields */}
              <div className="md:w-1/2">
                <input
                  type="text"
                  placeholder="Offer Name"
                  value={offerName}
                  onChange={(e) => setOfferName(e.target.value)}
                  className="w-full border rounded-lg p-2 mb-3"
                />
                <input
                  type="text"
                  placeholder="Offer Time"
                  value={offerTime}
                  onChange={(e) => setOfferTime(e.target.value)}
                  className="w-full border rounded-lg p-2 mb-3"
                />
                <textarea
                  placeholder="Offer Description"
                  value={offerDescription}
                  onChange={(e) => setOfferDescription(e.target.value)}
                  className="w-full border rounded-lg p-2 mb-3"
                />
              </div>
            </div>

            {/* Footer */}
            <div className="bg-white flex justify-between items-center p-4 border-t">
              <p className="text-gray-500 text-sm">
                {/* {selectedProperties.length} Property{selectedProperties.length !== 1 && "ies"} */}
              </p>
              <button
                className="bg-purple-500 text-white px-4 py-2 rounded-lg"
                onClick={() => {
                  handleOfferSubmit();
                  setShowEditModal(false);
                  fetchOffers();
                }}
              >
                Edit Offer
              </button>
            </div>
          </div>
        </div>
      )}


      {/* Next Modal */}
      {showNextModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-gray-100 rounded-lg w-full max-w-md md:max-w-3xl relative max-h-[90vh] overflow-y-auto">
            <div className="bg-white p-4 flex justify-center items-center border-b">
              <button
                className="absolute top-2 left-2 text-black hover:text-black text-2xl"
                onClick={() => {
                  setShowNextModal(false);
                  setShowModal(true);
                }}
              >
                <IoArrowBackCircleOutline />
              </button>
              <h2 className="text-xl font-semibold">Create A Offer</h2>
              <button
                className="absolute top-2 right-2 text-black hover:text-black text-2xl"
                onClick={() => {
                  fetchOffers();
                  setShowNextModal(false)
                }}
              >
                <IoCloseCircleOutline />
              </button>
            </div>

            {/* Property Card */}
            <div className="flex items-center bg-white p-3 rounded-lg">
              {/* Image */}
              <div className="relative w-24 h-24">
                <img
                  src={selectedProperty.cover_image}
                  alt="Property Image"
                  className="w-full h-full rounded-lg object-cover"
                />
                <span
                  className={`absolute top-1 left-1 text-xs px-2 rounded-md ${selectedProperty.property_category_type === "Buy"
                    ? "bg-purple-600 text-white"
                    : selectedProperty.property_category_type === "Rent"
                      ? "bg-green-600 text-white"
                      : "bg-gray-400 text-white"
                    }`}
                >
                  {selectedProperty.property_category_type === "Buy"
                    ? "FOR SALE"
                    : selectedProperty.property_category_type === "Rent"
                      ? "FOR RENT"
                      : "UNKNOWN"}
                </span>
              </div>
              <div className="ml-3">
                <p className="font-semibold">{selectedProperty.property_name}</p>
                <p className="text-gray-500 text-sm">
                  {selectedProperty.address}
                </p>
                {selectedProperty.property_category_type === "Rent" ? (
                  <p className="text-black font-bold mt-1">
                    ₹ {selectedProperty.rent}
                    {selectedProperty.rent_duration && selectedProperty.rent_duration !== "N/A"
                      ? ` / ${selectedProperty.rent_duration}`
                      : ""}
                  </p>
                ) : (
                  selectedProperty.property_price &&
                  selectedProperty.property_price !== "N/A" && (
                    <p className="text-black font-bold mt-1">₹ {selectedProperty.property_price}</p>
                  )
                )}
              </div>
            </div>

            {/* Modal Body with Two Columns */}
            <div className="flex flex-col md:flex-row p-4 gap-6 bg-white">
              {/* Left Section - Upload Images */}
              <div className="md:w-1/2 flex flex-col items-center justify-center bg-gray-100 p-2 border-dashed border-2 border-gray-300 rounded-xl">
                <div className="p-6 text-center w-full">
                  <p className="text-gray-500 mb-2">Upload Images</p>
                  <button
                    type="button"
                    className="bg-purple-500 text-white px-4 py-2 rounded-lg text-sm"
                    onClick={() => document.getElementById("offer_img").click()}
                  >
                    + Add Photos
                  </button>
                  {/* Hidden file input */}
                  <input
                    id="offer_img"
                    type="file"
                    accept="image/*"
                    style={{ display: "none" }}
                    onChange={(e) => setCreateOfferPhoto(e.target.files[0])}
                  />
                </div>
              </div>

              {/* Right Section - Form Fields */}
              <div className="md:w-1/2">
                <input
                  type="text"
                  placeholder="Offer Name"
                  value={createOfferName}
                  onChange={(e) => setCreateOfferName(e.target.value)}
                  className="w-full border rounded-lg p-2 mb-3"
                />
                <input
                  type="text"
                  placeholder="Offer Time"
                  value={createOfferTime}
                  onChange={(e) => setCreateOfferTime(e.target.value)}
                  className="w-full border rounded-lg p-2 mb-3"
                />
                <textarea
                  placeholder="Offer Description"
                  value={createOfferDescription}
                  onChange={(e) => setCreateOfferDescription(e.target.value)}
                  className="w-full border rounded-lg p-2 mb-3"
                />
              </div>
            </div>

            {/* Footer */}
            <div className="bg-white flex justify-between items-center p-4 border-t">
              <p className="text-gray-500 text-sm">
                {selectedProperties.length} Property{selectedProperties.length !== 1 && "ies"}
              </p>
              <button
                className="bg-purple-500 text-white px-4 py-2 rounded-lg"
                onClick={() => {
                  handleAddOffer();
                  fetchOffers();
                  setShowNextModal(false)
                }}
              >
                Create Offer
              </button>
            </div>
          </div>
        </div>
      )}

      {showOfferCountModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
          <div className="bg-white p-6 rounded-xl shadow-2xl w-full max-w-md">
            <h2 className="text-xl font-semibold mb-4 text-red-600">
              Offer Posting Limit Reached
            </h2>
            <p className="mb-6 text-gray-700">
              You have reached your maximum limit for posting offers. Please purchase a plan to continue creating new offers.
            </p>
            {/* Align buttons side by side on the right */}
            <div className="flex justify-between items-center px-1">
              <button
                className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-green-700"
                onClick={() => {
                  setShowModal(false); // FIXED
                  history.push({
                    pathname: "/dashboard",
                    state: { page: "mySubscriptions" },
                  });
                }}
              >
                Purchase Plan
              </button>
              <button
                className="bg-gray-300 text-black px-4 py-2 rounded hover:bg-gray-400"
                onClick={() => {
                  setShowModal(false); // FIXED
                  history.push("/");
                }}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
export default Offer;