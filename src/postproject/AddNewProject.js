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
import { MdErrorOutline } from "react-icons/md";
import { Country, State } from "country-state-city";

const AddNewProject = () => {
  // Define state for the form fields
  const [projectName, setProjectName] = useState('');
  const [isFeatured, setIsFeatured] = useState(false);
  const userId = sessionStorage.getItem("accessToken")
  const user_type = sessionStorage.getItem("user_type")
  const user_name = sessionStorage.getItem("user_name");
  const Mobile_Number = sessionStorage.getItem("Mobile_Number");
  const user_email = sessionStorage.getItem("user_email");
  const [buildingType, setBuildingType] = useState('Residential');
  const [propertyType, setPropertyType] = useState('Apartment');
  const [allCountries, setAllCountries] = useState([]);
  const [allStates, setAllStates] = useState([]);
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
  const [configurations, setConfigurations] = useState([]);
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
  const [errors, setErrors] = useState({});
  const [completedSteps, setCompletedSteps] = useState([]);
  const [companyLogo, setCompanyLogo] = useState(null);
  const companyLogoInputRef = useRef(null);

  useEffect(() => {
    const countries = Country.getAllCountries();
    setAllCountries(countries);
  }, []);

  useEffect(() => {
    if (country) {
      const states = State.getStatesOfCountry(country);
      setAllStates(states);
    } else {
      setAllStates([]);
    }
  }, [country]);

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
    const updatedData = { ...formData };
    updatedData[`step${activeStep + 1}`] = currentStepData;
    setFormData(updatedData);

    // Add current step to completedSteps
    setCompletedSteps((prev) => [...new Set([...prev, activeStep])]);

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

    // Update BHK configuration string
    if (key === "bhk") {
      const bhkList = updatedProjects
        .map((item) => item.bhk?.trim())
        .filter((val) => val !== "")
        .join(",");
      setConfigurations(bhkList);
    }

    // Recalculate average price if price is updated
    if (key === "price") {
      const validPrices = updatedProjects
        .map((project) => Number(project.price))
        .filter((price) => !isNaN(price) && price > 0);

      if (validPrices.length > 0) {
        const average = Math.round(
          validPrices.reduce((a, b) => a + b, 0) / validPrices.length
        );
        setAveragePrice(average);
      } else {
        setAveragePrice("");
      }
    }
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
    const currentErrors = [];

    const isValid = projects.every((project, index) => {
      const error = {};

      if (!project.price?.trim()) {
        error.price = "Price is required.";
      } else if (!/^\d+$/.test(project.price)) {
        error.price = "Price must be numeric.";
      }

      if (!project.bhk) {
        error.bhk = "BHK selection is required.";
      }

      if (!project.area?.trim()) {
        error.area = "Area is required.";
      } else if (!/^\d+$/.test(project.area)) {
        error.area = "Area must be numeric.";
      }

      if (!project.areaIn) {
        error.areaIn = "Area In is required.";
      }

      if (!project.areaType) {
        error.areaType = "Area Type is required.";
      }

      if (!project.image) {
        error.image = "Property image is required.";
      }

      currentErrors[index] = error;

      return Object.keys(error).length === 0;
    });

    // Set all project-level validation errors
    setErrors((prevErrors) => ({
      ...prevErrors,
      projects: currentErrors,
    }));

    if (!isValid) {
      toast.error("Please fix the errors before adding a new unit!");
      return;
    }

    // Add a new empty project if valid
    setProjects((prev) => [
      ...prev,
      {
        price: "",
        bhk: "",
        area: "",
        areaIn: "",
        areaType: "",
        image: null,
      },
    ]);
  };


  const handleRemove = (index) => {
    setProjects(projects.filter((_, i) => i !== index));
  };


  // Inside your component
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (!userId) {
      toast.error("You must be logged in to submit a project.");
      return;
    }

    setIsSubmitting(true);
    const formData = new FormData();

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
      if (value) formData.append(key, value);
    });

    if (coverImage instanceof File) {
      formData.append("cover_image", coverImage);
    }
    if (videoFile) {
      formData.append("property_video", videoFile);
    }
    if (virtualTourLink) {
      formData.append("virtual_tour_availability", virtualTourLink);
    }
    if (brochureDoc instanceof File) {
      formData.append("brochure_doc", brochureDoc);
    }
    if (companyLogo instanceof File) {
      formData.append("logo", companyLogo);
    }

    try {
      const res = await fetch(`${process.env.REACT_APP_API_URL}/cust_api/post_project`, {
        method: "POST",
        body: formData,
      });

      const projectData = await res.json();
      const project_id = projectData?.data?._id;

      const unitUploadPromises = projects
        .filter((p) => p.price && p.bhk && p.area && p.areaIn && p.areaType && p.image)
        .map((unit) => {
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
          return fetch(`${process.env.REACT_APP_API_URL}/cust_api/add_project_property`, {
            method: "POST",
            body: unitsFormData,
          }).then(res => res.json())
            .then(data => ({ success: true, data }))
            .catch(error => ({ success: false, error }));
        });

      const unitsResults = await Promise.all(unitUploadPromises);
      const unitsSuccess = unitsResults.filter(r => r.success).length;
      const unitsFailure = unitsResults.length - unitsSuccess;

      const imageUploadPromises = fileData.map((file) => {
        const formData = new FormData();
        formData.append("project_id", project_id);
        formData.append("project_image", file);
        return fetch(`${process.env.REACT_APP_API_URL}/cust_api/add_project_images`, {
          method: "POST",
          body: formData,
        }).then(res => res.json())
          .then(data => ({ success: true, data }))
          .catch(error => ({ success: false, error }));
      });

      const imageResults = await Promise.all(imageUploadPromises);
      const imagesSuccess = imageResults.filter(r => r.success).length;
      const imagesFailure = imageResults.length - imagesSuccess;

      toast.success("Project Data Uploaded successfully.");
      history.push({
        pathname: "/dashboard",
        state: { page: "myProjects" },
      });
    } catch (error) {
      toast.error("An unexpected error occurred. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    const bhkList = projects
      .map((p) => p.bhk)
      .filter((bhk) => bhk && bhk.trim() !== "")
      .join(",");

    setConfigurations(bhkList);
  }, [projects]);

  const handlePlaceChanged = () => {
    const place = autoCompleteRef.current.getPlace();
    if (!place.geometry || !place.address_components) return;

    const location = place.geometry.location;
    setMapCenter({
      lat: location.lat(),
      lng: location.lng(),
    });

    setAddress(place.formatted_address || "");

    let extractedCountry = "";
    let extractedState = "";
    let extractedCity = "";
    let extractedZip = "";

    place.address_components.forEach((component) => {
      const types = component.types;

      if (types.includes("country")) {
        extractedCountry = component.short_name; // Use "IN", "US", etc.
      }

      if (types.includes("administrative_area_level_1")) {
        extractedState = component.long_name; // Like "Maharashtra"
      }

      if (types.includes("locality")) {
        extractedCity = component.long_name;
      }

      if (types.includes("postal_code")) {
        extractedZip = component.long_name;
      }
    });

    // Set address fields
    setCity(extractedCity);
    setZipCode(extractedZip);

    // Match the country from allCountries by ISO code
    const matchedCountry = allCountries.find(c => c.isoCode === extractedCountry);
    if (matchedCountry) {
      setCountry(matchedCountry.isoCode);

      // Now set matching state
      const states = State.getStatesOfCountry(matchedCountry.isoCode);
      setAllStates(states);

      const matchedState = states.find(s => s.name.toLowerCase() === extractedState.toLowerCase());
      if (matchedState) {
        setState(matchedState.name);
      } else {
        setState("");
      }
    } else {
      setCountry("");
      setState("");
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

  // Inline Error - 
  const validateStepFields = () => {
    const newErrors = {};

    if (activeStep === 0) {
      if (!projectName.trim()) {
        newErrors.projectName = "Project name is required.";
      }
    }

    if (activeStep === 1) {
      if (!address?.trim()) {
        newErrors.address = "Address is required";
      }
      if (!city?.trim()) {
        newErrors.city = "city is required";
      }
      if (!country?.trim()) {
        newErrors.country = "country is required";
      }
      if (!state?.trim()) {
        newErrors.state = "state is required";
      }
      if (!zipCode?.trim()) {
        newErrors.zipCode = "zip code is required";
      }
    }

    if (activeStep === 2) {
      if (constructionStatus === "Ongoing") {
        if (!launchDate?.trim()) {
          newErrors.launchDate = "Launch Date is required";
        }

        if (!possessionStart?.trim()) {
          newErrors.possessionStart = "Possession Date is required";
        }
        // Check if possessionStart is before launchDate
        if (launchDate && possessionStart && new Date(possessionStart) < new Date(launchDate)) {
          newErrors.possessionStart = "Possession Date must be on or after Launch Date";
        }
      }

      if (!constructionStatus?.trim()) {
        newErrors.constructionStatus = "Construction Status is required";
      }

      // Validate each project in the projects array
      const projectErrors = projects.map((project) => {
        const error = {};

        if (!project.price?.trim()) {
          error.price = "Price is required.";
        }

        if (!project.bhk) {
          error.bhk = "BHK selection is required.";
        }

        if (!project.area?.trim()) {
          error.area = "Area is required.";
        } else if (!/^\d+$/.test(project.area)) {
          error.area = "Area must be numeric.";
        }

        if (!project.areaIn) {
          error.areaIn = "Area In is required.";
        }

        if (!project.image) {
          error.image = "Property image is required.";
        }

        return error;
      });

      newErrors.projects = projectErrors;
    }

    setErrors(newErrors);

    // Check both general and project-specific errors
    const isProjectValid =
      !newErrors.projects || newErrors.projects.every((err) => Object.keys(err).length === 0);

    return Object.keys(newErrors).filter(key => key !== "projects").length === 0 && isProjectValid;
  };


  return (
    <>
      <div className="min-h-screen bg-white flex flex-col items-center">
        {/* Navbar */}
        <nav className="hidden md:flex w-full bg-gray-200 text-black p-4 justify-center items-center">
          <h1 className="text-xl">Add New Project</h1>
        </nav>

        {/* Stepper Navigation */}
        <div className="flex flex-wrap justify-center gap-2 p-3 bg-white w-full">
          {steps.map((step, index) => (
            <button
              key={index}
              className={`px-4 py-2 rounded-full text-sm font-medium transition ${activeStep === index
                ? "bg-gray-200 text-purple-600"
                : completedSteps.includes(index)
                  ? "text-green-600"
                  : "text-gray-600"
                }`}
              onClick={() => {
                // Only allow clicking back to completed steps or current
                if (completedSteps.includes(index) || index === activeStep) {
                  setActiveStep(index);
                }
              }}
            >
              {index + 1}. {step}
            </button>
          ))}
        </div>

        {/* Form Card */}
        <div className="bg-white p-6 w-full max-w-7xl">

          {/* Render Step Content */}
          {activeStep === 0 && (
            <>
              <div className="max-w-3xl mx-auto rounded-xl  border border-gray-300 p-3 mb-20">
                <h2 className="text-xl font-semibold text-gray-800 mb-4">
                  Basic Details
                </h2>

                {/* Property Name */}
                <div className="mb-4">
                  <label className="block text-gray-700 font-medium mb-1">
                    Project Name <span className="text-red-500 text-xl font-bold">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="Enter Project Name"
                    value={projectName}
                    onChange={(e) => {
                      const value = e.target.value;
                      const alphaNumericOnly = value.replace(/[^a-zA-Z0-9 ]/g, '');
                      setProjectName(alphaNumericOnly);
                    }}
                    className={`w-full p-3 rounded-lg outline-none focus:ring-2 focus:ring-purple-500 ${errors.projectName ? "border border-red-600" : "border border-gray-300"
                      }`}
                  />
                  {errors.projectName && (
                    <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                      <MdErrorOutline className="text-lg" />
                      {errors.projectName}
                    </p>
                  )}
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
                {/* <div className="mb-4">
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
                </div> */}

                {/* Property Type */}
                <div className="mb-4">
                  <label className="block text-gray-700 font-medium mb-1">
                    Project Type <span className="text-red-500 text-xl font-bold">*</span>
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
                        Address <span className="text-red-500 text-xl font-bold">*</span>
                      </label>
                      <LoadScript googleMapsApiKey={GOOGLE_MAPS_API_KEY} libraries={["places"]}>
                        <Autocomplete
                          onLoad={(ac) => (autoCompleteRef.current = ac)}
                          onPlaceChanged={handlePlaceChanged}
                        >
                          <input
                            type="text"
                            value={address}
                            onChange={(e) => {
                              const value = e.target.value;
                              const isValid = /^[a-zA-Z0-9\s]*$/.test(value);
                              if (isValid) {
                                setAddress(value);
                              }
                            }}
                            className={`w-full border rounded-md p-3 text-gray-700 focus:ring-2 focus:ring-purple-500 outline-none ${errors.address ? "border-red-600" : "border-gray-300"
                              }`}
                          />
                        </Autocomplete>

                        {errors.address && (
                          <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                            <MdErrorOutline className="text-lg" />
                            {errors.address}
                          </p>
                        )}
                      </LoadScript>
                    </div>

                    {/* Country Dropdown */}
                    <div>
                      <label className="text-gray-700 font-medium">
                        Country <span className="text-red-500 text-xl font-bold">*</span>
                      </label>
                      <select
                        value={country}
                        onChange={(e) => {
                          setCountry(e.target.value);
                          setState("");
                        }}
                        className={`w-full border rounded-md p-3 text-gray-700 focus:ring-2 focus:ring-purple-500 outline-none ${errors.country ? "border-red-600" : "border-gray-300"
                          }`}
                      >
                        <option value="">Select Country</option>
                        {allCountries.map((c) => (
                          <option key={c.isoCode} value={c.isoCode}>
                            {c.name}
                          </option>
                        ))}
                      </select>
                      {errors.country && (
                        <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                          <MdErrorOutline className="text-lg" />
                          {errors.country}
                        </p>
                      )}
                    </div>

                    {/* State Dropdown */}
                    <div>
                      <label className="text-gray-700 font-medium">
                        State <span className="text-red-500 text-xl font-bold">*</span>
                      </label>
                      <select
                        value={state}
                        onChange={(e) => setState(e.target.value)}
                        className={`w-full border rounded-md p-3 text-gray-700 focus:ring-2 focus:ring-purple-500 outline-none ${errors.state ? "border-red-600" : "border-gray-300"
                          }`}
                      >
                        <option value="">Select State</option>
                        {allStates.map((s) => (
                          <option key={s.isoCode} value={s.name}>
                            {s.name}
                          </option>
                        ))}
                      </select>
                      {errors.state && (
                        <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                          <MdErrorOutline className="text-lg" />
                          {errors.state}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="text-gray-700 font-medium">
                        City <span className="text-red-500 text-xl font-bold">*</span>
                      </label>
                      <input
                        type="text"
                        value={city}
                        onChange={(e) => {
                          const value = e.target.value;
                          const isValid = /^[a-zA-Z0-9\s]*$/.test(value);
                          if (isValid) {
                            setCity(value);
                          }
                        }}
                        placeholder="Enter City"
                        className={`w-full border rounded-md p-3 text-gray-700 focus:ring-2 focus:ring-purple-500 outline-none ${errors.city ? "border-red-600" : "border-gray-300"
                          }`}
                      />
                      {errors.city && (
                        <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                          <MdErrorOutline className="text-lg" />
                          {errors.city}
                        </p>
                      )}
                    </div>

                    {/* Zip Code */}
                    <div>
                      <label className="text-gray-700 font-medium">
                        Zip <span className="text-red-500 text-xl">*</span>
                      </label>
                      <input
                        type="text"
                        placeholder="Zip Code"
                        value={zipCode}
                        onChange={(e) => {
                          const value = e.target.value;
                          if (/^\d{0,10}$/.test(value)) {
                            setZipCode(value);
                          }
                        }}
                        className={`w-full border rounded-md p-3 text-gray-700 focus:ring-2 focus:ring-purple-500 outline-none ${errors.zipCode ? "border-red-600" : "border-gray-300"
                          }`}
                      />
                      {errors.zipCode && (
                        <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                          <MdErrorOutline className="text-lg" />
                          {errors.zipCode}
                        </p>
                      )}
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
                    Enter and manage essential information related to your project Properties.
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
                        Price  <span className="text-red-500 text-xl font-bold">*</span>
                      </label>
                      <input
                        type="text"
                        value={projects[index].price}
                        onChange={(e) => {
                          const value = e.target.value;
                          if (/^\d{0,20}$/.test(value)) {
                            handleProjectChange(index, "price", value);
                          }
                        }}
                        placeholder="₹"
                        className="border p-2 mt-1 rounded-md w-full text-gray-700 focus:ring-2 focus:ring-purple-500 outline-none"
                      />
                      {errors.projects?.[index]?.price && (
                        <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                          <MdErrorOutline className="text-lg" />
                          {errors.projects[index].price}
                        </p>
                      )}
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
                        BHK  <span className="text-red-500 text-xl font-bold">*</span>
                      </label>
                      <select
                        value={project.bhk}
                        onChange={(e) => {
                          const updatedProjects = [...projects];
                          updatedProjects[index].bhk = e.target.value;
                          setProjects(updatedProjects);
                        }}
                        className="border p-2 mt-1 rounded-md w-full text-gray-700 focus:ring-2 focus:ring-purple-500 outline-none"
                      >
                        <option value="">Select BHK Type</option>
                        {['Studio', '1 BHK', '1.5 BHK', '2 BHK', '2.5 BHK', '3 BHK', '3.5 BHK', '4 BHK', '5 BHK', '6 BHK', '6+ BHK'].map((bhk) => (
                          <option key={bhk} value={bhk}>
                            {bhk}
                          </option>
                        ))}
                      </select>

                      {errors.projects?.[index]?.bhk && (
                        <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                          <MdErrorOutline className="text-lg" />
                          {errors.projects[index].bhk}
                        </p>
                      )}

                    </div>

                    {/* Area */}
                    <div className="w-full">
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Area  <span className="text-red-500 text-xl font-bold">*</span>
                      </label>
                      <input
                        type="text"
                        placeholder="Enter Area"
                        value={project.area}
                        onChange={(e) => {
                          const value = e.target.value;
                          if (/^\d{0,10}$/.test(value)) {
                            const updatedProjects = [...projects];
                            updatedProjects[index].area = value;
                            setProjects(updatedProjects);
                          }
                        }}
                        className="border p-2 mt-1 rounded-md w-full text-gray-700 focus:ring-2 focus:ring-purple-500 outline-none"
                      />
                      {errors.projects?.[index]?.area && (
                        <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                          <MdErrorOutline className="text-lg" />
                          {errors.projects[index].area}
                        </p>
                      )}

                    </div>

                    {/* Area In */}
                    <div className="w-full">
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Area In  <span className="text-red-500 text-xl font-bold">*</span>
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
                      {errors.projects?.[index]?.areaIn && (
                        <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                          <MdErrorOutline className="text-lg" />
                          {errors.projects[index].areaIn}
                        </p>
                      )}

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
                      <div
                        className="relative w-28 h-16"
                        onDragOver={(e) => e.preventDefault()}
                        onDrop={(e) => {
                          e.preventDefault();
                          const file = e.dataTransfer.files[0];
                          if (file && file.type.startsWith("image/")) {
                            handlePlanImageUpload({ target: { files: [file] } }, index);
                          }
                        }}
                      >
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

                        {/* Inline Error for Image */}
                        {errors?.projects?.[index]?.image && (
                          <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                            <MdErrorOutline className="text-lg" />
                            {errors.projects[index].image}
                          </p>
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
                    onClick={() => {
                      handleAdd();
                    }}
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
                  {/* Construction Status */}
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">
                      Construction Status <span className="text-red-500 text-xl font-bold">*</span>
                    </label>
                    <select
                      value={constructionStatus}
                      onChange={(e) => setConstructionStatus(e.target.value)}
                      className={`w-full border rounded-md p-3 text-gray-700 focus:ring-2 focus:ring-purple-500 outline-none ${errors.constructionStatus ? "border-red-600" : "border-gray-300"
                        }`}
                    >
                      <option value="">Select Status</option>
                      <option value="Completed">Ready To Move</option>
                      <option value="Ongoing">Under Construction</option>
                    </select>
                    {errors.constructionStatus && (
                      <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                        <MdErrorOutline className="text-lg" />
                        {errors.constructionStatus}
                      </p>
                    )}
                  </div>

                  {/* Launch Date */}
                  {constructionStatus === "Ongoing" && (
                    <div className="relative">
                      <label className="block text-gray-700 font-medium mb-2">
                        Launch Date <span className="text-red-500 text-xl font-bold">*</span>
                      </label>
                      <input
                        ref={calendarRef}
                        type="date"
                        value={launchDate}
                        onChange={handleDateChange}
                        className={`w-full border rounded-md p-3 text-gray-700 focus:ring-2 focus:ring-purple-500 outline-none ${errors.launchDate ? "border-red-600" : "border-gray-300"
                          }`}
                      />
                      {errors.launchDate && (
                        <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                          <MdErrorOutline className="text-lg" />
                          {errors.launchDate}
                        </p>
                      )}
                      <span
                        className="absolute top-11 right-4 text-purple-600 cursor-pointer"
                        onClick={openCalendar}
                      >
                        📅
                      </span>
                    </div>
                  )}

                  {/* Possession Starts */}
                  {constructionStatus === "Ongoing" && (
                    <div className="relative">
                      <label className="block text-gray-700 font-medium mb-2">
                        Possession Starts <span className="text-red-500 text-xl font-bold">*</span>
                      </label>
                      <input
                        ref={possessionStartRef}
                        type="date"
                        is
                        value={possessionStart}
                        onChange={handlePossessionStartChange}
                        className={`w-full border rounded-md p-3 text-gray-700 focus:ring-2 focus:ring-purple-500 outline-none ${errors.possessionStart ? "border-red-600" : "border-gray-300"
                          }`}
                      />
                      {errors.possessionStart && (
                        <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                          <MdErrorOutline className="text-lg" />
                          {errors.possessionStart}
                        </p>
                      )}
                      <span
                        className="absolute top-11 right-4 text-purple-600 cursor-pointer"
                        onClick={openPossessionStartCalendar}
                      >
                        📅
                      </span>
                    </div>
                  )}

                  {/* Total Project Size / Total Unit */}
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">
                      Total Project Size / Total Unit
                    </label>
                    <input
                      type="text"
                      value={totalProjectSize}
                      onChange={(e) => {
                        const value = e.target.value;
                        if (/^\d*$/.test(value)) {
                          setTotalProjectSize(value);
                        }
                      }}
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
                      onChange={(e) => {
                        const value = e.target.value;
                        if (/^[a-zA-Z0-9]{0,10}$/.test(value)) {
                          setFloorLivingDining(value);
                        }
                      }}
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
                      onChange={(e) => {
                        const value = e.target.value;
                        if (/^[a-zA-Z0-9]{0,10}$/.test(value)) {
                          setFloorKitchenToilet(value)
                        }
                      }
                      }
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
                      onChange={(e) => {
                        const value = e.target.value;
                        if (/^[a-zA-Z0-9]{0,10}$/.test(value)) {
                          setFloorBedroom(value)
                        }
                      }
                      }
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
                      onChange={(e) => {
                        const value = e.target.value;
                        if (/^[a-zA-Z0-9]{0,10}$/.test(value)) {
                          setFloorBalcony(value)
                        }
                      }
                      }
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
                      onChange={(e) => {
                        const value = e.target.value;
                        if (/^[a-zA-Z0-9]{0,10}$/.test(value)) {
                          setWallsLivingDining(value)
                        }
                      }
                      }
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
                      onChange={(e) => {
                        const value = e.target.value;
                        if (/^[a-zA-Z0-9]{0,10}$/.test(value)) {
                          setWallsKitchenToilet(value)
                        }
                      }
                      }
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
                      onChange={(e) => {
                        const value = e.target.value;
                        if (/^[a-zA-Z0-9]{0,10}$/.test(value)) {
                          setWallCeilingsServantRoom(value)
                        }
                      }
                      }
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
                      onChange={(e) => {
                        const value = e.target.value;
                        if (/^[a-zA-Z0-9]{0,10}$/.test(value)) {
                          setCeiling(value)
                        }
                      }
                      }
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
                      onChange={(e) => {
                        const value = e.target.value;
                        if (/^[a-zA-Z0-9]{0,10}$/.test(value)) {
                          setCeilingsServantRoom(value)
                        }
                      }
                      }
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
                      onChange={(e) => {
                        const value = e.target.value;
                        if (/^[a-zA-Z0-9]{0,10}$/.test(value)) {
                          setCountersKitchenToilet(value)
                        }
                      }
                      }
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
                      onChange={(e) => {
                        const value = e.target.value;
                        if (/^[a-zA-Z0-9]{0,10}$/.test(value)) {
                          setFittingsKitchenToilet(value)
                        }
                      }
                      }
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
                      onChange={(e) => {
                        const value = e.target.value;
                        if (/^[a-zA-Z0-9]{0,10}$/.test(value)) {
                          setFittingsServantRoomToilet(value)
                        }
                      }
                      }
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
                      onChange={(e) => {
                        const value = e.target.value;
                        if (/^[a-zA-Z0-9]{0,10}$/.test(value)) {
                          setInternalDoor(value)
                        }
                      }
                      }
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
                      onChange={(e) => {
                        const value = e.target.value;
                        if (/^[a-zA-Z0-9]{0,10}$/.test(value)) {
                          setExternalGlazing(value)
                        }
                      }
                      }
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
                      onChange={(e) => {
                        const value = e.target.value;
                        if (/^[a-zA-Z0-9]{0,10}$/.test(value)) {
                          setElectrical(value)
                        }
                      }
                      }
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
                      onChange={(e) => {
                        const value = e.target.value;
                        if (/^[a-zA-Z0-9]{0,10}$/.test(value)) {
                          setBackup(value)
                        }
                      }
                      }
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
                      onChange={(e) => {
                        const value = e.target.value;
                        if (/^[a-zA-Z0-9]{0,10}$/.test(value)) {
                          setSecuritySystem(value)
                        }
                      }
                      }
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
                    <textarea
                      type="text"
                      value={description}
                      onChange={(e) => {
                        const value = e.target.value;
                        setDescription(value)
                      }
                      }
                      className="w-full border rounded-md p-3 text-gray-700 focus:ring-2 focus:ring-purple-500 outline-none"
                    />
                  </div>
                </div>
              </div>
            </>
          )}

          {activeStep === 3 && (
            <>
              <div className="max-w-4xl mx-auto rounded-xl border border-gray-300 p-6 mb-24 bg-white shadow-sm">
                {/* Title & Subtitle */}
                <div className="mb-6">
                  <h2 className="text-2xl font-semibold text-gray-900">Amenities</h2>
                  <p className="text-gray-500 mt-2 text-sm">
                    Select the amenities available in your project. The checkboxes below are dynamically generated from your settings.
                  </p>
                </div>

                {/* Amenities List */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-y-6 gap-x-4">
                  {amenitiesList.map((amenity, index) => (
                    <label
                      key={index}
                      className="flex items-center space-x-3 cursor-pointer p-2 rounded-lg hover:bg-gray-50 transition"
                    >
                      <input
                        type="checkbox"
                        checked={selectedAmenities.includes(amenity._id)}
                        onChange={() => toggleAmenity(amenity._id)}
                        className="form-checkbox h-5 w-5 text-purple-600 border-gray-300 focus:ring-purple-500"
                      />
                      <span className={`text-gray-700 ${selectedAmenities.includes(amenity._id) ? "text-purple-600 font-semibold" : ""}`}>
                        {amenity.amenity_name}
                      </span>
                    </label>
                  ))}
                </div>
              </div>
            </>
          )}

          {activeStep === 4 && (
            <div className="max-w-5xl mx-auto p-6 pt-0">
              {/* Company Logo Upload */}
              <div className="bg-white rounded-xl p-6 border border-gray-200">
                <h2 className="text-xl text-gray-900">Upload Company Logo</h2>
                <p className="text-gray-500 mt-1">Upload your project's or company's logo here.</p>
                <div
                  className="border-dashed border-2 border-gray-300 rounded-lg p-6 flex flex-col items-center mt-4 relative"
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => {
                    e.preventDefault();
                    const file = e.dataTransfer.files[0];
                    if (file && file.type.startsWith("image/")) setCompanyLogo(file);
                  }}
                >
                  {companyLogo ? (
                    <div className="relative w-32 h-32">
                      <img
                        src={URL.createObjectURL(companyLogo)}
                        alt="Company Logo"
                        className="w-full h-full object-contain rounded border"
                      />
                      <button
                        onClick={() => setCompanyLogo(null)}
                        className="absolute top-1 right-1 bg-black bg-opacity-50 text-white rounded-full w-6 h-6 flex items-center justify-center"
                      >
                        <Trash className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <>
                      <MdOutlineDriveFolderUpload className="text-gray-400 text-6xl" />
                      <p className="text-gray-700 mt-2">Drag & Drop or Click to Upload Logo</p>
                      <button
                        onClick={() => companyLogoInputRef.current.click()}
                        className="mt-3 bg-purple-600 text-white px-4 py-2 rounded-md hover:bg-purple-700"
                      >
                        + Upload Logo
                      </button>
                      <p className="text-xs text-gray-400 mt-2 text-center">
                        Accepted formats: .jpg, .png, .jpeg | Max size: 5MB
                      </p>
                    </>
                  )}
                  <input
                    type="file"
                    accept="image/*"
                    ref={companyLogoInputRef}
                    onChange={(e) => e.target.files[0] && setCompanyLogo(e.target.files[0])}
                    className="hidden"
                  />
                </div>
              </div>

              {/* Cover Photo and Video */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-6">
                {/* Cover Image Upload */}
                <div
                  className="bg-white rounded-xl p-6 border border-gray-200"
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => {
                    e.preventDefault();
                    const file = e.dataTransfer.files[0];
                    if (file && file.type.startsWith("image/")) setCoverImage(file);
                  }}
                >
                  <h2 className="text-xl text-gray-900">Upload Project Cover Photo</h2>
                  <p className="text-gray-500 mt-1">This step allows users to upload cover photo.</p>
                  <div className="border-dashed border-2 border-gray-300 rounded-lg p-6 flex flex-col items-center mt-4 relative">
                    {coverImage ? (
                      <div className="relative w-full">
                        <img src={URL.createObjectURL(coverImage)} alt="Cover" className="w-full h-64 object-cover rounded-md" />
                        <button
                          onClick={handelCoverImageDelete}
                          className="absolute top-2 right-2 bg-black bg-opacity-50 p-1 rounded-full"
                        >
                          <Trash className="text-white w-4 h-4" />
                        </button>
                      </div>
                    ) : (
                      <>
                        <MdOutlineDriveFolderUpload className="text-gray-400 text-8xl" />
                        <p className="text-gray-500 mt-2">Drag and Drop Image or Upload</p>
                        <button
                          onClick={() => imageInputRef.current.click()}
                          className="mt-2 bg-purple-600 text-white px-4 py-2 rounded-md hover:bg-purple-700"
                        >
                          + Add Photo
                        </button>
                        <p className="text-xs text-gray-400 mt-2 text-center">
                          Accepted formats: .jpg, .gif, .bmp, .png | Max size: 50MB
                        </p>
                      </>
                    )}
                    <input
                      type="file"
                      accept="image/*"
                      ref={imageInputRef}
                      onChange={(e) => setCoverImage(e.target.files[0])}
                      className="hidden"
                    />
                  </div>
                </div>

                {/* Video Upload */}
                <div className="flex flex-col gap-6">
                  <div
                    className="bg-white rounded-xl p-6 border border-gray-200"
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={(e) => {
                      e.preventDefault();
                      const file = e.dataTransfer.files[0];
                      if (file && file.type.startsWith("video/")) handleVideoUpload({ target: { files: [file] } });
                    }}
                  >
                    <h2 className="text-xl text-gray-900">Upload Project Video</h2>
                    <p className="text-gray-500 mt-1">Upload a video showcasing the project.</p>
                    {video ? (
                      <div className="relative">
                        <video controls src={video} className="w-full h-72 object-cover rounded-lg" />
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

                  {/* Video URL Option */}
                  <div className="bg-white rounded-xl p-6 border border-gray-200">
                    <h2 className="text-xl text-gray-900">Video Option</h2>
                    <div className="mt-4 flex gap-4">
                      <div className="w-1/2">
                        <label className="block mb-2 text-gray-700">Select Video Source</label>
                        <select
                          value={videoSource}
                          onChange={(e) => setVideoSource(e.target.value)}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                        >
                          <option value="">Select</option>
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
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Images and Virtual Tour */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Property Images */}
                <div className="bg-white rounded-xl p-6 border border-gray-200">
                  <h2 className="text-xl text-gray-900">Upload Property Images</h2>
                  <p className="text-gray-500 mt-1">Add multiple images to showcase the property.</p>
                  <div
                    className="border-dashed border-2 border-gray-300 rounded-lg p-8 flex flex-col items-center mt-4"
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={(e) => {
                      e.preventDefault();
                      const dropped = Array.from(e.dataTransfer.files).filter((file) =>
                        file.type.startsWith("image/")
                      );
                      if (dropped.length > 0) handleImageUpload2({ target: { files: dropped } });
                    }}
                  >
                    <MdOutlineDriveFolderUpload className="text-gray-400 text-8xl" />
                    <p className="text-gray-700 mt-2">Drag and Drop or Upload</p>
                    <button
                      onClick={() => imageInputRef2.current.click()}
                      className="mt-3 bg-purple-600 text-white px-4 py-2 rounded-md hover:bg-purple-700"
                    >
                      + Add Photos
                    </button>
                    <input
                      type="file"
                      multiple
                      accept="image/*"
                      ref={imageInputRef2}
                      onChange={handleImageUpload2}
                      className="hidden"
                    />
                  </div>
                  <div className="grid grid-cols-4 gap-3 mt-6">
                    {images.map((img, index) => (
                      <div key={index} className="relative">
                        <img src={img} alt={`img-${index}`} className="w-full h-24 object-cover rounded-lg" />
                        <button
                          onClick={() => handleDelete(index)}
                          className="absolute top-1 right-1 bg-black bg-opacity-50 p-1 rounded-md"
                        >
                          <Trash className="text-white w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Virtual Tour + Brochure */}
                <div className="flex flex-col gap-6">
                  <div className="bg-white rounded-xl p-6 border border-gray-200">
                    <h2 className="text-xl font-semibold text-gray-900">Virtual Tour</h2>
                    <p className="text-gray-500 mt-1">Is a virtual tour available?</p>
                    <select
                      value={virtualTourLink}
                      onChange={(e) => setVirtualTourLink(e.target.value)}
                      className="mt-2 w-full px-4 py-2 border border-gray-300 rounded-lg"
                    >
                      <option value="">Select Virtual Tour Available?</option>
                      <option value="Yes">Yes</option>
                      <option value="No">No</option>
                    </select>
                  </div>

                  {/* Brochure Upload */}
                  <div
                    className="border-dashed border-2 border-gray-300 rounded-lg p-8 flex flex-col items-center"
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={(e) => {
                      e.preventDefault();
                      const file = e.dataTransfer.files[0];
                      if (file && (file.type === "application/pdf" || file.type.startsWith("image/"))) {
                        handleBrochureUpload({ target: { files: [file] } });
                      }
                    }}
                  >
                    <MdOutlineDriveFolderUpload className="text-gray-400 text-8xl" />
                    <p className="text-gray-700 mt-2">Upload Brochure (PDF/Image)</p>
                    {brochureDoc && (
                      <div className="mt-4 relative w-full flex flex-col items-center">
                        <button
                          onClick={handleBrochureDelete}
                          className="absolute top-0 right-0 bg-black bg-opacity-50 text-white rounded-full w-6 h-6 flex items-center justify-center z-10"
                          title="Delete Brochure"
                        >
                          <Trash className="text-white w-4 h-4" />
                        </button>
                        {brochureDoc.type === "application/pdf" ? (
                          <div className="flex items-center gap-2">
                            <FaFilePdf className="text-red-600 text-lg" />
                            <span className="text-sm text-gray-600">{brochureDoc.name}</span>
                          </div>
                        ) : (
                          <img
                            src={URL.createObjectURL(brochureDoc)}
                            alt="Brochure Preview"
                            className="w-48 h-auto rounded shadow"
                          />
                        )}
                      </div>
                    )}
                    <button
                      onClick={() => brochureInputRef.current.click()}
                      disabled={!!brochureDoc}
                      className={`mt-3 px-4 py-2 rounded-md text-white ${brochureDoc ? "bg-gray-400 cursor-not-allowed" : "bg-purple-600 hover:bg-purple-700"
                        }`}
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
                onClick={() => {
                  const isValid = validateStepFields();
                  if (isValid) {
                    handleNext();
                  }
                }}
                className="bg-purple-600 text-white px-5 py-2 rounded-lg hover:bg-purple-700"
              >
                Continue
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                disabled={isSubmitting}
                className={`mt-4 px-4 py-2 rounded ${isSubmitting ? "bg-gray-400" : "bg-green-600 hover:bg-purple-700"} text-white`}
              >
                {isSubmitting ? "Submitting..." : "Submit"}
              </button>
            )}
          </div>
        </div>
      </div >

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
            <h2 className="text-xl font-semibold mb-4 text-red-600">Purchase feature Subscription Plan</h2>
            <p className="mb-6 text-gray-700">
              Please purchase a plan to feature more properties and showcase your project in the top projects.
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
