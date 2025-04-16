import React, { useState } from "react";
import { IoIosInformationCircle } from "react-icons/io";
import { Plus } from "lucide-react"; // Using Lucide Icons for delete button
import { MdOutlineDriveFolderUpload } from "react-icons/md";
import axios from "axios";
import { Trash } from "@phosphor-icons/react";

const AddNewProject = () => {
  const [buildingType, setBuildingType] = useState("Residential");
  const [propertyType, setPropertyType] = useState("Apartment");

  const steps = [
    "Basic Info",
    "Address",
    "Project Details",
    "Amenities",
    "Photos / Videos",
  ];
  const [activeStep, setActiveStep] = useState(0);

  const nextStep = () =>
    setActiveStep((prev) => Math.min(prev + 1, steps.length - 1));
  const prevStep = () => setActiveStep((prev) => Math.max(prev - 1, 0));

  const buildingTypes = ["Residential", "Commercial"];
  const propertyTypes = [
    "Apartment",
    "Plot",
    "Villa",
    "Builder Floor",
    "Penthouse",
    "Independent House",
  ];

  const [selectedAmenities, setSelectedAmenities] = useState([]);

  const toggleAmenity = (amenity) => {
    setSelectedAmenities((prev) =>
      prev.includes(amenity)
        ? prev.filter((item) => item !== amenity)
        : [...prev, amenity]
    );
  };

  const amenitiesList = [
    "Air Conditioning",
    "Lawn",
    "Refrigerator",
    "Washer",
    "Amenities Name",
    "Dryer",
    "Microwave",
    "Swimming Pool",
    "Gym",
    "Amenities Name",
    "Outdoor Shower",
    "TV Cable",
    "Lawn",
    "Washer",
    "Amenities Name",
  ];

  const [videoURL, setVideoURL] = useState("");
  const [videoSource, setVideoSource] = useState("Youtube Video");

  const [images, setImages] = useState([
    "https://images.pexels.com/photos/53610/large-home-residential-house-architecture-53610.jpeg?auto=compress&cs=tinysrgb&w=600",
    "https://images.pexels.com/photos/53610/large-home-residential-house-architecture-53610.jpeg?auto=compress&cs=tinysrgb&w=600",
    "https://images.pexels.com/photos/53610/large-home-residential-house-architecture-53610.jpeg?auto=compress&cs=tinysrgb&w=600",
    "https://images.pexels.com/photos/53610/large-home-residential-house-architecture-53610.jpeg?auto=compress&cs=tinysrgb&w=600",
  ]);

  const handleDelete = (index) => {
    const updatedImages = images.filter((_, i) => i !== index);
    setImages(updatedImages);
  };

  // step 2
  const [projects, setProjects] = useState([
    {
      price: "2,25,00,000",
      bhk: "2",
      area: "",
      areaIn: "Sq.ft",
      areaType: "Carpet Area",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzeeEyTOTywdDDuqdQRF49FbHOCYCSt7NGEqhS_XcrFTAAHbUxD0rYaPuMPWG2lkfnPSU&usqp=CAU",
    },
    {
      price: "2,25,00,000",
      bhk: "3",
      area: "",
      areaIn: "Sq.ft",
      areaType: "Carpet Area",
      image: null,
    },
    {
      price: "",
      bhk: "1",
      area: "",
      areaIn: "Sq.ft",
      areaType: "Carpet Area",
      image: null,
    },
  ]);

  const handleAdd = () => {
    setProjects([
      ...projects,
      {
        price: "",
        bhk: "1",
        area: "",
        areaIn: "Sq.ft",
        areaType: "Carpet Area",
        image: null,
      },
    ]);
  };

  const handleRemove = (index) => {
    setProjects(projects.filter((_, i) => i !== index));
  };

  return (
    <>
      <div className="min-h-screen bg-white flex flex-col items-center">
        {/* Navbar */}
        <nav className="hidden md:flex w-full bg-gray-200 text-black p-4 justify-center items-center">
          <h1 className="text-xl">Add New Project</h1>
        </nav>

        {/* Stepper Navigation */}
        <div className="flex justify-center space-x-4 p-3 bg-white">
          {steps.map((step, index) => (
            <button
              key={index}
              className={`px-4 py-3 rounded-full text-sm font-medium transition ${activeStep === index
                  ? "bg-gray-200 text-purple-600"
                  : "text-gray-600 "
                }`}
              onClick={() => setActiveStep(index)}
            >
              {index + 1}. {step}
            </button>
          ))}
        </div>

        {/* Form Card */}
        <div className="bg-white  p-6 w-full max-w-full">
          {/* <h2 className="text-lg font-semibold text-gray-900 mb-4">
            {steps[activeStep]}
          </h2> */}

          {/* Render Step Content */}
          {activeStep === 0 && (
            <>
              <div className="max-w-3xl mx-auto  rounded-xl">
                <h2 className="text-xl font-semibold text-gray-800 mb-4">
                  Basic Details
                </h2>

                {/* Property Name */}
                <div className="mb-4">
                  <label className="block text-gray-700 font-medium mb-1">
                    Project Name
                  </label>
                  <input
                    type="text"
                    placeholder="Enter Name"
                    className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-500"
                  />
                </div>

                {/* Featured Checkbox */}
                <div className="flex items-center mb-4">
                  <input type="checkbox" id="featured" className="mr-2 mb-2" />
                  <label
                    htmlFor="featured"
                    className="text-gray-700 flex items-center"
                  >
                    Mark as featured this project{" "}
                    <IoIosInformationCircle className="text-yellow-500 ml-1 cursor-pointer text-lg" />
                  </label>
                </div>

                {/* Building Type */}
                <div className="mb-4">
                  <label className="block text-gray-700 font-medium mb-1">
                    Building Type
                  </label>
                  <div className="flex gap-3">
                    {buildingTypes.map((type) => (
                      <button
                        key={type}
                        className={`px-4 py-2 rounded-full border transition ${buildingType === type
                            ? "bg-purple-100 text-purple-700 border-purple-500"
                            : "border-gray-300 text-gray-600 hover:bg-gray-100"
                          }`}
                        onClick={() => setBuildingType(type)}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Property Type */}
                <div className="mb-4">
                  <label className="block text-gray-700 font-medium mb-1">
                    Project Type
                  </label>
                  <div className="flex flex-wrap gap-1">
                    {propertyTypes.map((type) => (
                      <button
                        key={type}
                        className={`px-4 py-2 rounded-full border transition ${propertyType === type
                            ? "bg-purple-100 text-purple-700 border-purple-500"
                            : "border-gray-300 text-gray-600 hover:bg-gray-100"
                          }`}
                        onClick={() => setPropertyType(type)}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}

          {activeStep === 1 && (
            <>
              <div className="max-w-5xl mx-auto bg-white rounded-xl mb-32">
                <h2 className="text-2xl text-gray-900">Project Address</h2>
                <p className="text-gray-500 mt-1">
                  Place the listing pin on the map
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                  <div className="w-full h-80 rounded-lg overflow-hidden bg-gray-200">
                    <img
                      src="https://via.placeholder.com/400x250"
                      alt="Map"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="col-span-2">
                      <label className="text-gray-700 font-medium">
                        Address
                      </label>
                      <input
                        type="text"
                        placeholder="Enter Address"
                        className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500"
                      />
                    </div>

                    <div>
                      <label className="text-gray-700 font-medium">
                        Country
                      </label>
                      <select className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500">
                        <option>Country</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-gray-700 font-medium">State</label>
                      <select className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500">
                        <option>State</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-gray-700 font-medium">City</label>
                      <select className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500">
                        <option>City</option>
                      </select>
                    </div>

                    {/* Zip Code */}
                    <div>
                      <label className="text-gray-700 font-medium">Zip</label>
                      <input
                        type="text"
                        placeholder="Zip"
                        className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}

          {activeStep === 2 && (
            <>
              <div className="max-w-7xl mx-auto bg-white rounded-xl border p-3 mb-3">
                <div className="mb-6">
                  <h2 className="text-2xl font-semibold text-gray-900">
                    Project Details
                  </h2>
                  <p className="text-gray-500">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit
                  </p>
                </div>

                {projects.map((project, index) => (
                  <div
                    key={index}
                    className="grid grid-cols-6 gap-4 items-start mt-4 p-4  rounded-lg"
                  >
                    {/* Property Price */}
                    <div className="w-full">
                      <label className="block text-sm font-medium text-gray-700 mb-0">
                        Property Price
                      </label>
                      <input
                        type="text"
                        value={`Rs. ${project.price}`}
                        placeholder="Rs."
                        className="border p-2 mt-1 rounded-md w-full text-gray-700"
                        readOnly
                       />
                      <div className="flex items-center p-1 mt-4 space-x-1 bg-pink-100 rounded-lg">
                        <span className="text-purple-500">✨</span>
                        <div>
                          <p className="font-semibold text-gray-800">
                            Rs. 1,40,00,000 - Rs. 2,50,000
                          </p>
                          <p className="text-sm text-gray-600">
                            Suggested price for your area
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* BHK */}
                    <div className="w-full">
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        BHK
                      </label>
                      <select className="border p-2 rounded-md w-full text-gray-700">
                        {[1, 2, 3, 4, 5].map((num) => (
                          <option
                            key={num}
                            value={num}
                            selected={num === Number(project.bhk)}
                          >
                            {num}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Area */}
                    <div className="w-full">
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Area
                      </label>
                      <input
                        type="text"
                        placeholder="Enter Area"
                        className="border p-2 rounded-md w-full text-gray-700"
                      />
                    </div>

                    {/* Area In */}
                    <div className="w-full">
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Area In
                      </label>
                      <select className="border p-2 rounded-md w-full text-gray-700">
                        <option>Sq.ft</option>
                        <option>Sq.m</option>
                        <option>Acre</option>
                      </select>
                    </div>

                    {/* Area Type */}
                    <div className="w-full">
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Area Type
                      </label>
                      <select className="border p-2 rounded-md w-full text-gray-700">
                        <option>Carpet Area</option>
                        <option>Built-up Area</option>
                        <option>Super Built-up Area</option>
                      </select>
                    </div>

                    {/* Image and Delete Button Container */}
                    <div className="flex items-center gap-4">
                      {/* Upload Image */}
                      <div className="relative w-28 h-16">
                        {project.image ? (
                          <div className="relative w-full h-full">
                            <img
                              src={project.image}
                              alt="Property"
                              className="w-20 h-full rounded-md object-cover"
                            />
                            <button
                              className="absolute -top-2 right-4 bg-black text-white rounded-full p-1 w-5 h-5 flex items-center justify-center z-10"
                              onClick={() => {
                                let newProjects = [...projects];
                                newProjects[index].image = null;
                                setProjects(newProjects);
                              }}
                            >
                              <Trash size={12} />
                            </button>
                          </div>
                        ) : (
                          <button className="bg-black text-white py-2 text-sm mt-4 rounded-md w-36 text-nowrap">
                            + Upload Plan Photo
                          </button>
                        )}
                      </div>

                      {/* Delete Button (placed at the end) */}
                      {projects.length > 1 && (
                        <button
                          className="text-red-500 ml-auto mt-4"
                          onClick={() => handleRemove(index)}
                        >
                          <Trash size={20} />
                        </button>
                      )}
                    </div>
                  </div>
                ))}

                {/* Add Button */}
                <div className="mt-4 flex justify-end">
                  <button
                    className="flex items-center gap-2 border px-4 py-2 rounded-lg text-purple-600"
                    onClick={handleAdd}
                  >
                    <Plus size={16} /> Add
                  </button>
                </div>
              </div>

              <div className="max-w-7xl mx-auto bg-white rounded-xl p-3 border mb-3">
                {/* Header Section */}
                <div className="mb-6">
                  <h2 className="text-2xl font-semibold text-gray-900">
                    More Details
                  </h2>
                  <p className="text-gray-500">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit
                  </p>
                </div>

                {/* Form Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {/* Total Project Size / Total Unit */}
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">
                      Total Project Size / Total Unit
                    </label>
                    <input
                      type="text"
                      className="w-full border rounded-md p-3 text-gray-700 focus:ring-2 focus:ring-purple-500 outline-none"
                    />
                  </div>

                  {/* Avg. Project Price */}
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">
                      Avg. Project Price
                    </label>
                    <input
                      type="text"
                      className="w-full border rounded-md p-3 text-gray-700 focus:ring-2 focus:ring-purple-500 outline-none"
                    />
                  </div>

                  {/* Configurations */}
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">
                      Configurations
                    </label>
                    <input
                      type="text"
                      className="w-full border rounded-md p-3 text-gray-700 focus:ring-2 focus:ring-purple-500 outline-none"
                    />
                  </div>

                  {/* Launch Date */}
                  <div className="relative">
                    <label className="block text-gray-700 font-medium mb-2">
                      Launch Date
                    </label>
                    <input
                      type="date"
                      className="w-full border rounded-md p-3 text-gray-700 focus:ring-2 focus:ring-purple-500 outline-none"
                    />
                    <span className="absolute top-11 right-4 text-purple-600">
                      📅
                    </span>
                  </div>

                  {/* Possession Starts */}
                  <div className="relative">
                    <label className="block text-gray-700 font-medium mb-2">
                      Possession Starts
                    </label>
                    <input
                      type="date"
                      className="w-full border rounded-md p-3 text-gray-700 focus:ring-2 focus:ring-purple-500 outline-none"
                    />
                    <span className="absolute top-11 right-4 text-purple-600">
                      📅
                    </span>
                  </div>

                  {/* Construction Status */}
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">
                      Construction Status
                    </label>
                    <input
                      type="text"
                      className="w-full border rounded-md p-3 text-gray-700 focus:ring-2 focus:ring-purple-500 outline-none"
                    />
                  </div>

                  {/* RERA ID */}
                  <div className="col-span-1 md:col-span-2 lg:col-span-3">
                    <label className="block text-gray-700 font-medium mb-2">
                      RERA ID
                    </label>
                    <input
                      type="text"
                      className="w-full border rounded-md p-3 text-gray-700 focus:ring-2 focus:ring-purple-500 outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="max-w-7xl mx-auto bg-white rounded-xl p-3 border mb-3">
                {/* Header Section */}
                <div className="mb-6">
                  <h2 className="text-2xl font-semibold text-gray-900">
                    Floor
                  </h2>
                  <p className="text-gray-500">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit
                  </p>
                </div>

                {/* Form Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {/* Living/Dining */}
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">
                      Living/Dining
                    </label>
                    <input
                      type="text"
                      className="w-full border rounded-md p-3 text-gray-700 focus:ring-2 focus:ring-purple-500 outline-none"
                    />
                  </div>

                  {/* Kitchen / Toilets */}
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">
                      Kitchen / Toilets
                    </label>
                    <input
                      type="text"
                      className="w-full border rounded-md p-3 text-gray-700 focus:ring-2 focus:ring-purple-500 outline-none"
                    />
                  </div>

                  {/* Bedroom */}
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">
                      Bedroom
                    </label>
                    <input
                      type="text"
                      className="w-full border rounded-md p-3 text-gray-700 focus:ring-2 focus:ring-purple-500 outline-none"
                    />
                  </div>

                  {/* Balcony (Spans full width in small screens) */}
                  <div className="col-span-1 md:col-span-2 lg:col-span-3">
                    <label className="block text-gray-700 font-medium mb-2">
                      Balcony
                    </label>
                    <input
                      type="text"
                      className="w-full border rounded-md p-3 text-gray-700 focus:ring-2 focus:ring-purple-500 outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="max-w-7xl mx-auto bg-white rounded-xl p-3 border mb-3">
                {/* Header Section */}
                <div className="mb-6">
                  <h2 className="text-2xl font-semibold text-gray-900">
                    Walls
                  </h2>
                  <p className="text-gray-500">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit
                  </p>
                </div>

                {/* Form Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {/* Living/Dining */}
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">
                      Living/Dining
                    </label>
                    <input
                      type="text"
                      className="w-full border rounded-md p-3 text-gray-700 focus:ring-2 focus:ring-purple-500 outline-none"
                    />
                  </div>

                  {/* Kitchen / Toilets */}
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">
                      Kitchen / Toilets
                    </label>
                    <input
                      type="text"
                      className="w-full border rounded-md p-3 text-gray-700 focus:ring-2 focus:ring-purple-500 outline-none"
                    />
                  </div>

                  {/* Servant Room */}
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">
                      Servant Room
                    </label>
                    <input
                      type="text"
                      className="w-full border rounded-md p-3 text-gray-700 focus:ring-2 focus:ring-purple-500 outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="max-w-7xl mx-auto bg-white rounded-xl p-3 border mb-3">
                {/* Header Section */}
                <div className="mb-6">
                  <h2 className="text-2xl font-semibold text-gray-900">
                    Ceilings
                  </h2>
                  <p className="text-gray-500">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit
                  </p>
                </div>

                {/* Form Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {/* Ceilings */}
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">
                      Ceilings
                    </label>
                    <input
                      type="text"
                      className="w-full border rounded-md p-3 text-gray-700 focus:ring-2 focus:ring-purple-500 outline-none"
                    />
                  </div>

                  {/* Servant Room */}
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">
                      Servant Room
                    </label>
                    <input
                      type="text"
                      className="w-full border rounded-md p-3 text-gray-700 focus:ring-2 focus:ring-purple-500 outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="max-w-7xl mx-auto bg-white rounded-xl p-3 border mb-3">
                {/* Header Section */}
                <div className="mb-6">
                  <h2 className="text-2xl font-semibold text-gray-900">
                    Counters
                  </h2>
                  <p className="text-gray-500">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit
                  </p>
                </div>

                {/* Form Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {/* Ceilings */}
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">
                      Kitchen/Toilets
                    </label>
                    <input
                      type="text"
                      className="w-full border rounded-md p-3 text-gray-700 focus:ring-2 focus:ring-purple-500 outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="max-w-7xl mx-auto bg-white rounded-xl p-3 border mb-3">
                {/* Header Section */}
                <div className="mb-6">
                  <h2 className="text-2xl font-semibold text-gray-900">
                    Fittings/Fixtures
                  </h2>
                  <p className="text-gray-500">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit
                  </p>
                </div>

                {/* Form Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {/* Ceilings */}
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">
                      Kitchen/Toilets
                    </label>
                    <input
                      type="text"
                      className="w-full border rounded-md p-3 text-gray-700 focus:ring-2 focus:ring-purple-500 outline-none"
                    />
                  </div>

                  {/* Servant Room */}
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">
                      Servant Room Toilet
                    </label>
                    <input
                      type="text"
                      className="w-full border rounded-md p-3 text-gray-700 focus:ring-2 focus:ring-purple-500 outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="max-w-7xl mx-auto bg-white rounded-xl p-3 border mb-3">
                {/* Header Section */}
                <div className="mb-6">
                  <h2 className="text-2xl font-semibold text-gray-900">
                    Door and Window
                  </h2>
                  <p className="text-gray-500">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit
                  </p>
                </div>

                {/* Form Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {/* Internal Door */}
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">
                      Internal Door
                    </label>
                    <input
                      type="text"
                      className="w-full border rounded-md p-3 text-gray-700 focus:ring-2 focus:ring-purple-500 outline-none"
                    />
                  </div>

                  {/* SExternal Glazing */}
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">
                      External Glazing
                    </label>
                    <input
                      type="text"
                      className="w-full border rounded-md p-3 text-gray-700 focus:ring-2 focus:ring-purple-500 outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="max-w-7xl mx-auto bg-white rounded-xl p-3 border mb-3">
                {/* Header Section */}
                <div className="mb-6">
                  <h2 className="text-2xl font-semibold text-gray-900">
                    Electrical
                  </h2>
                  <p className="text-gray-500">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit
                  </p>
                </div>

                {/* Form Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {/* Electrical  */}
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">
                      Electrical
                    </label>
                    <input
                      type="text"
                      className="w-full border rounded-md p-3 text-gray-700 focus:ring-2 focus:ring-purple-500 outline-none"
                    />
                  </div>

                  {/* Backup  */}
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">
                      Backup
                    </label>
                    <input
                      type="text"
                      className="w-full border rounded-md p-3 text-gray-700 focus:ring-2 focus:ring-purple-500 outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="max-w-7xl mx-auto bg-white rounded-xl p-3 border mb-3">
                {/* Header Section */}
                <div className="mb-6">
                  <h2 className="text-2xl font-semibold text-gray-900">
                    Security System
                  </h2>
                  <p className="text-gray-500">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit
                  </p>
                </div>

                {/* Form Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {/* Security System  */}
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">
                      Security System
                    </label>
                    <input
                      type="text"
                      className="w-full border rounded-md p-3 text-gray-700 focus:ring-2 focus:ring-purple-500 outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="max-w-7xl mx-auto bg-white rounded-xl p-3 border mb-16">
                {/* Header Section */}
                <div className="mb-6">
                  <h2 className="text-2xl font-semibold text-gray-900">
                    Project Info
                  </h2>
                  <p className="text-gray-500">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit
                  </p>
                </div>

                {/* Form Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
                  {/* About Project  */}
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">
                      About Project
                    </label>
                    <input
                      type="text"
                      className="w-full border rounded-md p-3 text-gray-700 focus:ring-2 focus:ring-purple-500 outline-none"
                    />
                  </div>
                </div>
              </div>
            </>
          )}

          {activeStep === 3 && (
            <>
              <div className="max-w-5xl mx-auto bg-white rounded-xl">
                {/* Title & Subtitle */}
                <div>
                  <h2 className="text-2xl text-gray-900">Amenities</h2>
                  <p className="text-gray-500 mt-1">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit
                  </p>
                </div>

                {/* Amenities List */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                  {amenitiesList.map((amenity, index) => (
                    <label
                      key={index}
                      className="flex items-center space-x-2 cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={selectedAmenities.includes(amenity)}
                        onChange={() => toggleAmenity(amenity)}
                        className="form-checkbox h-5 w-5 text-purple-600 border-gray-300 focus:ring-purple-500"
                      />
                      <span
                        className={`text-gray-700 ${selectedAmenities.includes(amenity)
                            ? "text-purple-600 font-medium"
                            : ""
                          }`}
                      >
                        {amenity}
                      </span>
                    </label>
                  ))}
                </div>
              </div>
            </>
          )}

          {activeStep === 4 && (
            <>
              <div className="max-w-5xl mx-auto p-6">
                {/* Grid Layout */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
                  {/* Upload Property Cover Photo */}
                  <div className="bg-white  rounded-xl p-6 border-1 border-gray-200">
                    <h2 className="text-xl  text-gray-900">
                      Upload property cover photo
                    </h2>
                    <p className="text-gray-500 mt-1">
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit
                    </p>
                    <div className="border-dashed border-2 border-gray-300 rounded-lg p-6 flex flex-col items-center mt-4">
                      <div className="text-gray-400 text-8xl">
                        <MdOutlineDriveFolderUpload />
                      </div>
                      <p className="text-gray-500 mt-2">
                        Drag and Drop Image Or
                      </p>
                      <button className="mt-2 bg-purple-600 text-white px-4 py-2 rounded-md hover:bg-purple-700">
                        + Add Photos
                      </button>
                      <p className="text-xs text-gray-400 mt-2 text-center">
                        Property listing with more than 5 images get 3x more
                        views.
                        <br />
                        Accepted formats: .jpg, .gif, .bmp, .png | Max size:
                        10MB
                      </p>
                    </div>
                  </div>

                  {/* Upload Video Section */}
                  <div className="flex flex-col gap-6 ">
                    {/* Upload Video */}
                    <div className="bg-white rounded-xl p-6 border-1 border-gray-200">

                      <h2 className="text-xl  text-gray-900">Upload Video</h2>
                      <p className="text-gray-500 mt-1">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit
                      </p>
                      <button className="mt-4 bg-purple-600 text-white px-4 py-2 rounded-md hover:bg-purple-700">
                        Upload Video
                      </button>
                    </div>

                    {/* Video Option */}
                    <div className="bg-white  rounded-xl p-6 border-1 border-gray-200">

                      <h2 className="text-xl  text-gray-900">Video Option</h2>
                      <p className="text-gray-500 mt-1">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit
                      </p>
                      <div className="mt-4 flex gap-4">
                        <div className="w-1/2">
                          <label className="block mb-2 text-gray-700">Upload Video</label>
                          <select
                            value={videoSource}
                            onChange={(e) => setVideoSource(e.target.value)}
                            className="border-gray-300 border-1 p-2 rounded-md w-full focus:ring-purple-500 focus:border-purple-500"
                          >
                            <option>Youtube Video</option>
                            <option>Vimeo</option>
                            <option>Other</option>
                          </select>
                        </div>

                        <div className="w-1/2">
                          <label className="block mb-2 text-gray-700">Enter Video URL</label>
                          <input
                            type="text"
                            // placeholder="Enter Video URL"
                            value={videoURL}
                            onChange={(e) => setVideoURL(e.target.value)}
                            className="border-gray-300 border-1 p-2 rounded-md w-full focus:ring-purple-500 focus:border-purple-500"
                          />
                        </div>
                      </div>

                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Upload Property Cover Photo */}
                  <div className="bg-white  rounded-xl p-6 border-1 border-gray-200">
                    {/* Header */}
                    <h2 className="text-xl  text-gray-900">
                      Upload photos of your property
                    </h2>
                    <p className="text-gray-500 mt-1">
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit
                    </p>

                    {/* Drag & Drop Area */}
                    <div className="border-dashed border-2 border-gray-300 rounded-lg p-8 flex flex-col items-center mt-4">
                      <div className="text-gray-400 text-8xl">
                        <MdOutlineDriveFolderUpload />
                      </div>
                      <p className="text-gray-700 mt-2">
                        Drag and Drop Image Or
                      </p>
                      <button className="mt-3 bg-purple-600 text-white px-4 py-2 rounded-md hover:bg-purple-700">
                        + Add Photos
                      </button>
                      <p className="text-xs text-gray-400 mt-2 text-center">
                        Property listing with more than 5 images gets 3x more
                        views.
                        <br />
                        Accepted formats: .jpg, .gif, .bmp, .png | Max size:
                        10MB
                      </p>
                    </div>

                    {/* Uploaded Images Grid */}
                    <div className="grid grid-cols-4 gap-3 mt-6">
                      {images.map((image, index) => (
                        <div key={index} className="relative ">
                          <img
                            src={image}
                            alt="Uploaded Property"
                            className="w-full h-24 object-cover rounded-lg"
                          />
                          <button
                            onClick={() => handleDelete(index)}
                            className="absolute top-1 right-1 bg-black bg-opacity-50 p-1 rounded-md "
                          >
                            <Trash className="text-white w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Upload Video Section */}
                  <div className="flex flex-col gap-6 ">
                    <div className="bg-white rounded-xl p-6 border-1 border-gray-200">
                      {/* Heading */}
                      <h2 className="text-xl font-semibold text-gray-900">
                        Virtual Tour
                      </h2>
                      <p className="text-gray-500 mt-1">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit
                      </p>

                      {/* Label */}
                      <label className="block text-gray-700 font-medium mt-4">
                        Virtual Tour
                      </label>

                      {/* Input Field */}
                      <input
                        type="text"
                        placeholder="Enter virtual tour link..."
                        className="mt-2 w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}

          {/* Navigation Buttons - Fixed at Bottom */}
          <div className="fixed bottom-0 left-0 right-0 bg-white p-4 shadow-md flex justify-between mx-32">
            {activeStep > 0 && (
              <button
                onClick={prevStep}
                className="bg-gray-300 text-gray-700 px-5 py-2 rounded-lg hover:bg-gray-400"
              >
                Back
              </button>
            )}
            {activeStep < steps.length - 1 ? (
              <button
                onClick={nextStep}
                className="bg-purple-600 text-white px-5 py-2 rounded-lg hover:bg-purple-700"
              >
                Continue
              </button>
            ) : (
              <button className="bg-purple-600 text-white px-5 py-2 rounded-lg hover:bg-purple-700">
                Submit
              </button>
            )}
          </div>
        </div>
      </div>
    </>
  );
};
export default AddNewProject;
