import React, { useState, useEffect, useRef } from "react";
import { IoIosInformationCircle } from "react-icons/io";
import { Plus } from "lucide-react"; // Using Lucide Icons for delete button
import { MdOutlineDriveFolderUpload } from "react-icons/md";
import axios from "axios";
import { Trash } from "@phosphor-icons/react";
import { useHistory } from 'react-router-dom';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { GoogleMap, LoadScript, Marker, Autocomplete } from "@react-google-maps/api";



const AddNewProject = () => {
  // Define state for the form fields
  const [projectName, setProjectName] = useState('');
  const [isFeatured, setIsFeatured] = useState(false);
  const userId = sessionStorage.getItem("accessToken")
  const user_type = sessionStorage.getItem("user_type")
  const [buildingType, setBuildingType] = useState('');
  const [propertyType, setPropertyType] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [country, setCountry] = useState('');
  const [zipCode, setZipCode] = useState('');
  const [latitude, setLatitude] = useState('');
  const [longitude, setLongitude] = useState('');
  const autoCompleteRef = useRef(null);
  const GOOGLE_MAPS_API_KEY = "AIzaSyCY4i1-nQFNVTSYetMw7aofzBRwGvCH_Ms";
  const [totalProjectSize, setTotalProjectSize] = useState('');
  const [averagePrice, setAveragePrice] = useState('');
  const [configurations, setConfigurations] = useState('');
  const [launchDate, setLaunchDate] = useState('');
  const [possessionStart, setPossessionStart] = useState('');
  const [constructionStatus, setConstructionStatus] = useState('');
  const [reraId, setReraId] = useState('');
  const [floorLivingDining, setFloorLivingDining] = useState('');
  const [floorKitchenToilet, setFloorKitchenToilet] = useState('');
  const [floorBedroom, setFloorBedroom] = useState('');
  const [floorBalcony, setFloorBalcony] = useState('');
  const [wallsLivingDining, setWallsLivingDining] = useState('');
  const [wallServantRoom, setWallCeilingsServantRoom] = useState('');
  const [wallsKitchenToilet, setWallsKitchenToilet] = useState('');
  const [wallsServantRoom, setWallsServantRoom] = useState('');
  const [ceiling, setCeiling] = useState('');
  const [ceilingsServantRoom, setCeilingsServantRoom] = useState('');
  const [countersKitchenToilet, setCountersKitchenToilet] = useState('');
  const [fittingsKitchenToilet, setFittingsKitchenToilet] = useState('');
  const [fittingsServantRoomToilet, setFittingsServantRoomToilet] = useState('');
  const [internalDoor, setInternalDoor] = useState('');
  const [externalGlazing, setExternalGlazing] = useState('');
  const [electrical, setElectrical] = useState('');
  const [backup, setBackup] = useState('');
  const [securitySystem, setSecuritySystem] = useState('');
  const [description, setDescription] = useState('');
  const [amenities, setAmenities] = useState('');
  const [coverImage, setCoverImage] = useState('');
  const [videoUrl, setVideoUrl] = useState('');
  const [video, setVideo] = useState(null);
  const videoInputRef = useRef(null);
  const [videoSource, setVideoSource] = useState("Youtube Video");
  const [videoURL, setVideoURL] = useState("");
  const [virtualTourLink, setVirtualTourLink] = useState("");
  const history = useHistory();
  const [mapCenter, setMapCenter] = useState({ lat: 18.5204, lng: 73.8567 });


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

  const [formData, setFormData] = useState({
    step1: {},
    step2: {},
    step3: {},
    step4: {},
    // Add based on how many steps you have
  });

  const handleNext = () => {
    // Example: Saving currentStepData into corresponding step
    const updatedData = { ...formData };
    updatedData[`step${activeStep + 1}`] = currentStepData;
    setFormData(updatedData);

    // Move to next step
    nextStep();
  };


  const [currentStepData, setCurrentStepData] = useState({});

  const handleDelete = (index) => {
    const updatedImages = images.filter((_, i) => i !== index);
    setImages(updatedImages);
  };


  const imageInputRef = useRef(null);

  const [images, setImages] = useState([]);

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    const maxSize = 10 * 1024 * 1024; // 10MB

    const validFiles = [];
    let oversizeFound = false;

    files.forEach((file) => {
      if (file.size <= maxSize) {
        validFiles.push(URL.createObjectURL(file));
      } else {
        oversizeFound = true;
      }
    });

    if (oversizeFound) {
      toast.error("One or more images are larger than 10MB. Please upload smaller files.");
    }

    if (validFiles.length) {
      setImages((prev) => [...prev, ...validFiles]);
    }
  };

  const imageInputRef2 = useRef(null);

  const handleImageUpload2 = (e) => {
    const files = Array.from(e.target.files);
    const maxSize = 10 * 1024 * 1024; // 10MB
    const maxImages = 5;

    let oversizeFound = false;
    let newImages = [];

    for (let file of files) {
      if (file.size > maxSize) {
        oversizeFound = true;
      } else {
        newImages.push(URL.createObjectURL(file));
      }
    }

    if (oversizeFound) {
      toast.error("One or more images are larger than 10MB. Please upload smaller files.");
    }

    if (images.length + newImages.length > maxImages) {
      toast.error("You can only upload a maximum of 5 images.");
      return;
    }

    setImages((prev) => [...prev, ...newImages]);
  };

  const handleVideoUpload = (e) => {
    const file = e.target.files[0];
    const maxSize = 10 * 1024 * 1024; // 10MB

    if (file.size > maxSize) {
      toast.error("Video file is larger than 10MB. Please upload a smaller file.");
      return;
    }

    if (video) {
      toast.error("You can only upload one video.");
      return;
    }

    setVideo(URL.createObjectURL(file));
  };

  const handleVideoDelete = () => {
    setVideo(null);
  };

  const handlePlanImageUpload = (e, index) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 10 * 1024 * 1024) {
        toast.error("Image size should be under 10MB");
        return;
      }
      const updatedProjects = [...projects];
      updatedProjects[index].image = file;
      setProjects(updatedProjects);
    }
  };


  // step 2
  const [projects, setProjects] = useState([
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
    setProjects([...projects, {
      price: "",
      bhk: "1",
      area: "",
      areaIn: "Sq.ft",
      areaType: "Carpet Area",
      image: null,
    }]);
  };



  const handleRemove = (index) => {
    setProjects(projects.filter((_, i) => i !== index));
  };

  const handleSubmit = async () => {

    if (!userId) {
      toast.error("You must be logged in to submit a project.");
      return;
    }

    const formData = new FormData();

    // Collect project data
    const projectData = {
      user_id: userId,
      user_type: user_type,
      project_name: projectName,
      mark_as_featured: isFeatured ? "Yes" : "No",
      building_type: buildingType,
      project_type: propertyType,
      address: address,
      city_name: city,
      state: state,
      country: country,
      zip_code: zipCode,
      latitude: latitude,
      longitude: longitude,
      total_project_size: totalProjectSize,
      average_project_price: averagePrice,
      congfigurations: configurations,
      launch_date: launchDate,
      possession_start: possessionStart,
      construction_status: constructionStatus,
      rera_id: reraId,
      floor_living_dining: floorLivingDining,
      floor_kitchen_toilet: floorKitchenToilet,
      floor_bedroom: floorBedroom,
      floor_balcony: floorBalcony,
      walls_living_dining: wallsLivingDining,
      walls_kitchen_toilet: wallsKitchenToilet,
      walls_servant_room: wallsServantRoom,
      ceiling: ceiling,
      ceilings_servant_room: ceilingsServantRoom,
      counters_kitchen_toilet: countersKitchenToilet,
      fittings_fixtures_kitchen_toilet: fittingsKitchenToilet,
      fittings_fixtures_servant_room_toilet: fittingsServantRoomToilet,
      door_window_internal_door: internalDoor,
      door_window_external_glazing: externalGlazing,
      electrical: electrical,
      backup: backup,
      security_system: securitySystem,
      project_description: description,
      amenities: selectedAmenities,
      cover_image: coverImage,
      property_video: videoUrl,
      video_url: videoUrl,
      video_url_type: "YouTube",
    };


    Object.entries(projectData).forEach(([key, value]) => {
      formData.append(key, value);
    });

    // Append unit details
    projects.forEach((unit, index) => {
      formData.append(`unit_price_${index}`, unit.price);
      formData.append(`unit_bhk_${index}`, unit.bhk);
      formData.append(`unit_area_${index}`, unit.area);
      formData.append(`unit_area_in_${index}`, unit.areaIn);
      formData.append(`unit_area_type_${index}`, unit.areaType);

      if (unit.image) {
        formData.append(`unit_image_${index}`, unit.image);
      }
    });

    // Append project images
    images.forEach((img, idx) => {
      if (img.file) {
        formData.append(`project_image_${idx}`, img.file);
      }
    });

    // Append user ID if available
    if (userId) {
      formData.append("user_id", userId);
    }

    try {
      const res = await fetch(`${process.env.REACT_APP_API_URL}/cust_api/post_project`, {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      toast.success("Project Added Successful...")
      history.push("/add_new_project");
      console.log("Success:", data);
    } catch (err) {
      console.error("Error:", err);
      toast.error("Error:", err)
    }
  };

  const handlePlaceChanged = () => {
    const place = autoCompleteRef.current.getPlace();
    if (!place.geometry) return;

    const lat = place.geometry.location.lat();
    const lng = place.geometry.location.lng();
    setMapCenter({ lat, lng });
    setLatitude(lat);  // Save latitude
    setLongitude(lng); // Save longitude

    setAddress(place.formatted_address || "");

    const addressComponents = place.address_components;
    for (let comp of addressComponents) {
      const types = comp.types;
      if (types.includes("country")) setCountry(comp.long_name);
      if (types.includes("administrative_area_level_1")) setState(comp.long_name);
      if (types.includes("locality")) setCity(comp.long_name);
      if (types.includes("postal_code")) setZipCode(comp.long_name);
    }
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
                    value={projectName}
                    onChange={(e) => setProjectName(e.target.value)}
                    className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-500"
                  />
                </div>

                {/* Featured Checkbox */}
                <div className="flex items-center mb-4">
                  <input
                    type="checkbox"
                    id="featured"
                    className="mr-2 mb-2"
                    checked={isFeatured}
                    onChange={(e) => setIsFeatured(e.target.checked)}
                  />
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
                    <LoadScript googleMapsApiKey={GOOGLE_MAPS_API_KEY} libraries={["places"]}>
                      <GoogleMap
                        mapContainerStyle={{ width: "100%", height: "100%" }}
                        center={mapCenter}
                        zoom={14}
                      >
                        <Marker position={mapCenter} />
                      </GoogleMap>
                    </LoadScript>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="col-span-2">
                      <label className="text-gray-700 font-medium">
                        Address
                      </label>
                      <LoadScript googleMapsApiKey={GOOGLE_MAPS_API_KEY} libraries={["places"]}>
                        <Autocomplete
                          onLoad={(ac) => (autoCompleteRef.current = ac)}
                          onPlaceChanged={handlePlaceChanged}
                        >
                          <input
                            type="text"
                            placeholder="Enter Address"
                            value={address}
                            onChange={(e) => setAddress(e.target.value)}
                            className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500"
                          />
                        </Autocomplete>
                      </LoadScript>
                    </div>

                    <div>
                      <label className="text-gray-700 font-medium">
                        Country
                      </label>
                      <select
                        value={country}
                        onChange={(e) => setCountry(e.target.value)}
                        className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500">
                        <option value="">Select Country</option>
                        <option value="India">India</option>
                        <option value="USA">USA</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-gray-700 font-medium">State</label>
                      <select
                        value={state}
                        onChange={(e) => setState(e.target.value)}
                        className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500">
                        <option value="">Select State</option>
                        <option value="Andhra Pradesh">Andhra Pradesh</option>
                        <option value="Arunachal Pradesh">Arunachal Pradesh</option>
                        <option value="Assam">Assam</option>
                        <option value="Bihar">Bihar</option>
                        <option value="Chhattisgarh">Chhattisgarh</option>
                        <option value="Goa">Goa</option>
                        <option value="Gujarat">Gujarat</option>
                        <option value="Haryana">Haryana</option>
                        <option value="Himachal Pradesh">Himachal Pradesh</option>
                        <option value="Jharkhand">Jharkhand</option>
                        <option value="Karnataka">Karnataka</option>
                        <option value="Kerala">Kerala</option>
                        <option value="Madhya Pradesh">Madhya Pradesh</option>
                        <option value="Maharashtra">Maharashtra</option>
                        <option value="Manipur">Manipur</option>
                        <option value="Meghalaya">Meghalaya</option>
                        <option value="Mizoram">Mizoram</option>
                        <option value="Nagaland">Nagaland</option>
                        <option value="Odisha">Odisha</option>
                        <option value="Punjab">Punjab</option>
                        <option value="Rajasthan">Rajasthan</option>
                        <option value="Sikkim">Sikkim</option>
                        <option value="Tamil Nadu">Tamil Nadu</option>
                        <option value="Telangana">Telangana</option>
                        <option value="Tripura">Tripura</option>
                        <option value="Uttar Pradesh">Uttar Pradesh</option>
                        <option value="Uttarakhand">Uttarakhand</option>
                        <option value="West Bengal">West Bengal</option>
                        <option value="Delhi">Delhi</option>
                        <option value="Jammu and Kashmir">Jammu and Kashmir</option>
                        <option value="Ladakh">Ladakh</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-gray-700 font-medium">City</label>
                      <select
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500">
                        <option value="">Select City</option>
                        <option value="Nashik">Nashik</option>
                        <option value="Pune">Pune</option>
                        <option value="Mumbai">Mumbai</option>
                        <option value="Chennai">Chennai</option>
                        <option value="Bangalore">Bangalore</option>
                      </select>
                    </div>

                    {/* Zip Code */}
                    <div>
                      <label className="text-gray-700 font-medium">Zip</label>
                      <input
                        type="text"
                        placeholder="Zip"
                        value={zipCode}
                        onChange={(e) => setZipCode(e.target.value)}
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
                        value={project.price}
                        onChange={(e) => {
                          const updatedProjects = [...projects];
                          updatedProjects[index].price = e.target.value;
                          setProjects(updatedProjects);
                        }}
                        placeholder="Rs."
                        className="border p-2 mt-1 rounded-md w-full text-gray-700"
                      />
                      <div className="flex items-center p-1 mt-4 space-x-1 bg-pink-100 rounded-lg">
                        <span className="text-purple-500">✨</span>
                        <div>
                          <p className="font-semibold text-gray-800">
                            {project.price}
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
                      <select
                        value={project.bhk}
                        onChange={(e) => {
                          const updatedProjects = [...projects];
                          updatedProjects[index].bhk = e.target.value;
                          setProjects(updatedProjects);
                        }}
                        className="border p-2 rounded-md w-full text-gray-700">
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
                        value={project.area}
                        onChange={(e) => {
                          const updatedProjects = [...projects];
                          updatedProjects[index].area = e.target.value;
                          setProjects(updatedProjects);
                        }}
                        className="border p-2 rounded-md w-full text-gray-700"
                      />
                    </div>

                    {/* Area In */}
                    <div className="w-full">
                      <label
                        value={project.areaIn}
                        onChange={(e) => {
                          const updatedProjects = [...projects];
                          updatedProjects[index].areaIn = e.target.value;
                          setProjects(updatedProjects);
                        }} className="block text-sm font-medium text-gray-700 mb-1">
                        Area In
                      </label>
                      <select className="border p-2 rounded-md w-full text-gray-700">
                        <option value="Sq.ft">Sq.ft</option>
                        <option value="Sq.m">Sq.m</option>
                        <option value="Acre">Acre</option>
                      </select>
                    </div>

                    {/* Area Type */}
                    <div className="w-full">
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Area Type
                      </label>
                      <select
                        value={project.areaType}
                        onChange={(e) => {
                          const updatedProjects = [...projects];
                          updatedProjects[index].areaType = e.target.value;
                          setProjects(updatedProjects);
                        }}
                        className="border p-2 rounded-md w-full text-gray-700">
                        <option value="Carpet Area">Carpet Area</option>
                        <option value="Built-up Area">Built-up Area</option>
                        <option value="Super Built-up Area">Super Built-up Area</option>
                      </select>
                    </div>

                    {/* Image and Delete Button Container */}
                    <div className="flex items-center gap-4">
                      {/* Upload Image */}
                      <div className="relative w-28 h-16">
                        {project.image ? (
                          <div className="relative w-full h-full">
                            <img
                              src={
                                typeof project.image === "string"
                                  ? project.image
                                  : URL.createObjectURL(project.image)
                              }
                              alt="Property"
                              className="w-20 h-full rounded-md object-cover"
                            />
                            <button
                              className="absolute -top-2 right-4 bg-black text-white rounded-full p-1 w-5 h-5 flex items-center justify-center z-10"
                              onClick={() => {
                                const updatedProjects = [...projects];
                                updatedProjects[index].image = null;
                                setProjects(updatedProjects);
                              }}
                            >
                              <Trash size={12} />
                            </button>
                          </div>
                        ) : (
                          <>
                            <button
                              className="bg-black text-white py-2 text-sm mt-4 rounded-md w-36 text-nowrap"
                              onClick={() => document.getElementById(`fileInput-${index}`).click()}
                            >
                              + Upload Plan Photo
                            </button>
                            <input
                              id={`fileInput-${index}`}
                              type="file"
                              accept="image/*"
                              onChange={(e) => handlePlanImageUpload(e, index)}
                              className="hidden"
                            />
                          </>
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
                      value={totalProjectSize}
                      onChange={(e) => setTotalProjectSize(e.target.value)}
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
                      value={averagePrice}
                      onChange={(e) => setAveragePrice(e.target.value)}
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
                      value={configurations}
                      onChange={(e) => setConfigurations(e.target.value)}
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
                      value={launchDate}
                      onChange={(e) => setLaunchDate(e.target.value)}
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
                      value={possessionStart}
                      onChange={(e) => setPossessionStart(e.target.value)}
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
                      value={constructionStatus}
                      onChange={(e) => setConstructionStatus(e.target.value)}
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
                      value={reraId}
                      onChange={(e) => setReraId(e.target.value)}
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
                      value={floorLivingDining}
                      onChange={(e) => setFloorLivingDining(e.target.value)}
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
                      value={floorKitchenToilet}
                      onChange={(e) => setFloorKitchenToilet(e.target.value)}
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
                      value={floorBedroom}
                      onChange={(e) => setFloorBedroom(e.target.value)}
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
                      value={floorBalcony}
                      onChange={(e) => setFloorBalcony(e.target.value)}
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
                      value={wallsLivingDining}
                      onChange={(e) => setWallsLivingDining(e.target.value)}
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
                      value={wallsKitchenToilet}
                      onChange={(e) => setWallsKitchenToilet(e.target.value)}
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
                      value={wallServantRoom}
                      onChange={(e) => setWallCeilingsServantRoom(e.target.value)}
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
                      value={ceiling}
                      onChange={(e) => setCeiling(e.target.value)}
                      className="w-full border rounded-md p-3 text-gray-700 focus:ring-2 focus:ring-purple-500 outline-none"
                    />
                  </div>

                  {/* Servant Room */}ceiling
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">
                      Servant Room
                    </label>
                    <input
                      type="text"
                      value={ceilingsServantRoom}
                      onChange={(e) => setCeilingsServantRoom(e.target.value)}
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
                      value={countersKitchenToilet}
                      onChange={(e) => setCountersKitchenToilet(e.target.value)}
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
                      value={fittingsKitchenToilet}
                      onChange={(e) => setFittingsKitchenToilet(e.target.value)}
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
                      value={fittingsServantRoomToilet}
                      onChange={(e) => setFittingsServantRoomToilet(e.target.value)}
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
                      value={internalDoor}
                      onChange={(e) => setInternalDoor(e.target.value)}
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
                      value={externalGlazing}
                      onChange={(e) => setExternalGlazing(e.target.value)}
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
                      value={electrical}
                      onChange={(e) => setElectrical(e.target.value)}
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
                      value={backup}
                      onChange={(e) => setBackup(e.target.value)}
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
                      value={securitySystem}
                      onChange={(e) => setSecuritySystem(e.target.value)}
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
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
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
                      <button
                        onClick={() => imageInputRef.current.click()}
                        className="mt-2 bg-purple-600 text-white px-4 py-2 rounded-md hover:bg-purple-700"
                      >
                        + Add Photos
                      </button>
                      <p className="text-xs text-gray-400 mt-2 text-center">
                        Property listing with more than 5 images get 3x more
                        views.
                        <br />
                        Accepted formats: .jpg, .gif, .bmp, .png | Max size:
                        10MB
                      </p>
                      <input
                        type="file"
                        accept="image/*"
                        multiple
                        ref={imageInputRef}
                        onChange={handleImageUpload}
                        className="hidden"
                      />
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
                      {video ? (
                        <div className="relative">
                          <video
                            controls
                            src={video}
                            className="w-full h-72 object-cover rounded-lg"
                          />
                          <button
                            onClick={handleVideoDelete}
                            className="mt-4 bg-purple-600 text-white px-4 py-2 rounded-md hover:bg-purple-700"
                          >
                            <Trash className="text-white w-4 h-4" />
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => videoInputRef.current.click()}
                          className="mt-4 bg-purple-600 text-white px-4 py-2 rounded-md hover:bg-purple-700"
                        >
                          Upload Video
                        </button>
                      )}

                      <input
                        ref={videoInputRef}
                        type="file"
                        accept="video/*"
                        onChange={handleVideoUpload}
                        className="hidden"
                      />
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
                      <button
                        onClick={() => imageInputRef2.current.click()}
                        className="mt-3 bg-purple-600 text-white px-4 py-2 rounded-md hover:bg-purple-700"
                      >
                        + Add Photos
                      </button>
                      <input
                        type="file"
                        accept="image/*"
                        multiple
                        ref={imageInputRef2}
                        onChange={handleImageUpload2}
                        className="hidden"
                      />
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
                        value={virtualTourLink}
                        onChange={(e) => setVirtualTourLink(e.target.value)}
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
                type="button"
                onClick={handleNext}
                className="bg-purple-600 text-white px-5 py-2 rounded-lg hover:bg-purple-700"
              >
                Continue
              </button>
            ) : (
              <button
                type="submit"
                onClick={handleSubmit}
                className="bg-purple-600 text-white px-5 py-2 rounded-lg hover:bg-purple-700">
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
