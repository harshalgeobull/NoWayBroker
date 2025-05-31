import React, { useState, useEffect, useRef } from "react";
import { IoIosInformationCircle } from "react-icons/io";
import { Plus } from "lucide-react"; // Using Lucide Icons for delete button
import { MdOutlineDriveFolderUpload } from "react-icons/md";
import axios from "axios";
import { Trash } from "@phosphor-icons/react";
import { FaFilePdf } from "react-icons/fa";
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
  const user_name = sessionStorage.getItem("user_name");
  const Mobile_Number = sessionStorage.getItem("Mobile_Number");
  const user_email = sessionStorage.getItem("user_email");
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
  const [coverImage, setCoverImage] = useState('');
  const [videoUrl, setVideoUrl] = useState('');
  const [video, setVideo] = useState(null);
  const [videoFile, setVideoFile] = useState(null);
  const videoInputRef = useRef(null);
  const [videoSource, setVideoSource] = useState("");
  const [videoURL, setVideoURL] = useState("");
  const [virtualTourLink, setVirtualTourLink] = useState("");
  const history = useHistory();
  const [mapCenter, setMapCenter] = useState({ lat: 18.5204, lng: 73.8567 });
  const [amenitiesList, setAmenitiesList] = useState([]);
  const calendarRef = useRef(null);
  const possessionStartRef = useRef(null);
  const [showUpcomingProjectCount, setShowUpcomingProjectCount] = useState(false);
  const [showFeaturePopup, setShowFeaturePopup] = useState(false);
  const [isCountLoaded, setIsCountLoaded] = useState(false);
  const [upcomingProjectCount, setUpcomingProjectCount] = useState(0);
  const [featureCount, setFeatureCount] = useState(0);

  const [brochureDoc, setBrochureDoc] = useState(null);
  const brochureInputRef = useRef(null);

  const handleBrochureUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const fileSizeMB = file.size / (1024 * 1024);
    if (fileSizeMB > 50) {
      alert("File size exceeds 50MB limit");
      return;
    }

    setBrochureDoc(file);
  };

  const handleBrochureDelete = () => {
    setBrochureDoc(null);
  };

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
        const upcomingCount = countData.upcoming_project_count || 0;
        const featureCount = countData.feature_count || 0;

        setUpcomingProjectCount(upcomingCount);
        setFeatureCount(featureCount);

        // Check conditions *after* setting count
        if (upcomingCount <= 0) {
          setShowUpcomingProjectCount(true);
        } else {
          setShowUpcomingProjectCount(false);
        }
      }

      setIsCountLoaded(true);
    } catch (error) {
      console.error("Error checking post limits:", error);
      setIsCountLoaded(true); // prevent infinite loading state
    }
  };

  useEffect(() => {
    if (userId) {
      checkPostLimits();
    }
  }, [userId]);


  const handlePossessionStartChange = (e) => {
    setPossessionStart(e.target.value);
  };

  const openPossessionStartCalendar = () => {
    if (possessionStartRef.current) {
      possessionStartRef.current.showPicker();
    }
  };

  const handleDateChange = (e) => {
    setLaunchDate(e.target.value);
  };

  const openCalendar = () => {
    if (calendarRef.current) {
      calendarRef.current.showPicker();
    }
  };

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
    console.log("Clicked Amenity:", amenity);
    setSelectedAmenities((prev) =>
      prev.includes(amenity)
        ? prev.filter((item) => item !== amenity)
        : [...prev, amenity]
    );
  };


  useEffect(() => {
    const fetchAmenities = async () => {
      try {
        const response = await axios.post(
          `${process.env.REACT_APP_API_URL}/cust_api/get_amenities`
        );
        if (response.data.status === 1) {
          setAmenitiesList(response.data.data);
        } else {
          console.error("Failed to fetch amenities");
        }
      } catch (error) {
        console.error("Error fetching amenities:", error);
      }
    };

    fetchAmenities();
  }, []);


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

  const [fileData, setFileData] = useState([]);

  const handleDelete = (index) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
    setFileData((prev) => prev.filter((_, i) => i !== index));
  };



  const imageInputRef = useRef(null);

  const [images, setImages] = useState([]);

  const imageInputRef2 = useRef(null);

  const handleImageUpload2 = (e) => {
    const files = Array.from(e.target.files);
    const maxSize = 10 * 1024 * 1024; // 10MB
    const maxImages = 5;

    let oversizeFound = false;
    let oversizedFiles = [];
    let newImages = [];
    let newFiles = []; // <-- for original file objects

    for (let file of files) {
      if (file.size > maxSize) {
        oversizeFound = true;
        oversizedFiles.push(file.name);
      } else {
        newImages.push(URL.createObjectURL(file));  // for preview
        newFiles.push(file);                        // for backend upload
      }
    }

    if (oversizeFound) {
      toast.error(`The following images are larger than 10MB: ${oversizedFiles.join(', ')}`);
    }

    if (images.length + newImages.length > maxImages) {
      toast.error("You can only upload a maximum of 5 images.");
      return;
    }

    setImages((prev) => [...prev, ...newImages]);
    setFileData((prev) => [...prev, ...newFiles]);

    e.target.value = '';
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
    setVideoFile(file);
  };

  const handleVideoDelete = () => {
    setVideo(null);
  };

  const handelCoverImageDelete = () => {
    setCoverImage(null);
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


  const handleProjectChange = (index, key, value) => {
    const updatedProjects = [...projects];
    updatedProjects[index][key] = value;
    setProjects(updatedProjects);
  };


  const [projects, setProjects] = useState([
    {
      price: "",
      bhk: "",
      area: "",
      areaIn: "",
      areaType: "",
      image: "",
    },
  ]);

  // 2. Handle Add New Empty Property  
  const handleAdd = () => {
    console.log("Projects:", projects);

    // Check if all fields are filled for each project
    const isValid = projects.every(project =>
      project.price &&
      project.bhk &&
      project.area &&
      project.areaIn &&
      project.areaType &&
      project.image
    );

    if (!isValid) {
      toast.error("Please fill all fields before adding a new unit!");
      return;
    }

    // If all projects are valid, add a new empty project
    setProjects((prev) => [
      ...prev,
      {
        price: "",
        bhk: "",
        area: "",
        areaIn: "",
        areaType: "",
        image: "",
      },
    ]);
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

    // 1. Collect basic project data
    const projectData = {
      user_id: userId,
      user_type: user_type,
      connect_to_name: user_name,
      connect_to_no: Mobile_Number,
      connect_to_email: user_email,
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
      virtual_tour_availability: virtualTourLink ? "Yes" : "No",
      project_description: description,
      amenities: selectedAmenities,
      video_url: videoUrl,
      video_url_type: videoSource,
    };

    Object.entries(projectData).forEach(([key, value]) => {
      if (value) {
        formData.append(key, value);
      }
    });


    // 3. Append cover image
    if (coverImage instanceof File) {
      formData.append("cover_image", coverImage);
    }

    // 4. Append video file (if available)
    if (videoFile) {
      formData.append("property_video", videoFile);
    }

    // 5. Append virtual tour link (if available)
    if (virtualTourLink) {
      console.log("Appending virtual tour link:", virtualTourLink);
      formData.append("virtual_tour_availability", virtualTourLink);
    }

    // 6. Append brochure document if available
    if (brochureDoc instanceof File) {
      formData.append("brochure_doc", brochureDoc);
    }

    try {
      // 6. Submit main project
      const res = await fetch(`${process.env.REACT_APP_API_URL}/cust_api/post_project`, {
        method: "POST",
        body: formData,
      });

      const projectData = await res.json();
      const project_id = projectData?.data?._id;

      // 7. Submit project units
      const filledProjects = projects.filter(
        (p) => p.price && p.bhk && p.area && p.areaIn && p.areaType && p.image
      );

      let unitsSuccess = 0;
      let unitsFailure = 0;

      if (filledProjects.length > 0) {
        for (let idx = 0; idx < filledProjects.length; idx++) {
          const unit = filledProjects[idx];
          const unitsFormData = new FormData();

          unitsFormData.append("project_id", project_id);
          unitsFormData.append("price", unit.price);
          unitsFormData.append("bhk", unit.bhk);
          unitsFormData.append("area", unit.area);
          unitsFormData.append("area_in", unit.areaIn);
          unitsFormData.append("area_type", unit.areaType);

          if (unit.image instanceof File) {
            unitsFormData.append("image", unit.image);
          }

          try {
            const unitsRes = await fetch(`${process.env.REACT_APP_API_URL}/cust_api/add_project_property`, {
              method: "POST",
              body: unitsFormData,
            });

            const unitsData = await unitsRes.json();

            if (unitsRes.ok) {
              unitsSuccess++;
            } else {
              unitsFailure++;
              console.error(`Units upload error for unit ${idx + 1}:`, unitsData);
            }
          } catch (error) {
            unitsFailure++;
            console.error(`Error uploading unit ${idx + 1}:`, error);
          }
        }

        // After all units are processed
        if (unitsSuccess > 0) {
          toast.success(`${unitsSuccess} unit(s) added successfully.`);
        }
        if (unitsFailure > 0) {
          toast.error(`${unitsFailure} unit(s) failed to add.`);
        }
      } else {
        toast.error("No valid projects found to submit.");
      }

      // 8. Submit project property images
      let imagesSuccess = 0;
      let imagesFailure = 0;

      for (let i = 0; i < fileData.length; i++) {
        const propertyImagesFormData = new FormData();
        propertyImagesFormData.append("project_id", project_id);
        propertyImagesFormData.append("project_image", fileData[i]);

        try {
          const propertyImagesRes = await fetch(`${process.env.REACT_APP_API_URL}/cust_api/add_project_images`, {
            method: "POST",
            body: propertyImagesFormData,
          });

          const propertyImagesData = await propertyImagesRes.json();

          if (propertyImagesRes.ok) {
            imagesSuccess++;
          } else {
            imagesFailure++;
            console.error(`Failed to upload image ${i + 1}:`, propertyImagesData);
          }
        } catch (error) {
          imagesFailure++;
          console.error(`Error uploading image ${i + 1}:`, error);
        }
      }

      // After all images are processed
      if (imagesSuccess > 0) {
        toast.success(`${imagesSuccess} image(s) uploaded successfully.`);
      }
      if (imagesFailure > 0) {
        toast.error(`${imagesFailure} image(s) failed to upload.`);
      }



      // 9. Redirect to dashboard
      toast.success("Project Data Uploaded successfully.")
      history.push({
        pathname: "/dashboard",
        state: { page: "myProjects" },
      });
    } catch (error) {
      console.error("Error submitting project:", error);
      toast.error("An unexpected error occurred. Please try again.");
    }
  };


  const handlePlaceChanged = () => {
    const place = autoCompleteRef.current.getPlace();
    if (!place.geometry) return;

    const lat = place.geometry.location.lat();
    const lng = place.geometry.location.lng();
    setMapCenter({ lat, lng });
    setLatitude(lat); // Save latitude
    setLongitude(lng); // Save longitude

    setAddress(place.formatted_address || "");

    const addressComponents = place.address_components;
    for (let comp of addressComponents) {
      const types = comp.types;
      if (types.includes("country")) setCountry(comp.long_name);
      if (types.includes("administrative_area_level_1"))
        setState(comp.long_name);
      if (types.includes("locality")) setCity(comp.long_name);
      if (types.includes("postal_code")) setZipCode(comp.long_name);
    }
  };

  useEffect(() => {
    if (showUpcomingProjectCount) {
      document.body.classList.add("overflow-hidden");
    } else {
      document.body.classList.remove("overflow-hidden");
    }

    return () => {
      document.body.classList.remove("overflow-hidden");
    };
  }, [showUpcomingProjectCount]);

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
                    className="w-full border rounded-md p-3 text-gray-700 focus:ring-2 focus:ring-purple-500 outline-none"
                  />
                </div>

                {/* Featured Checkbox */}
                <div className="flex items-center mb-4">
                  <input
                    type="checkbox"
                    id="featured"
                    className="mr-2 mb-2"
                    checked={isFeatured}
                    onChange={(e) => {
                      if (e.target.checked && featureCount === 0) {
                        setShowFeaturePopup(true);
                      } else {
                        setIsFeatured(e.target.checked);
                      }
                    }}
                  />
                  <label
                    htmlFor="featured"
                    className="text-gray-700 flex items-center"
                  >
                    Showcase Your Project in the Top Projects{" "}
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
                            className="w-full border rounded-md p-3 text-gray-700 focus:ring-2 focus:ring-purple-500 outline-none"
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
                        className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none">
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
                        className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none">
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
                      <input
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="Enter City"
                        className="w-full border rounded-md p-3 text-gray-700 focus:ring-2 focus:ring-purple-500 outline-none"
                      />
                    </div>

                    {/* Zip Code */}
                    <div>
                      <label className="text-gray-700 font-medium">Zip</label>
                      <input
                        type="text"
                        placeholder="Zip Code"
                        value={zipCode}
                        onChange={(e) => setZipCode(e.target.value)}
                        className="w-full border rounded-md p-3 text-gray-700 focus:ring-2 focus:ring-purple-500 outline-none"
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
                    Enter and manage essential information related to your property project.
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
                        value={projects[index].price}
                        onChange={(e) => handleProjectChange(index, "price", e.target.value)}
                        placeholder="Rs."
                        className="border p-2 mt-1 rounded-md w-full text-gray-700 focus:ring-2 focus:ring-purple-500 outline-none"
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
                        className="border p-2 mt-1 rounded-md w-full text-gray-700 focus:ring-2 focus:ring-purple-500 outline-none">
                        <option value="">Select BHK Type</option>
                        {[1, 1.5, 2, 2.5, 3, 3.5, 4, 5, 6].map((num) => (
                          <option
                            key={num}
                            value={num}
                            selected={num === Number(project.bhk)}
                          >
                            {num}
                          </option>
                        ))}
                        <option value="6+" selected={project.bhk === "6+"}>
                          6+
                        </option>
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
                        className="border p-2 mt-1 rounded-md w-full text-gray-700 focus:ring-2 focus:ring-purple-500 outline-none"
                      />
                    </div>

                    {/* Area In */}
                    <div className="w-full">
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Area In
                      </label>
                      <select
                        value={project.areaIn}
                        onChange={(e) => {
                          const updatedProjects = [...projects];
                          if (updatedProjects[index]) {
                            updatedProjects[index].areaIn = e.target.value;
                            console.log("Updated project at index:", updatedProjects[index]);
                          } else {
                            console.error("Index out of bounds:", index);
                          }
                          setProjects(updatedProjects);
                        }}
                        className="border p-2 mt-1 rounded-md w-full text-gray-700 focus:ring-2 focus:ring-purple-500 outline-none"
                      >
                        <option value="">Select Area In</option>
                        <option value="Sq Ft">Sq.Ft</option>
                        <option value="Sq Yd">Sq Yd</option>
                        <option value="Acre">Acre</option>
                        <option value="Sq M">Sq M</option>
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
                        className="border p-2 mt-1 rounded-md w-full text-gray-700 focus:ring-2 focus:ring-purple-500 outline-none">
                        <option value="">Select Area Type</option>
                        <option value="Carpet Area">Carpet Area</option>
                        <option value="Built-up Area">Built-up Area</option>
                        <option value="Saleable Area">Saleable Area</option>
                        <option value="Plot Area">Plot Area</option>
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
                    Comprehensive overview covering scale, financials, features, timeline, and compliance of the project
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
                    <label className="block text-gray-700 font-medium mb-2">Launch Date</label>
                    <input
                      ref={calendarRef}
                      type="date"
                      value={launchDate}
                      onChange={handleDateChange}
                      className="w-full border rounded-md p-3 text-gray-700 focus:ring-2 focus:ring-purple-500 outline-none"
                    />
                    <span
                      className="absolute top-11 right-4 text-purple-600 cursor-pointer"
                      onClick={openCalendar}
                    >
                      📅
                    </span>
                  </div>

                  {/* Possession Starts */}
                  <div className="relative">
                    <label className="block text-gray-700 font-medium mb-2">
                      Possession Starts
                    </label>
                    <input
                      ref={possessionStartRef}
                      type="date"
                      value={possessionStart}
                      onChange={handlePossessionStartChange}
                      className="w-full border rounded-md p-3 text-gray-700 focus:ring-2 focus:ring-purple-500 outline-none"
                    />
                    <span
                      className="absolute top-11 right-4 text-purple-600 cursor-pointer"
                      onClick={openPossessionStartCalendar}
                    >
                      📅
                    </span>
                  </div>

                  {/* Construction Status */}
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">
                      Construction Status
                    </label>
                    <select
                      value={constructionStatus}
                      onChange={(e) => setConstructionStatus(e.target.value)}
                      className="w-full border rounded-md p-3 text-gray-700 focus:ring-2 focus:ring-purple-500 outline-none"
                    >
                      <option value="">Select Status</option>
                      <option value="Completed">Completed</option>
                      <option value="Ongoing">Ongoing</option>
                    </select>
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
                    Detailed layout insights focusing on spatial arrangement and interior specifications.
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
                    Overview of surface finishes and treatments enhancing the interior aesthetics.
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
                    Details of overhead finishes contributing to overall interior ambiance.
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

                  {/* Servant Room */}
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
                    Details on materials and finishes for kitchen and toilet countertops.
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
                    Details of kitchen, toilet, and servant room fittings and fixtures.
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
                    Door and Window:
                    Details of internal doors and external glazing used in the property, enhancing aesthetic appeal and functionality.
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
                    Details on electrical installations, including power systems and backup solutions ensuring reliability and efficiency.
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
                    Details regarding the security infrastructure, including surveillance systems, alarms, and other safety measures for enhanced protection.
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
                    Details about the project, including an overview and description that provides insight into the project's purpose, goals, and unique aspects.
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
                    This section allows users to select available amenities for the project, with dynamically updated checkboxes to represent selected features.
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
                        checked={selectedAmenities.includes(amenity._id)}
                        onChange={() => toggleAmenity(amenity._id)}
                        className="form-checkbox h-5 w-5 text-purple-600 border-gray-300 focus:ring-purple-500"
                      />
                      <span
                        className={`text-gray-700 ${selectedAmenities.includes(amenity)
                          ? "text-purple-600 font-medium"
                          : ""
                          }`}
                      >
                        {amenity.amenity_name}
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
                  <div className="bg-white rounded-xl p-6 border-1 border-gray-200">
                    <h2 className="text-xl text-gray-900">
                      Upload property cover photo
                    </h2>
                    <p className="text-gray-500 mt-1">
                      This step allows users to upload cover photo.
                    </p>
                    <div className="border-dashed border-2 border-gray-300 rounded-lg p-6 flex flex-col items-center mt-4 relative">
                      {coverImage ? (
                        <div className="relative w-full">
                          {/* Uploaded Image */}
                          <img
                            src={URL.createObjectURL(coverImage)}
                            alt="Uploaded Preview"
                            className="w-full h-64 object-cover rounded-md"
                          />
                          {/* Delete Button */}
                          <button
                            onClick={handelCoverImageDelete}
                            className="absolute top-2 right-2 bg-black bg-opacity-50 p-1 rounded-full"
                          >
                            <Trash className="text-white w-4 h-4" />
                          </button>
                        </div>
                      ) : (
                        <>
                          {/* Upload Section (only visible when no image) */}
                          <div className="text-gray-400 text-8xl">
                            <MdOutlineDriveFolderUpload />
                          </div>
                          <p className="text-gray-500 mt-2">Drag and Drop Imag or Upload</p>
                          <button
                            onClick={() => imageInputRef.current.click()}
                            className="mt-2 bg-purple-600 text-white px-4 py-2 rounded-md hover:bg-purple-700"
                          >
                            + Add Photos
                          </button>
                          <p className="text-xs text-gray-400 mt-2 text-center">
                            Property listing with more than 5 images get 3x more views.
                            <br />
                            Accepted formats: .jpg, .gif, .bmp, .png | Max size: 50MB
                          </p>
                        </>
                      )}
                      {/* Hidden Input (always present) */}
                      <input
                        type="file"
                        name="cover_image"
                        accept="image/*"
                        ref={imageInputRef}
                        onChange={(e) => setCoverImage(e.target.files[0])}
                        className="hidden"
                      />
                    </div>
                  </div>

                  {/* Upload Video Section */}
                  <div className="flex flex-col gap-6 ">
                    {/* Upload Video */}
                    <div className="bg-white rounded-xl p-6 border-1 border-gray-200">
                      <h2 className="text-xl text-gray-900">Upload Video</h2>
                      <p className="text-gray-500 mt-1">
                        This step allows users to upload videos.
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

                    {/* OR Divider */}
                    <div className="flex items-center justify-center">
                      <div className="border-t border-gray-300 w-full"></div>
                      <span className="px-4 text-gray-700 text-lg font-bold">OR</span>
                      <div className="border-t border-gray-300 w-full"></div>
                    </div>

                    {/* Video Option */}
                    <div className="bg-white rounded-xl p-6 border-1 border-gray-200">
                      <h2 className="text-xl text-gray-900">Video Option</h2>
                      <p className="text-gray-500 mt-1">
                        This step allows users to upload video UR.
                      </p>
                      <div className="mt-4 flex gap-4">
                        <div className="w-1/2">
                          <label className="block mb-2 text-gray-700">Select Video Source</label>
                          <select
                            value={videoSource}
                            onChange={(e) => setVideoSource(e.target.value)}
                            className="mt-2 w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                          >
                            <option value="">Select Video Source</option>
                            <option value="YouTube">YouTube</option>
                            <option value="Vimeo">Vimeo</option>
                            <option value="Other">Other</option>
                          </select>
                        </div>

                        <div className="w-1/2">
                          <label className="block mb-2 text-gray-700">Enter Video URL</label>
                          <input
                            type="text"
                            value={videoURL}
                            onChange={(e) => setVideoURL(e.target.value)}
                            className="mt-2 w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Upload Property Cover Photo */}
                  <div className="bg-white rounded-xl p-6 border-1 border-gray-200">
                    {/* Header */}
                    <h2 className="text-xl text-gray-900">Upload photos of your property</h2>
                    <p className="text-gray-500 mt-1">
                      This step allows users to uploading additional images.
                    </p>

                    {/* Drag & Drop Area */}
                    <div className="border-dashed border-2 border-gray-300 rounded-lg p-8 flex flex-col items-center mt-4">
                      <div className="text-gray-400 text-8xl">
                        <MdOutlineDriveFolderUpload />
                      </div>
                      <p className="text-gray-700 mt-2">Drag and Drop Image Or Uploaded.</p>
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
                        Property listing with more than 5 images gets 3x more views.
                        <br />
                        Accepted formats: .jpg, .gif, .bmp, .png | Max size: 50MB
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

                  {/* Virtual Tour Section */}
                  <div className="flex flex-col gap-6">
                    <div className="bg-white rounded-xl p-6 border-1 border-gray-200">
                      {/* Heading */}
                      <h2 className="text-xl font-semibold text-gray-900">Virtual Tour</h2>
                      <p className="text-gray-500 mt-1">
                        This step allows users to indicate if a virtual tour is available for the property.
                      </p>

                      {/* Label */}
                      <label className="block text-gray-700 font-medium mt-4">
                        Is Virtual Tour Available?
                      </label>

                      {/* Dropdown for Yes/No */}
                      <select
                        value={virtualTourLink}
                        onChange={(e) => setVirtualTourLink(e.target.value)}
                        className="mt-2 w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                      >
                        <option value="">Select Virtual Tour Available?</option>
                        <option value="Yes">Yes</option>
                        <option value="No">No</option>
                      </select>
                    </div>

                    {/* --- Inserted Brochure Upload Section Here --- */}
                    <div className="border-dashed border-2 border-gray-300 rounded-lg p-8 flex flex-col items-center mt-4">
                      <div className="text-gray-400 text-8xl">
                        <MdOutlineDriveFolderUpload />
                      </div>
                      <p className="text-gray-700 mt-2">Upload Brochure (PDF/Image)</p>

                      {/* Preview shown BEFORE the button */}
                      {brochureDoc && (
                        <div className="mt-4 relative w-full flex flex-col items-center">
                          {brochureDoc.type === "application/pdf" ? (
                            <div className="flex items-center gap-2">
                              <FaFilePdf className="text-red-600 text-lg" />
                              <span className="text-sm text-gray-600 font-medium flex items-center gap-2">
                                {brochureDoc.name || "Dummy_Brochure.pdf"}
                              </span>
                            </div>
                          ) : (
                            <div className="relative">
                              <img
                                src={URL.createObjectURL(brochureDoc)}
                                alt="Brochure Preview"
                                className="w-48 h-auto rounded shadow"
                              />
                            </div>
                          )}
                        </div>
                      )}

                      <button
                        onClick={() => brochureInputRef.current.click()}
                        className="mt-3 bg-purple-600 text-white px-4 py-2 rounded-md hover:bg-purple-700"
                      >
                        + Upload Brochure
                      </button>

                      <input
                        type="file"
                        accept="image/*,.pdf"
                        ref={brochureInputRef}
                        onChange={handleBrochureUpload}
                        className="hidden"
                      />
                      <p className="text-xs text-gray-400 mt-2 text-center">
                        Accepted formats: .jpg, .png, .jpeg, .pdf | Max size: 50MB
                      </p>
                    </div>

                  </div>
                </div>
              </div>
            </>
          )}

          {/* Navigation Buttons - Fixed at Bottom */}
          <div
            className={`fixed bottom-0 left-0 right-0 bg-white p-4 shadow-md flex mx-32 ${activeStep === 0 ? "justify-end" : "justify-between"
              }`}
          >            {activeStep > 0 && (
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
                className="bg-green-600 text-white px-5 py-2 rounded-lg hover:bg-green-700">
                Submit
              </button>
            )}
          </div>
        </div>
      </div>

      {showUpcomingProjectCount && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
          <div className="bg-white p-6 rounded-xl shadow-2xl w-full max-w-md">
            <h2 className="text-xl font-semibold mb-4 text-red-600">
              Project Posting Limit Reached
            </h2>
            <p className="mb-6 text-gray-700">
              You have reached your maximum limit for posting projects. Please purchase a plan to continue creating new projects.
            </p>
            {/* Align buttons at opposite ends with padding */}
            <div className="flex justify-between items-center px-1">
              <button
                className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-green-700"
                onClick={() => {
                  setShowUpcomingProjectCount(false);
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
                  setShowUpcomingProjectCount(false);
                  history.push("/");
                }}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}


      {showFeaturePopup && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
          <div className="bg-white p-6 rounded-xl shadow-2xl w-full max-w-md">
            <h2 className="text-xl font-semibold mb-4 text-red-600">Your featured count has expired</h2>
            <p className="mb-6 text-gray-700">
              Please purchase a plan to feature more properties.
            </p>
            <div className="flex justify-between items-center px-1">
              <button
                className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-green-700"
                onClick={() => {
                  setShowFeaturePopup(false);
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
                  setShowFeaturePopup(false);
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
export default AddNewProject;
