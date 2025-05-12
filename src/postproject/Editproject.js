// import React, { useState, useEffect, useRef } from "react";
// import { IoIosInformationCircle } from "react-icons/io";
// import { Plus } from "lucide-react"; // Using Lucide Icons for delete button
// import { MdOutlineDriveFolderUpload } from "react-icons/md";
// import axios from "axios";
// import { Trash } from "@phosphor-icons/react";
// import { useHistory } from "react-router-dom";
// import { toast } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";
// import {
//   GoogleMap,
//   LoadScript,
//   Marker,
//   Autocomplete,
// } from "@react-google-maps/api";
// import { useParams } from "react-router-dom";

// const Editproject = () => {
//   // Define state for the form fields
//   const [projectName, setProjectName] = useState("");
//   const { _id } = useParams();
//   const [isFeatured, setIsFeatured] = useState(false);
//   const userId = sessionStorage.getItem("accessToken");
//   const user_type = sessionStorage.getItem("user_type");
//   const user_name = sessionStorage.getItem("user_name");
//   const Mobile_Number = sessionStorage.getItem("Mobile_Number");
//   const user_email = sessionStorage.getItem("user_email");
//   const [buildingType, setBuildingType] = useState("");
//   const [propertyType, setPropertyType] = useState("");
//   const [address, setAddress] = useState("");
//   const [city, setCity] = useState("");
//   const [state, setState] = useState("");
//   const [country, setCountry] = useState("");
//   const [zipCode, setZipCode] = useState("");
//   const [latitude, setLatitude] = useState("");
//   const [longitude, setLongitude] = useState("");
//   const autoCompleteRef = useRef(null);
//   const GOOGLE_MAPS_API_KEY = "AIzaSyCY4i1-nQFNVTSYetMw7aofzBRwGvCH_Ms";
//   const [totalProjectSize, setTotalProjectSize] = useState("");
//   const [averagePrice, setAveragePrice] = useState("");
//   const [configurations, setConfigurations] = useState("");
//   const [launchDate, setLaunchDate] = useState("");
//   const [possessionStart, setPossessionStart] = useState("");
//   const [constructionStatus, setConstructionStatus] = useState("");
//   const [reraId, setReraId] = useState("");
//   const [floorLivingDining, setFloorLivingDining] = useState("");
//   const [floorKitchenToilet, setFloorKitchenToilet] = useState("");
//   const [floorBedroom, setFloorBedroom] = useState("");
//   const [floorBalcony, setFloorBalcony] = useState("");
//   const [wallsLivingDining, setWallsLivingDining] = useState("");
//   const [wallServantRoom, setWallCeilingsServantRoom] = useState("");
//   const [wallsKitchenToilet, setWallsKitchenToilet] = useState("");
//   const [wallsServantRoom, setWallsServantRoom] = useState("");
//   const [ceiling, setCeiling] = useState("");
//   const [ceilingsServantRoom, setCeilingsServantRoom] = useState("");
//   const [countersKitchenToilet, setCountersKitchenToilet] = useState("");
//   const [fittingsKitchenToilet, setFittingsKitchenToilet] = useState("");
//   const [fittingsServantRoomToilet, setFittingsServantRoomToilet] =
//     useState("");
//   const [internalDoor, setInternalDoor] = useState("");
//   const [externalGlazing, setExternalGlazing] = useState("");
//   const [electrical, setElectrical] = useState("");
//   const [backup, setBackup] = useState("");
//   const [securitySystem, setSecuritySystem] = useState("");
//   const [description, setDescription] = useState("");
//   const [coverImage, setCoverImage] = useState("");
//   const [videoUrl, setVideoUrl] = useState("");
//   const [video, setVideo] = useState(null);
//   const [videoFile, setVideoFile] = useState(null);
//   const videoInputRef = useRef(null);
//   const [videoSource, setVideoSource] = useState("");
//   const [videoURL, setVideoURL] = useState("");
//   const [virtualTourLink, setVirtualTourLink] = useState("");
//   const history = useHistory();
//   const [mapCenter, setMapCenter] = useState({ lat: 18.5204, lng: 73.8567 });
//   const [amenitiesList, setAmenitiesList] = useState([]);
//   const calendarRef = useRef(null); // Reference to the input field
//   const possessionStartRef = useRef(null); // Reference for the Possession Starts input field

//   const handlePossessionStartChange = (e) => {
//     setPossessionStart(e.target.value);
//   };

//   const openPossessionStartCalendar = () => {
//     if (possessionStartRef.current) {
//       possessionStartRef.current.showPicker();
//     }
//   };

//   const handleDateChange = (e) => {
//     setLaunchDate(e.target.value);
//   };

//   const openCalendar = () => {
//     if (calendarRef.current) {
//       calendarRef.current.showPicker();
//     }
//   };

//   const steps = [
//     "Basic Info",
//     "Address",
//     "Project Details",
//     "Amenities",
//     "Photos / Videos",
//   ];
//   const [activeStep, setActiveStep] = useState(0);

//   const nextStep = () =>
//     setActiveStep((prev) => Math.min(prev + 1, steps.length - 1));
//   const prevStep = () => setActiveStep((prev) => Math.max(prev - 1, 0));

//   const buildingTypes = ["Residential", "Commercial"];
//   const propertyTypes = [
//     "Apartment",
//     "Plot",
//     "Villa",
//     "Builder Floor",
//     "Penthouse",
//     "Independent House",
//   ];

//   const [selectedAmenities, setSelectedAmenities] = useState([]);

//   const toggleAmenity = (id) => {
//     setSelectedAmenities((prev) => {
//       const updated = prev.includes(id)
//         ? prev.filter((item) => item !== id)
//         : [...prev, id];

//       console.log("Updated Selected Amenities:", updated); // Log the updated state
//       setIsModified(true); // Mark form as modified
//       return updated;
//     });
//   };

//   useEffect(() => {
//     const fetchAmenities = async () => {
//       try {
//         const response = await axios.post(
//           "http://13.127.244.70:4444/cust_api/get_amenities"
//         );
//         if (response.data.status === 1) {
//           setAmenitiesList(response.data.data);
//         } else {
//           console.error("Failed to fetch amenities");
//         }
//       } catch (error) {
//         console.error("Error fetching amenities:", error);
//       }
//     };

//     fetchAmenities();
//   }, []);

//   const [formData, setFormData] = useState({
//     step1: {},
//     step2: {},
//     step3: {},
//     step4: {},
//     // Add based on how many steps you have
//   });

//   const handleNext = () => {
//     // Example: Saving currentStepData into corresponding step
//     const updatedData = { ...formData };
//     updatedData[`step${activeStep + 1}`] = currentStepData;
//     setFormData(updatedData);

//     // Move to next step
//     nextStep();
//   };

//   const [currentStepData, setCurrentStepData] = useState({});

//   const [fileData, setFileData] = useState([]);

//   const handleDelete = (index) => {
//     const imageToDelete = imagesFromAPI[index];
//     if (imageToDelete?.id) {
//       setDeletedImageIds((prev) => [...prev, imageToDelete.id]); // track for backend
//     }

//     setImagesFromAPI((prev) => prev.filter((_, i) => i !== index));
//     setIsModified(true);
//   };

//   const imageInputRef = useRef(null);

//   const [images, setImages] = useState([]);

//   const imageInputRef2 = useRef(null);

// const handleImageUpload2 = (e) => {
//   const files = Array.from(e.target.files);
//   const maxSize = 10 * 1024 * 1024; // 10MB
//   const maxImages = 5;

//   let oversizeFound = false;
//   let oversizedFiles = [];
//   let newImages = [];
//   let newFiles = [];

//   for (let file of files) {
//     if (file.size > maxSize) {
//       oversizeFound = true;
//       oversizedFiles.push(file.name);
//     } else {
//       newImages.push(URL.createObjectURL(file));
//       newFiles.push(file);
//     }
//   }

//   if (oversizeFound) {
//     toast.error(
//       `The following images are larger than 10MB: ${oversizedFiles.join(", ")}`
//     );
//   }

//   if (newImages.length > maxImages) {
//     toast.error("You can only upload a maximum of 5 images.");
//     return;
//   }

//   // Clear previous images and set new ones
//   setImages([]); // Reset new images array
//   setImagesFromAPI([]); // Clear old images (if needed)
//   setImages([...newImages]); // Set the new images for preview
//   setFileData([...newFiles]); // Set the actual files for backend
//   setIsModified(true); // Mark as modified
//   e.target.value = "";
// };


//   const handleVideoUpload = (e) => {
//     const file = e.target.files[0];
//     const maxSize = 50 * 1024 * 1024; // 50MB

//     if (file && file.size > maxSize) {
//       toast.error("Video size must be less than 50MB");
//       return;
//     }

//     const objectURL = URL.createObjectURL(file); // ✅ safe to create now
//     setVideo(null);
//     setVideoFromAPI(objectURL);
//     setIsModified(true);

//     if (file.size > maxSize) {
//       toast.error(
//         "Video file is larger than 10MB. Please upload a smaller file."
//       );
//       return;
//     }

//     if (video) {
//       toast.error("You can only upload one video.");
//       return;
//     }

//     setVideo(null);
//     setVideoFile(file);
//   };

//   const handleVideoDelete = () => {
//     setVideo(null);
//     setVideoFromAPI(null);
//     setIsModified(true);
//   };

//   const handelCoverImageDelete = () => {
//     setCoverImageFromAPI(null);
//     setCoverImage(null);
//     setIsModified(true);
//   };

//   const handlePlanImageUpload = (e, index) => {
//     const file = e.target.files[0];
//     if (file) {
//       if (file.size > 10 * 1024 * 1024) {
//         toast.error("Image size should be under 10MB");
//         return;
//       }
//       const updatedProjects = [...projects];
//       updatedProjects[index].image = file;
//       setProjects(updatedProjects);
//     }
//   };

//   const handleProjectChange = (index, key, value) => {
//     const updatedProjects = [...projects];
//     updatedProjects[index][key] = value;
//     setProjects(updatedProjects);
//   };

//   const [projects, setProjects] = useState([
//     {
//       price: "",
//       bhk: "",
//       area: "",
//       areaIn: "",
//       areaType: "",
//       image: "",
//     },
//   ]);

//   // 2. Handle Add New Empty Property
//   const handleAdd = () => {
//     console.log("Projects:", projects);

//     // Check if all fields are filled for each project
//     const isValid = projects.every(
//       (project) =>
//         project.price &&
//         project.bhk &&
//         project.area &&
//         project.areaIn &&
//         project.areaType &&
//         project.image
//     );

//     if (!isValid) {
//       toast.error("Please fill all fields before adding a new unit!");
//       return;
//     }

//     // If all projects are valid, add a new empty project
//     setProjects((prev) => [
//       ...prev,
//       {
//         price: "",
//         bhk: "",
//         area: "",
//         areaIn: "",
//         areaType: "",
//         image: "",
//       },
//     ]);
//   };

//   const handleRemove = (index) => {
//     setProjects(projects.filter((_, i) => i !== index));
//   };

//   const handlePlaceChanged = () => {
//     const place = autoCompleteRef.current.getPlace();
//     if (!place.geometry) return;

//     const lat = place.geometry.location.lat();
//     const lng = place.geometry.location.lng();
//     setMapCenter({ lat, lng });
//     setLatitude(lat); // Save latitude
//     setLongitude(lng); // Save longitude

//     setAddress(place.formatted_address || "");

//     const addressComponents = place.address_components;
//     for (let comp of addressComponents) {
//       const types = comp.types;
//       if (types.includes("country")) setCountry(comp.long_name);
//       if (types.includes("administrative_area_level_1"))
//         setState(comp.long_name);
//       if (types.includes("locality")) setCity(comp.long_name);
//       if (types.includes("postal_code")) setZipCode(comp.long_name);
//     }
//   };

//   //started to the edit project

//   const [coverImageFromAPI, setCoverImageFromAPI] = useState(null);
//   const [videoFromAPI, setVideoFromAPI] = useState(null);
//   const [imagesFromAPI, setImagesFromAPI] = useState([]);
//   // const [virtualTourLink, setVirtualTourLink] = useState('no');
//   const [deletedImageIds, setDeletedImageIds] = useState([]);
//   useEffect(() => {
//     const fetchProjectDetails = async () => {
//       try {
//         const res = await axios.post(
//           `${process.env.REACT_APP_API_URL}/cust_api/get_project_details`,
//           { project_id: _id }
//         );

//         const data = res.data.data.project_details;

//         setFormData({
//           project_name: data.project_name,
//           mark_as_featured: data.mark_as_featured,
//           building_type: data.building_type,
//           project_type: data.project_type,
//           address: data.address,
//           city_name: data.city_name,
//           country: data.country,
//           state: data.state,
//           zip_code: data.zip_code,
//           connect_to_name: data.connect_to_name,
//           connect_to_no: data.connect_to_no,
//           connect_to_email: data.connect_to_email,
//           total_project_size: data.total_project_size,
//           average_project_price: data.average_project_price,
//           congfigurations: data.congfigurations,
//           launch_date: data.launch_date,
//           possession_start: data.possession_start,
//           construction_status: data.construction_status,
//           rera_id: data.rera_id,
//           project_description: data.project_description,
//           video_url: data.video_url,
//           video_url_type: data.video_url_type,
//           floor_living_dining: data.floor_living_dining,
//           floor_kitchen_toilet: data.floor_kitchen_toilet,
//           floor_bedroom: data.floor_bedroom,
//           floor_balcony: data.floor_balcony,
//           walls_living_dining: data.walls_living_dining,
//           walls_kitchen_toilet: data.walls_kitchen_toilet,
//           walls_servant_room: data.walls_servant_room,
//           ceiling: data.ceiling,
//           ceilings_servant_room: data.ceilings_servant_room,
//           counters_kitchen_toilet: data.counters_kitchen_toilet,
//           fittings_fixtures_kitchen_toilet:
//             data.fittings_fixtures_kitchen_toilet,
//           fittings_fixtures_servant_room_toilet:
//             data.fittings_fixtures_servant_room_toilet,
//           door_window_internal_door: data.door_window_internal_door,
//           door_window_external_glazing: data.door_window_external_glazing,
//           electrical: data.electrical,
//           backup: data.backup,
//           security_system: data.security_system,
//           project_description: data.project_description,
//           // cover_image: data.cover_image,
//         });

//         setProjects(res.data.data.project_properties);
//         setBuildingType(data.building_type);
//         setPropertyType(data.project_type); // assuming you mapped it to project_type

//         console.log("Fetched Amenities:", data.amenities);

//         if (data.amenities && typeof data.amenities === "string") {
//           const amenityIds = data.amenities.split(","); // Convert string to array
//           setSelectedAmenities(amenityIds); // Set selected amenities
//         }

//         setCoverImageFromAPI(data.cover_image); // store as blob URL if needed
//         setVideoFromAPI(data.property_video);
//         setImagesFromAPI(res.data.data.project_images); // array of image URLs
//         setVirtualTourLink(data.virtual_tour === true ? "yes" : "no");
//       } catch (error) {
//         console.error("Error fetching project details", error);
//       }
//     };

//     fetchProjectDetails();
//   }, [_id]);

//   console.log("Selected Amenities:", selectedAmenities);

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prevData) => ({
//       ...prevData,
//       [name]: value,
//     }));
//   };

//   //update/edit project

//   const [isModified, setIsModified] = useState(false);

//   const handleEditProject = async (e) => {
//     e.preventDefault();

//     try {
//       const form = new FormData();
//       form.append("project_id", _id);

//       formData.amenities = selectedAmenities.join(",");

//       //cover_image
//       if (coverImage) {
//         form.append("cover_image", coverImage);
//       } else if (coverImageFromAPI === null) {
//         // If cover image was deleted and not replaced
//         form.append("cover_image", ""); // backend should treat this as delete
//       }

//       //property video
//       if (video) {
//         form.append("property_video", video);
//       } else if (videoFromAPI === null) {
//         // Indicates the video was deleted and not replaced
//         form.append("property_video", "");
//       }

//       // for multiple images

//       // append new uploaded image files
//       fileData.forEach((file) => {
//         formData.append("new_images[]", file);
//       });

//       // append deleted old image IDs if needed
//       deletedImageIds.forEach((id) => {
//         formData.append("deleted_images[]", id); // backend must accept this
//       });

//       const fields = [
//         "project_name",
//         "mark_as_featured",
//         "address",
//         "country",
//         "state",
//         "city_name",
//         "zip_code",
//         "latitude",
//         "longitude",
//         "total_project_size",
//         "average_project_price",
//         "congfigurations",
//         "launch_date",
//         "possession_start",
//         "construction_status",
//         "rera_id",
//         "floor_living_dining",
//         "floor_kitchen_toilet",
//         "floor_bedroom",
//         "floor_balcony",
//         "walls_living_dining",
//         "walls_kitchen_toilet",
//         "walls_servant_room",
//         "ceiling",
//         "ceilings_servant_room",
//         "counters_kitchen_toilet",
//         "fittings_fixtures_kitchen_toilet",
//         "fittings_fixtures_servant_room_toilet",
//         "door_window_internal_door",
//         "door_window_external_glazing",
//         "electrical",
//         "backup",
//         "security_system",
//         "project_description",
//         "amenities",
//         "cover_image",
//         "property_video",
//         "video_url_type",
//         "video_url",
//         "available_status",
//         "flat_name",
//         "near_landmark",
//       ];

//       fields.forEach((field) => {
//         if (
//           formData[field] !== undefined &&
//           formData[field] !== null &&
//           formData[field] !== ""
//         ) {
//           form.append(field, formData[field]);
//         }
//       });

//       const res = await axios.post(
//         "http://13.127.244.70:4444/cust_api/edit_project",
//         form
//       );

//       if (res.data?.status === 1) {
//         toast.success("Project updated successfully");
//         setActiveStep(activeStep + 1);
//         setIsModified(false);
//       } else {
//         toast.error("Update failed");
//       }
//     } catch (err) {
//       toast.error("Error updating project");
//       console.error(err);
//     }
//   };

//   return (
//     <>
//       <div className="min-h-screen bg-white flex flex-col items-center">
//         {/* Navbar */}
//         <nav className="hidden md:flex w-full bg-gray-200 text-black p-4 justify-center items-center">
//           <h1 className="text-xl">Add New Project</h1>
//         </nav>

//         {/* Stepper Navigation */}
//         <div className="flex justify-center space-x-4 p-3 bg-white">
//           {steps.map((step, index) => (
//             <button
//               key={index}
//               className={`px-4 py-3 rounded-full text-sm font-medium transition ${
//                 activeStep === index
//                   ? "bg-gray-200 text-purple-600"
//                   : "text-gray-600 "
//               }`}
//               onClick={() => setActiveStep(index)}
//             >
//               {index + 1}. {step}
//             </button>
//           ))}
//         </div>

//         {/* Form Card */}
//         <div className="bg-white  p-6 w-full max-w-full">
//           {/* <h2 className="text-lg font-semibold text-gray-900 mb-4">
//             {steps[activeStep]}
//           </h2> */}

//           {/* Render Step Content */}
//           {activeStep === 0 && (
//             <div className="max-w-3xl mx-auto rounded-xl border border-gray-300 p-3 mb-20">
//               <h2 className="text-xl font-semibold text-gray-800 mb-4">
//                 Basic Details
//               </h2>

//               {/* Project Name */}
//               <div className="mb-4">
//                 <label className="block text-gray-700 font-medium mb-1">
//                   Project Name
//                 </label>
//                 <input
//                   type="text"
//                   placeholder="Enter Name"
//                   value={formData.project_name || ""}
//                   onChange={(e) => {
//                     setFormData({ ...formData, project_name: e.target.value });
//                     setIsModified(true);
//                   }}
//                   className="w-full border rounded-md p-3 text-gray-700 focus:ring-2 focus:ring-purple-500 outline-none"
//                 />
//               </div>

//               {/* Featured Checkbox */}
//               <div className="flex items-center mb-4">
//                 <input
//                   type="checkbox"
//                   id="featured"
//                   className="mr-2 mb-2"
//                   checked={formData.mark_as_featured || false}
//                   onChange={(e) => {
//                     setFormData({
//                       ...formData,
//                       mark_as_featured: e.target.checked,
//                     });
//                     setIsModified(true);
//                   }}
//                 />
//                 <label
//                   htmlFor="featured"
//                   className="text-gray-700 flex items-center"
//                 >
//                   Showcase Your Project in the Top Projects
//                   <IoIosInformationCircle className="text-yellow-500 ml-1 cursor-pointer text-lg" />
//                 </label>
//               </div>

//               {/* Building Type */}
//               <div className="mb-4">
//                 <label className="block text-gray-700 font-medium mb-1">
//                   Building Type
//                 </label>
//                 <div className="flex flex-wrap gap-3">
//                   {buildingTypes.map((type) => (
//                     <button
//                       key={type}
//                       disabled={!!buildingType}
//                       onClick={() => {
//                         if (!buildingType) {
//                           setBuildingType(type);
//                           setFormData({ ...formData, building_type: type });
//                         }
//                       }}
//                       className={`px-4 py-2 rounded-full border transition
//               ${
//                 buildingType === type
//                   ? "bg-purple-100 text-purple-700 border-purple-500"
//                   : "border-gray-300 text-gray-600"
//               }
//               ${
//                 buildingType && buildingType !== type
//                   ? "opacity-50 cursor-not-allowed"
//                   : "hover:bg-gray-100"
//               }
//             `}
//                     >
//                       {type}
//                     </button>
//                   ))}
//                 </div>
//               </div>

//               {/* Property Type */}
//               <div className="mb-4">
//                 <label className="block text-gray-700 font-medium mb-1">
//                   Project Type
//                 </label>
//                 <div className="flex flex-wrap gap-1">
//                   {propertyTypes.map((type) => (
//                     <button
//                       key={type}
//                       disabled={!!propertyType}
//                       onClick={() => {
//                         if (!propertyType) {
//                           setPropertyType(type);
//                           setFormData({ ...formData, project_type: type });
//                         }
//                       }}
//                       className={`px-4 py-2 rounded-full border transition
//               ${
//                 propertyType === type
//                   ? "bg-purple-100 text-purple-700 border-purple-500"
//                   : "border-gray-300 text-gray-600"
//               }
//               ${
//                 propertyType && propertyType !== type
//                   ? "opacity-50 cursor-not-allowed"
//                   : "hover:bg-gray-100"
//               }
//             `}
//                     >
//                       {type}
//                     </button>
//                   ))}
//                 </div>
//               </div>
//             </div>
//           )}

//           {activeStep === 1 && (
//             <div className="max-w-5xl mx-auto bg-white rounded-xl mb-32">
//               <h2 className="text-2xl text-gray-900">Project Address</h2>
//               <p className="text-gray-500 mt-1">
//                 Place the listing pin on the map
//               </p>

//               <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
//                 <div className="w-full h-80 rounded-lg overflow-hidden bg-gray-200">
//                   <LoadScript
//                     googleMapsApiKey={GOOGLE_MAPS_API_KEY}
//                     libraries={["places"]}
//                   >
//                     <GoogleMap
//                       mapContainerStyle={{ width: "100%", height: "100%" }}
//                       center={{
//                         lat: parseFloat(formData.latitude) || 18.5204,
//                         lng: parseFloat(formData.longitude) || 73.8567,
//                       }}
//                       zoom={14}
//                     >
//                       <Marker
//                         position={{
//                           lat: parseFloat(formData.latitude) || 18.5204,
//                           lng: parseFloat(formData.longitude) || 73.8567,
//                         }}
//                       />
//                     </GoogleMap>
//                   </LoadScript>
//                 </div>

//                 <div className="grid grid-cols-2 gap-4">
//                   <div className="col-span-2">
//                     <label className="text-gray-700 font-medium">Address</label>
//                     <LoadScript
//                       googleMapsApiKey={GOOGLE_MAPS_API_KEY}
//                       libraries={["places"]}
//                     >
//                       <Autocomplete
//                         onLoad={(ac) => (autoCompleteRef.current = ac)}
//                         onPlaceChanged={handlePlaceChanged}
//                       >
//                         <input
//                           type="text"
//                           value={formData.address || ""}
//                           onChange={(e) => {
//                             setFormData((prev) => ({
//                               ...prev,
//                               address: e.target.value,
//                             }));
//                             setIsModified(true);
//                           }}
//                           className="w-full border rounded-md p-3 text-gray-700 focus:ring-2 focus:ring-purple-500 outline-none"
//                         />
//                       </Autocomplete>
//                     </LoadScript>
//                   </div>

//                   <div>
//                     <label className="text-gray-700 font-medium">Country</label>
//                     <select
//                       value={formData.country || ""}
//                       onChange={(e) => {
//                         setFormData((prev) => ({
//                           ...prev,
//                           country: e.target.value,
//                         }));
//                         setIsModified(true);
//                       }}
//                       className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
//                     >
//                       <option value="">Select Country</option>
//                       <option value="India">India</option>
//                       <option value="USA">USA</option>
//                     </select>
//                   </div>

//                   <div>
//                     <label className="text-gray-700 font-medium">State</label>
//                     <select
//                       name="state"
//                       value={formData.state || ""}
//                       onChange={(e) => {
//                         setFormData((prev) => ({
//                           ...prev,
//                           state: e.target.value,
//                         }));
//                         setIsModified(true);
//                       }}
//                       className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
//                     >
//                       <option value="">Select State</option>
//                       <option value="Andhra Pradesh">Andhra Pradesh</option>
//                       <option value="Arunachal Pradesh">
//                         Arunachal Pradesh
//                       </option>
//                       <option value="Assam">Assam</option>
//                       <option value="Bihar">Bihar</option>
//                       <option value="Chhattisgarh">Chhattisgarh</option>
//                       <option value="Goa">Goa</option>
//                       <option value="Gujarat">Gujarat</option>
//                       <option value="Haryana">Haryana</option>
//                       <option value="Himachal Pradesh">Himachal Pradesh</option>
//                       <option value="Jharkhand">Jharkhand</option>
//                       <option value="Karnataka">Karnataka</option>
//                       <option value="Kerala">Kerala</option>
//                       <option value="Madhya Pradesh">Madhya Pradesh</option>
//                       <option value="Maharashtra">Maharashtra</option>
//                       <option value="Manipur">Manipur</option>
//                       <option value="Meghalaya">Meghalaya</option>
//                       <option value="Mizoram">Mizoram</option>
//                       <option value="Nagaland">Nagaland</option>
//                       <option value="Odisha">Odisha</option>
//                       <option value="Punjab">Punjab</option>
//                       <option value="Rajasthan">Rajasthan</option>
//                       <option value="Sikkim">Sikkim</option>
//                       <option value="Tamil Nadu">Tamil Nadu</option>
//                       <option value="Telangana">Telangana</option>
//                       <option value="Tripura">Tripura</option>
//                       <option value="Uttar Pradesh">Uttar Pradesh</option>
//                       <option value="Uttarakhand">Uttarakhand</option>
//                       <option value="West Bengal">West Bengal</option>
//                       <option value="Delhi">Delhi</option>
//                       <option value="Jammu and Kashmir">
//                         Jammu and Kashmir
//                       </option>
//                       <option value="Ladakh">Ladakh</option>
//                     </select>
//                   </div>

//                   <div>
//                     <label className="text-gray-700 font-medium">City</label>
//                     <input
//                       type="text"
//                       value={formData.city_name || ""}
//                       onChange={(e) => {
//                         setFormData((prev) => ({
//                           ...prev,
//                           city_name: e.target.value,
//                         }));
//                         setIsModified(true);
//                       }}
//                       placeholder="Enter City"
//                       className="w-full border rounded-md p-3 text-gray-700 focus:ring-2 focus:ring-purple-500 outline-none"
//                     />
//                   </div>

//                   <div>
//                     <label className="text-gray-700 font-medium">Zip</label>
//                     <input
//                       type="text"
//                       placeholder="Zip Code"
//                       value={formData.zip_code || ""}
//                       onChange={(e) => {
//                         setFormData((prev) => ({
//                           ...prev,
//                           zip_code: e.target.value,
//                         }));
//                         setIsModified(true);
//                       }}
//                       className="w-full border rounded-md p-3 text-gray-700 focus:ring-2 focus:ring-purple-500 outline-none"
//                     />
//                   </div>
//                 </div>
//               </div>
//             </div>
//           )}

//           {activeStep === 2 && (
//             <>
//               <div className="max-w-7xl mx-auto bg-white rounded-xl border p-3 mb-3">
//                 <div className="mb-6">
//                   <h2 className="text-2xl font-semibold text-gray-900">
//                     Project Details
//                   </h2>
//                   <p className="text-gray-500">
//                     Enter and manage essential information related to your
//                     property project.
//                   </p>
//                 </div>

//                 {projects &&
//                   projects.map((project, index) => (
//                     <div
//                       key={index}
//                       className="grid grid-cols-6 gap-4 items-start mt-4 p-4  rounded-lg"
//                     >
//                       {/* Property Price */}
//                       <div className="w-full">
//                         <label className="block text-sm font-medium text-gray-700 mb-0">
//                           Property Price
//                         </label>
//                         <input
//                           type="text"
//                           value={projects[index].price}
//                           onChange={(e) =>
//                             handleProjectChange(index, "price", e.target.value)
//                           }
//                           placeholder="Rs."
//                           className="border p-2 mt-1 rounded-md w-full text-gray-700 focus:ring-2 focus:ring-purple-500 outline-none"
//                         />
//                         <div className="flex items-center p-1 mt-4 space-x-1 bg-pink-100 rounded-lg">
//                           <span className="text-purple-500">✨</span>
//                           <div>
//                             <p className="font-semibold text-gray-800">
//                               {project.price}
//                             </p>
//                             <p className="text-sm text-gray-600">
//                               Suggested price for your area
//                             </p>
//                           </div>
//                         </div>
//                       </div>

//                       {/* BHK */}
//                       <div className="w-full">
//                         <label className="block text-sm font-medium text-gray-700 mb-1">
//                           BHK
//                         </label>
//                         <select
//                           value={project.bhk}
//                           onChange={(e) => {
//                             const updatedProjects = [...projects];
//                             updatedProjects[index].bhk = e.target.value;
//                             setProjects(updatedProjects);
//                           }}
//                           className="border p-2 mt-1 rounded-md w-full text-gray-700 focus:ring-2 focus:ring-purple-500 outline-none"
//                         >
//                           <option value="">Select BHK Type</option>
//                           {[1, 1.5, 2, 2.5, 3, 3.5, 4, 5, 6].map((num) => (
//                             <option
//                               key={num}
//                               value={num}
//                               selected={num === Number(project.bhk)}
//                             >
//                               {num}
//                             </option>
//                           ))}
//                           <option value="6+" selected={project.bhk === "6+"}>
//                             6+
//                           </option>
//                         </select>
//                       </div>

//                       {/* Area */}
//                       <div className="w-full">
//                         <label className="block text-sm font-medium text-gray-700 mb-1">
//                           Area
//                         </label>
//                         <input
//                           type="text"
//                           placeholder="Enter Area"
//                           value={project.area}
//                           onChange={(e) => {
//                             const updatedProjects = [...projects];
//                             updatedProjects[index].area = e.target.value;
//                             setProjects(updatedProjects);
//                           }}
//                           className="border p-2 mt-1 rounded-md w-full text-gray-700 focus:ring-2 focus:ring-purple-500 outline-none"
//                         />
//                       </div>

//                       {/* Area In */}
//                       <div className="w-full">
//                         <label className="block text-sm font-medium text-gray-700 mb-1">
//                           Area In
//                         </label>
//                         <select
//                           value={project.areaIn}
//                           onChange={(e) => {
//                             const updatedProjects = [...projects];
//                             if (updatedProjects[index]) {
//                               updatedProjects[index].areaIn = e.target.value;
//                               console.log(
//                                 "Updated project at index:",
//                                 updatedProjects[index]
//                               );
//                             } else {
//                               console.error("Index out of bounds:", index);
//                             }
//                             setProjects(updatedProjects);
//                           }}
//                           className="border p-2 mt-1 rounded-md w-full text-gray-700 focus:ring-2 focus:ring-purple-500 outline-none"
//                         >
//                           <option value="">Select Area In</option>
//                           <option value="Sq Ft">Sq.Ft</option>
//                           <option value="Sq Yd">Sq Yd</option>
//                           <option value="Acre">Acre</option>
//                           <option value="Sq M">Sq M</option>
//                         </select>
//                       </div>

//                       {/* Area Type */}
//                       <div className="w-full">
//                         <label className="block text-sm font-medium text-gray-700 mb-1">
//                           Area Type
//                         </label>
//                         <select
//                           value={project.areaType}
//                           onChange={(e) => {
//                             const updatedProjects = [...projects];
//                             updatedProjects[index].areaType = e.target.value;
//                             setProjects(updatedProjects);
//                           }}
//                           className="border p-2 mt-1 rounded-md w-full text-gray-700 focus:ring-2 focus:ring-purple-500 outline-none"
//                         >
//                           <option value="">Select Area Type</option>
//                           <option value="Carpet Area">Carpet Area</option>
//                           <option value="Built-up Area">Built-up Area</option>
//                           <option value="Saleable Area">Saleable Area</option>
//                           <option value="Plot Area">Plot Area</option>
//                         </select>
//                       </div>

//                       {/* Image and Delete Button Container */}
//                       <div className="flex items-center gap-4">
//                         {/* Upload Image */}
//                         <div className="relative w-28 h-16">
//                           {project.image ? (
//                             <div className="relative w-full h-full">
//                               <img
//                                 src={
//                                   typeof project.image === "string"
//                                     ? project.image
//                                     : URL.createObjectURL(project.image)
//                                 }
//                                 alt="Property"
//                                 className="w-20 h-full rounded-md object-cover"
//                               />
//                               <button
//                                 className="absolute -top-2 right-4 bg-black text-white rounded-full p-1 w-5 h-5 flex items-center justify-center z-10"
//                                 onClick={() => {
//                                   const updatedProjects = [...projects];
//                                   updatedProjects[index].image = null;
//                                   setProjects(updatedProjects);
//                                 }}
//                               >
//                                 <Trash size={12} />
//                               </button>
//                             </div>
//                           ) : (
//                             <>
//                               <button
//                                 className="bg-black text-white py-2 text-sm mt-4 rounded-md w-36 text-nowrap"
//                                 onClick={() =>
//                                   document
//                                     .getElementById(`fileInput-${index}`)
//                                     .click()
//                                 }
//                               >
//                                 + Upload Plan Photo
//                               </button>
//                               <input
//                                 id={`fileInput-${index}`}
//                                 type="file"
//                                 accept="image/*"
//                                 onChange={(e) =>
//                                   handlePlanImageUpload(e, index)
//                                 }
//                                 className="hidden"
//                               />
//                             </>
//                           )}
//                         </div>

//                         {/* Delete Button (placed at the end) */}
//                         {projects.length > 1 && (
//                           <button
//                             className="text-red-500 ml-auto mt-4"
//                             onClick={() => handleRemove(index)}
//                           >
//                             <Trash size={20} />
//                           </button>
//                         )}
//                       </div>
//                     </div>
//                   ))}

//                 {/* Add Button */}
//                 <div className="mt-4 flex justify-end">
//                   <button
//                     className="flex items-center gap-2 border px-4 py-2 rounded-lg text-purple-600"
//                     onClick={handleAdd}
//                   >
//                     <Plus size={16} /> Add
//                   </button>
//                 </div>
//               </div>

//               <div className="max-w-7xl mx-auto bg-white rounded-xl p-3 border mb-3">
//                 {/* Header Section */}
//                 <div className="mb-6">
//                   <h2 className="text-2xl font-semibold text-gray-900">
//                     More Details
//                   </h2>
//                   <p className="text-gray-500">
//                     Comprehensive overview covering scale, financials, features,
//                     timeline, and compliance of the project
//                   </p>
//                 </div>

//                 {/* Form Grid */}
//                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//                   {/* Total Project Size / Total Unit */}
//                   <div>
//                     <label className="block text-gray-700 font-medium mb-2">
//                       Total Project Size / Total Unit
//                     </label>
//                     <input
//                       type="text"
//                       value={formData.total_project_size}
//                       onChange={(e) => {
//                         handleInputChange(e);
//                         setIsModified(true);
//                       }}
//                       name="total_project_size"
//                       className="w-full border rounded-md p-3 text-gray-700 focus:ring-2 focus:ring-purple-500 outline-none"
//                     />
//                   </div>

//                   {/* Avg. Project Price */}
//                   <div>
//                     <label className="block text-gray-700 font-medium mb-2">
//                       Avg. Project Price
//                     </label>
//                     <input
//                       type="text"
//                       value={formData.average_project_price}
//                       onChange={(e) => {
//                         handleInputChange(e);
//                         setIsModified(true);
//                       }}
//                       name="average_project_price"
//                       className="w-full border rounded-md p-3 text-gray-700 focus:ring-2 focus:ring-purple-500 outline-none"
//                     />
//                   </div>

//                   {/* Configurations */}
//                   <div>
//                     <label className="block text-gray-700 font-medium mb-2">
//                       Configurations
//                     </label>
//                     <input
//                       type="text"
//                       value={formData.congfigurations} // Correct field name
//                       onChange={(e) => {
//                         handleInputChange(e);
//                         setIsModified(true);
//                       }}
//                       name="congfigurations" // Correct name to match field
//                       className="w-full border rounded-md p-3 text-gray-700 focus:ring-2 focus:ring-purple-500 outline-none"
//                     />
//                   </div>

//                   {/* Launch Date */}
//                   <div className="relative">
//                     <label className="block text-gray-700 font-medium mb-2">
//                       Launch Date
//                     </label>
//                     <input
//                       ref={calendarRef}
//                       type="date"
//                       value={formData.launch_date}
//                       onChange={(e) => {
//                         handleDateChange(e);
//                         setIsModified(true);
//                       }}
//                       className="w-full border rounded-md p-3 text-gray-700 focus:ring-2 focus:ring-purple-500 outline-none"
//                     />
//                     <span
//                       className="absolute top-11 right-4 text-purple-600 cursor-pointer"
//                       onClick={openCalendar}
//                     >
//                       📅
//                     </span>
//                   </div>

//                   {/* Possession Starts */}
//                   <div className="relative">
//                     <label className="block text-gray-700 font-medium mb-2">
//                       Possession Starts
//                     </label>
//                     <input
//                       ref={possessionStartRef}
//                       type="date"
//                       value={formData.possession_start}
//                       onChange={(e) => {
//                         handlePossessionStartChange(e);
//                         setIsModified(true);
//                       }}
//                       className="w-full border rounded-md p-3 text-gray-700 focus:ring-2 focus:ring-purple-500 outline-none"
//                     />
//                     <span
//                       className="absolute top-11 right-4 text-purple-600 cursor-pointer"
//                       onClick={openPossessionStartCalendar}
//                     >
//                       📅
//                     </span>
//                   </div>

//                   {/* Construction Status */}
//                   <div>
//                     <label className="block text-gray-700 font-medium mb-2">
//                       Construction Status
//                     </label>
//                     <select
//                       value={formData.construction_status}
//                       onChange={(e) => {
//                         handleInputChange(e);
//                         setIsModified(true);
//                       }}
//                       name="construction_status"
//                       className="w-full border rounded-md p-3 text-gray-700 focus:ring-2 focus:ring-purple-500 outline-none"
//                     >
//                       <option value="">Select Status</option>
//                       <option value="Completed">Completed</option>
//                       <option value="Ongoing">Ongoing</option>
//                     </select>
//                   </div>

//                   {/* RERA ID */}
//                   <div className="col-span-1 md:col-span-2 lg:col-span-3">
//                     <label className="block text-gray-700 font-medium mb-2">
//                       RERA ID
//                     </label>
//                     <input
//                       type="text"
//                       value={formData.rera_id}
//                       onChange={(e) => {
//                         handleInputChange(e);
//                         setIsModified(true);
//                       }}
//                       name="rera_id"
//                       className="w-full border rounded-md p-3 text-gray-700 focus:ring-2 focus:ring-purple-500 outline-none"
//                     />
//                   </div>
//                 </div>
//               </div>

//               <div className="max-w-7xl mx-auto bg-white rounded-xl p-3 border mb-3">
//                 {/* Header Section */}
//                 <div className="mb-6">
//                   <h2 className="text-2xl font-semibold text-gray-900">
//                     Floor
//                   </h2>
//                   <p className="text-gray-500">
//                     Detailed layout insights focusing on spatial arrangement and
//                     interior specifications.
//                   </p>
//                 </div>

//                 {/* Form Grid */}
//                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//                   {/* Living/Dining */}
//                   <div>
//                     <label className="block text-gray-700 font-medium mb-2">
//                       Living/Dining
//                     </label>
//                     <input
//                       type="text"
//                       value={formData.floor_living_dining}
//                       onChange={(e) => {
//                         handleInputChange(e);
//                         setIsModified(true);
//                       }}
//                       name="floor_living_dining"
//                       className="w-full border rounded-md p-3 text-gray-700 focus:ring-2 focus:ring-purple-500 outline-none"
//                     />
//                   </div>

//                   {/* Kitchen / Toilets */}
//                   <div>
//                     <label className="block text-gray-700 font-medium mb-2">
//                       Kitchen / Toilets
//                     </label>
//                     <input
//                       type="text"
//                       value={formData.floor_kitchen_toilet}
//                       onChange={(e) => {
//                         handleInputChange(e);
//                         setIsModified(true);
//                       }}
//                       name="floor_kitchen_toilet"
//                       className="w-full border rounded-md p-3 text-gray-700 focus:ring-2 focus:ring-purple-500 outline-none"
//                     />
//                   </div>

//                   {/* Bedroom */}
//                   <div>
//                     <label className="block text-gray-700 font-medium mb-2">
//                       Bedroom
//                     </label>
//                     <input
//                       type="text"
//                       value={formData.floor_bedroom}
//                       onChange={(e) => {
//                         handleInputChange(e);
//                         setIsModified(true);
//                       }}
//                       name="floor_bedroom"
//                       className="w-full border rounded-md p-3 text-gray-700 focus:ring-2 focus:ring-purple-500 outline-none"
//                     />
//                   </div>

//                   {/* Balcony (Spans full width in small screens) */}
//                   <div className="col-span-1 md:col-span-2 lg:col-span-3">
//                     <label className="block text-gray-700 font-medium mb-2">
//                       Balcony
//                     </label>
//                     <input
//                       type="text"
//                       value={formData.floor_balcony}
//                       onChange={(e) => {
//                         handleInputChange(e);
//                         setIsModified(true);
//                       }}
//                       name="floor_balcony"
//                       className="w-full border rounded-md p-3 text-gray-700 focus:ring-2 focus:ring-purple-500 outline-none"
//                     />
//                   </div>
//                 </div>
//               </div>

//               <div className="max-w-7xl mx-auto bg-white rounded-xl p-3 border mb-3">
//                 {/* Header Section */}
//                 <div className="mb-6">
//                   <h2 className="text-2xl font-semibold text-gray-900">
//                     Walls
//                   </h2>
//                   <p className="text-gray-500">
//                     Overview of surface finishes and treatments enhancing the
//                     interior aesthetics.
//                   </p>
//                 </div>

//                 {/* Form Grid */}
//                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//                   {/* Living/Dining */}
//                   <div>
//                     <label className="block text-gray-700 font-medium mb-2">
//                       Living/Dining
//                     </label>
//                     <input
//                       type="text"
//                       value={formData.walls_living_dining}
//                       onChange={(e) => {
//                         handleInputChange(e);
//                         setIsModified(true);
//                       }}
//                       name="walls_living_dining"
//                       className="w-full border rounded-md p-3 text-gray-700 focus:ring-2 focus:ring-purple-500 outline-none"
//                     />
//                   </div>

//                   {/* Kitchen / Toilets */}
//                   <div>
//                     <label className="block text-gray-700 font-medium mb-2">
//                       Kitchen / Toilets
//                     </label>
//                     <input
//                       type="text"
//                       value={formData.walls_kitchen_toilet}
//                       onChange={(e) => {
//                         handleInputChange(e);
//                         setIsModified(true);
//                       }}
//                       name="walls_kitchen_toilet"
//                       className="w-full border rounded-md p-3 text-gray-700 focus:ring-2 focus:ring-purple-500 outline-none"
//                     />
//                   </div>

//                   {/* Servant Room */}
//                   <div>
//                     <label className="block text-gray-700 font-medium mb-2">
//                       Servant Room
//                     </label>
//                     <input
//                       type="text"
//                       value={formData.walls_servant_room}
//                       onChange={(e) => {
//                         handleInputChange(e);
//                         setIsModified(true);
//                       }}
//                       name="walls_servant_room"
//                       className="w-full border rounded-md p-3 text-gray-700 focus:ring-2 focus:ring-purple-500 outline-none"
//                     />
//                   </div>
//                 </div>
//               </div>

//               <div className="max-w-7xl mx-auto bg-white rounded-xl p-3 border mb-3">
//                 {/* Header Section */}
//                 <div className="mb-6">
//                   <h2 className="text-2xl font-semibold text-gray-900">
//                     Ceilings
//                   </h2>
//                   <p className="text-gray-500">
//                     Details of overhead finishes contributing to overall
//                     interior ambiance.
//                   </p>
//                 </div>

//                 {/* Form Grid */}
//                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//                   {/* Ceilings */}
//                   <div>
//                     <label className="block text-gray-700 font-medium mb-2">
//                       Ceilings
//                     </label>
//                     <input
//                       type="text"
//                       value={formData.ceiling}
//                       onChange={(e) => {
//                         handleInputChange(e);
//                         setIsModified(true);
//                       }}
//                       name="ceiling"
//                       className="w-full border rounded-md p-3 text-gray-700 focus:ring-2 focus:ring-purple-500 outline-none"
//                     />
//                   </div>

//                   {/* Servant Room */}
//                   <div>
//                     <label className="block text-gray-700 font-medium mb-2">
//                       Servant Room
//                     </label>
//                     <input
//                       type="text"
//                       value={formData.ceilings_servant_room}
//                       onChange={(e) => {
//                         handleInputChange(e);
//                         setIsModified(true);
//                       }}
//                       name="ceilings_servant_room"
//                       className="w-full border rounded-md p-3 text-gray-700 focus:ring-2 focus:ring-purple-500 outline-none"
//                     />
//                   </div>
//                 </div>
//               </div>

//               <div className="max-w-7xl mx-auto bg-white rounded-xl p-3 border mb-3">
//                 {/* Header Section */}
//                 <div className="mb-6">
//                   <h2 className="text-2xl font-semibold text-gray-900">
//                     Counters
//                   </h2>
//                   <p className="text-gray-500">
//                     Details on materials and finishes for kitchen and toilet
//                     countertops.
//                   </p>
//                 </div>

//                 {/* Form Grid */}
//                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//                   {/* Ceilings */}
//                   <div>
//                     <label className="block text-gray-700 font-medium mb-2">
//                       Kitchen/Toilets
//                     </label>
//                     <input
//                       type="text"
//                       value={formData.counters_kitchen_toilet}
//                       onChange={(e) => {
//                         handleInputChange(e);
//                         setIsModified(true);
//                       }}
//                       name="counters_kitchen_toilet"
//                       className="w-full border rounded-md p-3 text-gray-700 focus:ring-2 focus:ring-purple-500 outline-none"
//                     />
//                   </div>
//                 </div>
//               </div>

//               <div className="max-w-7xl mx-auto bg-white rounded-xl p-3 border mb-3">
//                 {/* Header Section */}
//                 <div className="mb-6">
//                   <h2 className="text-2xl font-semibold text-gray-900">
//                     Fittings/Fixtures
//                   </h2>
//                   <p className="text-gray-500">
//                     Details of kitchen, toilet, and servant room fittings and
//                     fixtures.
//                   </p>
//                 </div>

//                 {/* Form Grid */}
//                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//                   {/* Ceilings */}
//                   <div>
//                     <label className="block text-gray-700 font-medium mb-2">
//                       Kitchen/Toilets
//                     </label>
//                     <input
//                       type="text"
//                       value={formData.fittings_fixtures_kitchen_toilet}
//                       onChange={(e) => {
//                         handleInputChange(e);
//                         setIsModified(true);
//                       }}
//                       name="fittings_fixtures_kitchen_toilet"
//                       className="w-full border rounded-md p-3 text-gray-700 focus:ring-2 focus:ring-purple-500 outline-none"
//                     />
//                   </div>

//                   {/* Servant Room */}
//                   <div>
//                     <label className="block text-gray-700 font-medium mb-2">
//                       Servant Room Toilet
//                     </label>
//                     <input
//                       type="text"
//                       value={formData.fittings_fixtures_servant_room_toilet}
//                       onChange={(e) => {
//                         handleInputChange(e);
//                         setIsModified(true);
//                       }}
//                       name="fittings_fixtures_servant_room_toilet"
//                       className="w-full border rounded-md p-3 text-gray-700 focus:ring-2 focus:ring-purple-500 outline-none"
//                     />
//                   </div>
//                 </div>
//               </div>

//               <div className="max-w-7xl mx-auto bg-white rounded-xl p-3 border mb-3">
//                 {/* Header Section */}
//                 <div className="mb-6">
//                   <h2 className="text-2xl font-semibold text-gray-900">
//                     Door and Window
//                   </h2>
//                   <p className="text-gray-500">
//                     Door and Window: Details of internal doors and external
//                     glazing used in the property, enhancing aesthetic appeal and
//                     functionality.
//                   </p>
//                 </div>

//                 {/* Form Grid */}
//                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//                   {/* Internal Door */}
//                   <div>
//                     <label className="block text-gray-700 font-medium mb-2">
//                       Internal Door
//                     </label>
//                     <input
//                       type="text"
//                       value={formData.door_window_internal_door}
//                       onChange={(e) => {
//                         handleInputChange(e);
//                         setIsModified(true);
//                       }}
//                       name="door_window_internal_door"
//                       className="w-full border rounded-md p-3 text-gray-700 focus:ring-2 focus:ring-purple-500 outline-none"
//                     />
//                   </div>

//                   {/* SExternal Glazing */}
//                   <div>
//                     <label className="block text-gray-700 font-medium mb-2">
//                       External Glazing
//                     </label>
//                     <input
//                       type="text"
//                       value={formData.door_window_external_glazing}
//                       onChange={(e) => {
//                         handleInputChange(e);
//                         setIsModified(true);
//                       }}
//                       name="door_window_external_glazing"
//                       className="w-full border rounded-md p-3 text-gray-700 focus:ring-2 focus:ring-purple-500 outline-none"
//                     />
//                   </div>
//                 </div>
//               </div>

//               <div className="max-w-7xl mx-auto bg-white rounded-xl p-3 border mb-3">
//                 {/* Header Section */}
//                 <div className="mb-6">
//                   <h2 className="text-2xl font-semibold text-gray-900">
//                     Electrical
//                   </h2>
//                   <p className="text-gray-500">
//                     Details on electrical installations, including power systems
//                     and backup solutions ensuring reliability and efficiency.
//                   </p>
//                 </div>

//                 {/* Form Grid */}
//                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//                   {/* Electrical  */}
//                   <div>
//                     <label className="block text-gray-700 font-medium mb-2">
//                       Electrical
//                     </label>
//                     <input
//                       type="text"
//                       value={formData.electrical}
//                       onChange={(e) => {
//                         handleInputChange(e);
//                         setIsModified(true);
//                       }}
//                       name="electrical"
//                       className="w-full border rounded-md p-3 text-gray-700 focus:ring-2 focus:ring-purple-500 outline-none"
//                     />
//                   </div>

//                   {/* Backup  */}
//                   <div>
//                     <label className="block text-gray-700 font-medium mb-2">
//                       Backup
//                     </label>
//                     <input
//                       type="text"
//                       value={formData.backup}
//                       onChange={(e) => {
//                         handleInputChange(e);
//                         setIsModified(true);
//                       }}
//                       name="backup"
//                       className="w-full border rounded-md p-3 text-gray-700 focus:ring-2 focus:ring-purple-500 outline-none"
//                     />
//                   </div>
//                 </div>
//               </div>

//               <div className="max-w-7xl mx-auto bg-white rounded-xl p-3 border mb-3">
//                 {/* Header Section */}
//                 <div className="mb-6">
//                   <h2 className="text-2xl font-semibold text-gray-900">
//                     Security System
//                   </h2>
//                   <p className="text-gray-500">
//                     Details regarding the security infrastructure, including
//                     surveillance systems, alarms, and other safety measures for
//                     enhanced protection.
//                   </p>
//                 </div>

//                 {/* Form Grid */}
//                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//                   {/* Security System  */}
//                   <div>
//                     <label className="block text-gray-700 font-medium mb-2">
//                       Security System
//                     </label>
//                     <input
//                       type="text"
//                       value={formData.security_system}
//                       onChange={(e) => {
//                         handleInputChange(e);
//                         setIsModified(true);
//                       }}
//                       name="security_system"
//                       className="w-full border rounded-md p-3 text-gray-700 focus:ring-2 focus:ring-purple-500 outline-none"
//                     />
//                   </div>
//                 </div>
//               </div>

//               <div className="max-w-7xl mx-auto bg-white rounded-xl p-3 border mb-16">
//                 {/* Header Section */}
//                 <div className="mb-6">
//                   <h2 className="text-2xl font-semibold text-gray-900">
//                     Project Info
//                   </h2>
//                   <p className="text-gray-500">
//                     Details about the project, including an overview and
//                     description that provides insight into the project's
//                     purpose, goals, and unique aspects.
//                   </p>
//                 </div>

//                 {/* Form Grid */}
//                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
//                   {/* About Project  */}
//                   <div>
//                     <label className="block text-gray-700 font-medium mb-2">
//                       About Project
//                     </label>
//                     <input
//                       type="text"
//                       value={formData.project_description}
//                       onChange={(e) => {
//                         handleInputChange(e);
//                         setIsModified(true);
//                       }}
//                       name="project_description"
//                       className="w-full border rounded-md p-3 text-gray-700 focus:ring-2 focus:ring-purple-500 outline-none"
//                     />
//                   </div>
//                 </div>
//               </div>
//             </>
//           )}

//           {activeStep === 3 && (
//             <>
//               <div className="max-w-5xl mx-auto bg-white rounded-xl">
//                 {/* Title & Subtitle */}
//                 <div>
//                   <h2 className="text-2xl text-gray-900">Amenities</h2>
//                   <p className="text-gray-500 mt-1">
//                     This section allows users to select available amenities for
//                     the project, with dynamically updated checkboxes to
//                     represent selected features.
//                   </p>
//                 </div>

//                 {/* Amenities List */}
//                 <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
//                   {amenitiesList.map((amenity, index) => (
//                     <label
//                       key={index}
//                       className="flex items-center space-x-2 cursor-pointer"
//                     >
//                       <input
//                         type="checkbox"
//                         checked={selectedAmenities.includes(amenity._id)} // Check if this amenity is selected
//                         onChange={() => toggleAmenity(amenity._id)} // Trigger toggle on change
//                         className="form-checkbox h-5 w-5 text-purple-600 border-gray-300 focus:ring-purple-500"
//                       />
//                       <span
//                         className={`text-gray-700 ${
//                           selectedAmenities.includes(amenity._id)
//                             ? "text-purple-600 font-medium"
//                             : ""
//                         }`}
//                       >
//                         {amenity.amenity_name}{" "}
//                         {/* Display the name of the amenity */}
//                       </span>
//                     </label>
//                   ))}
//                 </div>
//               </div>
//             </>
//           )}

//           {activeStep === 4 && (
//             <>
//               <div className="max-w-5xl mx-auto p-6">
//                 {/* Grid Layout */}
//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
//                   {/* Upload Property Cover Photo */}
//                   <div className="bg-white  rounded-xl p-6 border-1 border-gray-200">
//                     <h2 className="text-xl  text-gray-900">
//                       Upload property cover photo
//                     </h2>
//                     <p className="text-gray-500 mt-1">
//                       This step allows users to upload cover photo.
//                     </p>
//                     <div className="border-dashed border-2 border-gray-300 rounded-lg p-6 flex flex-col items-center mt-4 relative">
//                       {coverImage || coverImageFromAPI ? (
//                         <div className="relative w-full">
//                           {/* Uploaded Image */}
//                           <img
//                             src={
//                               coverImage
//                                 ? URL.createObjectURL(coverImage)
//                                 : coverImageFromAPI
//                             }
//                             alt="Uploaded Preview"
//                             className="w-full h-64 object-cover rounded-md"
//                           />
//                           {/* Delete Button */}
//                           <button
//                             onClick={handelCoverImageDelete}
//                             className="absolute top-2 right-2 bg-black bg-opacity-50 p-1 rounded-full"
//                           >
//                             <Trash className="text-white w-4 h-4" />
//                           </button>
//                         </div>
//                       ) : (
//                         <>
//                           {/* Upload Section (only visible when no image) */}
//                           <div className="text-gray-400 text-8xl">
//                             <MdOutlineDriveFolderUpload />
//                           </div>

//                           <p className="text-gray-500 mt-2">
//                             Drag and Drop Imag or Upload
//                           </p>

//                           <button
//                             onClick={() => imageInputRef.current.click()}
//                             className="mt-2 bg-purple-600 text-white px-4 py-2 rounded-md hover:bg-purple-700"
//                           >
//                             + Add Photo
//                           </button>

//                           <p className="text-xs text-gray-400 mt-2 text-center">
//                             Property listing with more than 5 images get 3x more
//                             views.
//                             <br />
//                             Accepted formats: .jpg, .gif, .bmp, .png | Max size:
//                             50MB
//                           </p>
//                         </>
//                       )}

//                       {/* Hidden Input (always present) */}
//                       <input
//                         type="file"
//                         name="cover_image"
//                         accept="image/*"
//                         ref={imageInputRef}
//                         onChange={(e) => setCoverImage(e.target.files[0])}
//                         className="hidden"
//                       />
//                     </div>
//                   </div>

//                   {/* Upload Video Section */}
//                   <div className="flex flex-col gap-6 ">
//                     {/* Upload Video */}
//                     <div className="bg-white rounded-xl p-6 border-1 border-gray-200">
//                       <h2 className="text-xl  text-gray-900">Upload Video</h2>
//                       <p className="text-gray-500 mt-1">
//                         This step allows users to upload videos.
//                       </p>
//                       {video || videoFromAPI ? (
//                         <div className="relative">
//                           <video
//                             controls
//                             src={
//                               video ? URL.createObjectURL(video) : videoFromAPI
//                             }
//                             className="w-full h-72 object-cover rounded-lg"
//                           />
//                           <button
//                             onClick={handleVideoDelete}
//                             className="absolute top-2 right-2 bg-black bg-opacity-50 p-1 rounded-full"
//                           >
//                             <Trash className="text-white w-4 h-4" />
//                           </button>
//                         </div>
//                       ) : (
//                         <button
//                           onClick={() => videoInputRef.current.click()}
//                           className="mt-4 bg-purple-600 text-white px-4 py-2 rounded-md hover:bg-purple-700"
//                         >
//                           Upload Video
//                         </button>
//                       )}

//                       <input
//                         ref={videoInputRef}
//                         type="file"
//                         accept="video/*"
//                         onChange={handleVideoUpload}
//                         className="hidden"
//                       />
//                     </div>

//                     {/* OR Divider */}
//                     <div className="flex items-center justify-center">
//                       <div className="border-t border-gray-300 w-full"></div>
//                       <span className="px-4 text-gray-700 text-lg font-bold">
//                         OR
//                       </span>
//                       <div className="border-t border-gray-300 w-full"></div>
//                     </div>

//                     {/* Video Option */}
//                     <div className="bg-white  rounded-xl p-6 border-1 border-gray-200">
//                       <h2 className="text-xl  text-gray-900">Video Option</h2>
//                       <p className="text-gray-500 mt-1">
//                         This step allows users to upload video UR.
//                       </p>
//                       <div className="mt-4 flex gap-4">
//                         <div className="w-1/2">
//                           <label className="block mb-2 text-gray-700">
//                             Select Video Source
//                           </label>
//                           <select
//                             value={videoSource}
//                             onChange={(e) => setVideoSource(e.target.value)}
//                             className="mt-2 w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
//                           >
//                             <option value="">Select Video Source</option>
//                             <option value="YouTube">YouTube</option>
//                             <option value="Vimeo">Vimeo</option>
//                             <option value="Other">Other</option>
//                           </select>
//                         </div>

//                         <div className="w-1/2">
//                           <label className="block mb-2 text-gray-700">
//                             Enter Video URL
//                           </label>
//                           <input
//                             type="text"
//                             // placeholder="Enter Video URL"
//                             value={formData.video_url}
//                             onChange={(e) => {
//                               handleInputChange(e);
//                               setIsModified(true);
//                             }}
//                             name="video_url"
//                             className="mt-2 w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
//                           />
//                         </div>
//                       </div>
//                     </div>
//                   </div>
//                 </div>

//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                   {/* Upload Property Cover Photo */}
//                   <div className="bg-white  rounded-xl p-6 border-1 border-gray-200">
//                     {/* Header */}
//                     <h2 className="text-xl  text-gray-900">
//                       Upload photos of your property
//                     </h2>
//                     <p className="text-gray-500 mt-1">
//                       This step allows users to uploading additional images.
//                     </p>

//                     {/* Drag & Drop Area */}
//                     <div className="border-dashed border-2 border-gray-300 rounded-lg p-8 flex flex-col items-center mt-4">
//                       <div className="text-gray-400 text-8xl">
//                         <MdOutlineDriveFolderUpload />
//                       </div>
//                       <p className="text-gray-700 mt-2">
//                         Drag and Drop Image Or Uploaded.
//                       </p>
//                       <button
//                         onClick={() => imageInputRef2.current.click()}
//                         className="mt-3 bg-purple-600 text-white px-4 py-2 rounded-md hover:bg-purple-700"
//                       >
//                         + Add Photos
//                       </button>
//                       <input
//                         type="file"
//                         accept="image/*"
//                         multiple
//                         ref={imageInputRef2}
//                         onChange={handleImageUpload2}
//                         className="hidden"
//                       />
//                       <p className="text-xs text-gray-400 mt-2 text-center">
//                         Property listing with more than 5 images gets 3x more
//                         views.
//                         <br />
//                         Accepted formats: .jpg, .gif, .bmp, .png | Max size:
//                         50MB
//                       </p>
//                     </div>

//                     {/* Uploaded Images Grid */}
//                     <div className="grid grid-cols-4 gap-3 mt-6">
//                       {imagesFromAPI?.map((image, index) => (
//                         <div key={index} className="relative">
//                           <img
//                             src={image.image}
//                             alt="Uploaded Property"
//                             className="w-full h-24 object-cover rounded-lg"
//                           />
//                           <button
//                             onClick={() => handleDelete(index)}
//                             className="absolute top-1 right-1 bg-black bg-opacity-50 p-1 rounded-md"
//                           >
//                             <Trash className="text-white w-4 h-4" />
//                           </button>
//                         </div>
//                       ))}
//                     </div>
//                   </div>

//                   {/* Virtual Tour Section */}
//                   <div className="flex flex-col gap-6">
//                     <div className="bg-white rounded-xl p-6 border-1 border-gray-200">
//                       {/* Heading */}
//                       <h2 className="text-xl font-semibold text-gray-900">
//                         Virtual Tour
//                       </h2>
//                       <p className="text-gray-500 mt-1">
//                         This step allows users to indicate if a virtual tour is
//                         available for the property.
//                       </p>

//                       {/* Label */}
//                       <label className="block text-gray-700 font-medium mt-4">
//                         Is Virtual Tour Available?
//                       </label>

//                       {/* Dropdown for Yes/No */}
//                       <select
//                         value={virtualTourLink}
//                         onChange={(e) => setVirtualTourLink(e.target.value)}
//                         className="mt-2 w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
//                       >
//                         <option value="yes">Yes</option>
//                         <option value="no">No</option>
//                       </select>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </>
//           )}

//           {/* Navigation Buttons - Fixed at Bottom */}
//           <div className="fixed bottom-0 left-0 right-0 bg-white p-4 shadow-md flex justify-between mx-32">
//             {activeStep > 0 && (
//               <button
//                 onClick={prevStep}
//                 className="bg-gray-300 text-gray-700 px-5 py-2 rounded-lg hover:bg-gray-400"
//               >
//                 Back
//               </button>
//             )}
//             {activeStep < steps.length - 1 ? (
//               <button
//                 type="button"
//                 onClick={handleNext}
//                 className="bg-purple-600 text-white px-5 py-2 rounded-lg hover:bg-purple-700"
//               >
//                 Continue
//               </button>
//             ) : (
//               isModified && (
//                 <button
//                   onClick={handleEditProject}
//                   className="bg-purple-600 text-white px-6 py-2 rounded-md hover:bg-purple-700"
//                 >
//                   Update Project
//                 </button>
//               )
//             )}
//           </div>
//         </div>
//       </div>
//     </>
//   );
// };
// export default Editproject;






























import React, { useState, useEffect, useRef } from "react";
import { IoIosInformationCircle } from "react-icons/io";
import { Plus } from "lucide-react"; // Using Lucide Icons for delete button
import { MdOutlineDriveFolderUpload } from "react-icons/md";
import axios from "axios";
import { Trash } from "@phosphor-icons/react";
import { useHistory } from "react-router-dom";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import {
  GoogleMap,
  LoadScript,
  Marker,
  Autocomplete,
} from "@react-google-maps/api";
import { useParams } from "react-router-dom";
import Swal from "sweetalert2";

const Editproject = () => {
  // Define state for the form fields
  const [projectName, setProjectName] = useState("");
  const { _id } = useParams();
  const [isFeatured, setIsFeatured] = useState(false);
  const userId = sessionStorage.getItem("accessToken");
  const user_type = sessionStorage.getItem("user_type");
  const user_name = sessionStorage.getItem("user_name");
  const Mobile_Number = sessionStorage.getItem("Mobile_Number");
  const user_email = sessionStorage.getItem("user_email");
  const [buildingType, setBuildingType] = useState("");
  const [propertyType, setPropertyType] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [country, setCountry] = useState("");
  const [zipCode, setZipCode] = useState("");
  const [latitude, setLatitude] = useState("");
  const [longitude, setLongitude] = useState("");
  const autoCompleteRef = useRef(null);
  const GOOGLE_MAPS_API_KEY = "AIzaSyCY4i1-nQFNVTSYetMw7aofzBRwGvCH_Ms";
  const [totalProjectSize, setTotalProjectSize] = useState("");
  const [averagePrice, setAveragePrice] = useState("");
  const [configurations, setConfigurations] = useState("");
  const [launchDate, setLaunchDate] = useState("");
  const [possessionStart, setPossessionStart] = useState("");
  const [constructionStatus, setConstructionStatus] = useState("");
  const [reraId, setReraId] = useState("");
  const [floorLivingDining, setFloorLivingDining] = useState("");
  const [floorKitchenToilet, setFloorKitchenToilet] = useState("");
  const [floorBedroom, setFloorBedroom] = useState("");
  const [floorBalcony, setFloorBalcony] = useState("");
  const [wallsLivingDining, setWallsLivingDining] = useState("");
  const [wallServantRoom, setWallCeilingsServantRoom] = useState("");
  const [wallsKitchenToilet, setWallsKitchenToilet] = useState("");
  const [wallsServantRoom, setWallsServantRoom] = useState("");
  const [ceiling, setCeiling] = useState("");
  const [ceilingsServantRoom, setCeilingsServantRoom] = useState("");
  const [countersKitchenToilet, setCountersKitchenToilet] = useState("");
  const [fittingsKitchenToilet, setFittingsKitchenToilet] = useState("");
  const [fittingsServantRoomToilet, setFittingsServantRoomToilet] =
    useState("");
  const [internalDoor, setInternalDoor] = useState("");
  const [externalGlazing, setExternalGlazing] = useState("");
  const [electrical, setElectrical] = useState("");
  const [backup, setBackup] = useState("");
  const [securitySystem, setSecuritySystem] = useState("");
  const [description, setDescription] = useState("");
  const [coverImage, setCoverImage] = useState("");
  const [videoUrl, setVideoUrl] = useState("");
  const [video, setVideo] = useState(null);
  const [videoFile, setVideoFile] = useState(null);
  const videoInputRef = useRef(null);
  const [videoSource, setVideoSource] = useState("");
  const [videoURL, setVideoURL] = useState("");
  const [virtualTourLink, setVirtualTourLink] = useState("");
  const history = useHistory();
  const [mapCenter, setMapCenter] = useState({ lat: 18.5204, lng: 73.8567 });
  const [amenitiesList, setAmenitiesList] = useState([]);
  const calendarRef = useRef(null); // Reference to the input field
  const possessionStartRef = useRef(null); // Reference for the Possession Starts input field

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

  const toggleAmenity = (id) => {
    setSelectedAmenities((prev) => {
      const updated = prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id];

      console.log("Updated Selected Amenities:", updated); // Log the updated state
      setIsModified(true); // Mark form as modified
      return updated;
    });
  };

  useEffect(() => {
    const fetchAmenities = async () => {
      try {
        const response = await axios.post(
          "http://13.127.244.70:4444/cust_api/get_amenities"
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

 const handleDelete = async (index) => {
  const imageToDelete = imagesFromAPI[index];
 const confirm = await Swal.fire({
      title: 'Are you sure?',
      text: 'This image will be permanently deleted.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Yes, delete it!',
    });

    if (!confirm.isConfirmed) return;

  if (imageToDelete?._id) {
    try {
       const form = new FormData();
        form.append("project_image_id", imageToDelete._id);
        
      const res = await fetch("http://13.127.244.70:4444/cust_api/remove_project_image", {
        method: "delete",
         body: form,
        });

      const data = await res.json();

      if (res.ok && data.status === 1) {
        // Update UI only if deletion was successful
        setImagesFromAPI((prev) => prev.filter((_, i) => i !== index));
        setIsModified(true);
        toast.success("Image deleted successfully");
      } else {
        toast.error("Failed to delete image");
        console.error("Delete error:", data);
      }
    } catch (error) {
      toast.error("Error deleting image");
      console.error("API error:", error);
    }
  }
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
  let newFiles = [];

  for (let file of files) {
    if (file.size > maxSize) {
      oversizeFound = true;
      oversizedFiles.push(file.name);
    } else {
      newImages.push(URL.createObjectURL(file));
      newFiles.push(file);
    }
  }

  if (oversizeFound) {
    toast.error(
      `The following images are larger than 10MB: ${oversizedFiles.join(", ")}`
    );
  }

  if (newImages.length > maxImages) {
    toast.error("You can only upload a maximum of 5 images.");
    return;
  }

  // Clear previous images and set new ones
  setImages([]); // Reset new images array
  setImagesFromAPI([]); // Clear old images (if needed)
  setImages([...newImages]); // Set the new images for preview
  setFileData([...newFiles]); // Set the actual files for backend
  setIsModified(true); // Mark as modified
  e.target.value = "";
};


  const handleVideoUpload = (e) => {
    const file = e.target.files[0];
    const maxSize = 50 * 1024 * 1024; // 50MB

    if (file && file.size > maxSize) {
      toast.error("Video size must be less than 50MB");
      return;
    }

    const objectURL = URL.createObjectURL(file); // ✅ safe to create now
    setVideo(null);
    setVideoFromAPI(objectURL);
    setIsModified(true);

    if (file.size > maxSize) {
      toast.error(
        "Video file is larger than 10MB. Please upload a smaller file."
      );
      return;
    }

    if (video) {
      toast.error("You can only upload one video.");
      return;
    }

    setVideo(null);
    setVideoFile(file);
  };

  const handleVideoDelete = () => {
    setVideo(null);
    setVideoFromAPI(null);
    setIsModified(true);
  };

  const handelCoverImageDelete = () => {
    setCoverImageFromAPI(null);
    setCoverImage(null);
    setIsModified(true);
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
    const isValid = projects.every(
      (project) =>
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

  //started to the edit project

  const [coverImageFromAPI, setCoverImageFromAPI] = useState(null);
  const [videoFromAPI, setVideoFromAPI] = useState(null);
  const [imagesFromAPI, setImagesFromAPI] = useState([]);
  // const [virtualTourLink, setVirtualTourLink] = useState('no');
  const [deletedImageIds, setDeletedImageIds] = useState([]);
  useEffect(() => {
    const fetchProjectDetails = async () => {
      try {
        const res = await axios.post(
          `${process.env.REACT_APP_API_URL}/cust_api/get_project_details`,
          { project_id: _id }
        );

        const data = res.data.data.project_details;

        setFormData({
          project_name: data.project_name,
          mark_as_featured: data.mark_as_featured,
          building_type: data.building_type,
          project_type: data.project_type,
          address: data.address,
          city_name: data.city_name,
          country: data.country,
          state: data.state,
          zip_code: data.zip_code,
          connect_to_name: data.connect_to_name,
          connect_to_no: data.connect_to_no,
          connect_to_email: data.connect_to_email,
          total_project_size: data.total_project_size,
          average_project_price: data.average_project_price,
          congfigurations: data.congfigurations,
          launch_date: data.launch_date,
          possession_start: data.possession_start,
          construction_status: data.construction_status,
          rera_id: data.rera_id,
          project_description: data.project_description,
          video_url: data.video_url,
          video_url_type: data.video_url_type,
          floor_living_dining: data.floor_living_dining,
          floor_kitchen_toilet: data.floor_kitchen_toilet,
          floor_bedroom: data.floor_bedroom,
          floor_balcony: data.floor_balcony,
          walls_living_dining: data.walls_living_dining,
          walls_kitchen_toilet: data.walls_kitchen_toilet,
          walls_servant_room: data.walls_servant_room,
          ceiling: data.ceiling,
          ceilings_servant_room: data.ceilings_servant_room,
          counters_kitchen_toilet: data.counters_kitchen_toilet,
          fittings_fixtures_kitchen_toilet:
            data.fittings_fixtures_kitchen_toilet,
          fittings_fixtures_servant_room_toilet:
            data.fittings_fixtures_servant_room_toilet,
          door_window_internal_door: data.door_window_internal_door,
          door_window_external_glazing: data.door_window_external_glazing,
          electrical: data.electrical,
          backup: data.backup,
          security_system: data.security_system,
          project_description: data.project_description,
          // cover_image: data.cover_image,
        });

        setProjects(res.data.data.project_properties);
        setBuildingType(data.building_type);
        setPropertyType(data.project_type); // assuming you mapped it to project_type

        console.log("Fetched Amenities:", data.amenities);

        if (data.amenities && typeof data.amenities === "string") {
          const amenityIds = data.amenities.split(","); // Convert string to array
          setSelectedAmenities(amenityIds); // Set selected amenities
        }

        setCoverImageFromAPI(data.cover_image); // store as blob URL if needed
        setVideoFromAPI(data.property_video);
        setImagesFromAPI(res.data.data.project_images); // array of image URLs
        setVirtualTourLink(data.virtual_tour === true ? "yes" : "no");
      } catch (error) {
        console.error("Error fetching project details", error);
      }
    };

    fetchProjectDetails();
  }, [_id]);

  console.log("Selected Amenities:", selectedAmenities);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  //update/edit project

  const [isModified, setIsModified] = useState(false);

const handleEditProject = async (e) => {
  e.preventDefault();

  try {
    const form = new FormData();
    form.append("project_id", _id);

    formData.amenities = selectedAmenities.join(",");

    // Cover image
    if (coverImage) {
      form.append("cover_image", coverImage);
    } else if (coverImageFromAPI === null) {
      form.append("cover_image", ""); // Treat as delete
    }

    // Property video
    if (video) {
      form.append("property_video", video);
    } else if (videoFromAPI === null) {
      form.append("property_video", "");
    }

    // Append new uploaded image files
    fileData.forEach((file) => {
      form.append("new_images[]", file);
    });

    // Append deleted old image IDs
    deletedImageIds.forEach((id) => {
      form.append("deleted_images[]", id);
    });

    const fields = [
      "project_name",
      "mark_as_featured",
      "address",
      "country",
      "state",
      "city_name",
      "zip_code",
      "latitude",
      "longitude",
      "total_project_size",
      "average_project_price",
      "congfigurations",
      "launch_date",
      "possession_start",
      "construction_status",
      "rera_id",
      "floor_living_dining",
      "floor_kitchen_toilet",
      "floor_bedroom",
      "floor_balcony",
      "walls_living_dining",
      "walls_kitchen_toilet",
      "walls_servant_room",
      "ceiling",
      "ceilings_servant_room",
      "counters_kitchen_toilet",
      "fittings_fixtures_kitchen_toilet",
      "fittings_fixtures_servant_room_toilet",
      "door_window_internal_door",
      "door_window_external_glazing",
      "electrical",
      "backup",
      "security_system",
      "project_description",
      "amenities",
      "cover_image",
      "property_video",
      "video_url_type",
      "video_url",
      "available_status",
      "flat_name",
      "near_landmark",
    ];

    fields.forEach((field) => {
      if (
        formData[field] !== undefined &&
        formData[field] !== null &&
        formData[field] !== ""
      ) {
        form.append(field, formData[field]);
      }
    });

    const res = await axios.post(
      "http://13.127.244.70:4444/cust_api/edit_project",
      form
    );

    if (res.data?.status === 1) {
      toast.success("Project updated successfully");
      setActiveStep(activeStep + 1);
      setIsModified(false);

      

      // ✅ Upload images after project update
      if (fileData.length > 0) {
        const imageFormData = new FormData();
        imageFormData.append("project_id", _id);

        fileData.forEach((file) => {
           console.log("Uploading file:", file); // 👈 Add this
          imageFormData.append("project_image", file);
        });

        try {
          const imageRes = await fetch("http://13.127.244.70:4444/cust_api/add_project_images", {
            method: "POST",
            body: imageFormData,
          });

          const imageData = await imageRes.json();

          if (imageRes.ok) {
            toast.success("Images uploaded successfully!");
            // setFileData([]); // Clear after upload
          } else {
            toast.error("Image upload failed");
            console.error("Image upload error:", imageData);
          }
          history.push("/dashboard"); 
        } catch (error) {
          toast.error("Error uploading images");
          console.error("Upload error:", error);
        }
      }
    } else {
      toast.error("Update failed");
    }
  } catch (err) {
    toast.error("Error updating project");
    console.error(err);
  }
};


  const handleRemoveNewImage = (index) => {
  const updated = [...fileData];
  updated.splice(index, 1);
  setFileData(updated);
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
              className={`px-4 py-3 rounded-full text-sm font-medium transition ${
                activeStep === index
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
            <div className="max-w-3xl mx-auto rounded-xl border border-gray-300 p-3 mb-20">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">
                Basic Details
              </h2>

              {/* Project Name */}
              <div className="mb-4">
                <label className="block text-gray-700 font-medium mb-1">
                  Project Name
                </label>
                <input
                  type="text"
                  placeholder="Enter Name"
                  value={formData.project_name || ""}
                  onChange={(e) => {
                    setFormData({ ...formData, project_name: e.target.value });
                    setIsModified(true);
                  }}
                  className="w-full border rounded-md p-3 text-gray-700 focus:ring-2 focus:ring-purple-500 outline-none"
                />
              </div>

              {/* Featured Checkbox */}
              <div className="flex items-center mb-4">
                <input
                  type="checkbox"
                  id="featured"
                  className="mr-2 mb-2"
                  checked={formData.mark_as_featured || false}
                  onChange={(e) => {
                    setFormData({
                      ...formData,
                      mark_as_featured: e.target.checked,
                    });
                    setIsModified(true);
                  }}
                />
                <label
                  htmlFor="featured"
                  className="text-gray-700 flex items-center"
                >
                  Showcase Your Project in the Top Projects
                  <IoIosInformationCircle className="text-yellow-500 ml-1 cursor-pointer text-lg" />
                </label>
              </div>

              {/* Building Type */}
              <div className="mb-4">
                <label className="block text-gray-700 font-medium mb-1">
                  Building Type
                </label>
                <div className="flex flex-wrap gap-3">
                  {buildingTypes.map((type) => (
                    <button
                      key={type}
                      disabled={!!buildingType}
                      onClick={() => {
                        if (!buildingType) {
                          setBuildingType(type);
                          setFormData({ ...formData, building_type: type });
                        }
                      }}
                      className={`px-4 py-2 rounded-full border transition
              ${
                buildingType === type
                  ? "bg-purple-100 text-purple-700 border-purple-500"
                  : "border-gray-300 text-gray-600"
              }
              ${
                buildingType && buildingType !== type
                  ? "opacity-50 cursor-not-allowed"
                  : "hover:bg-gray-100"
              }
            `}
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
                      disabled={!!propertyType}
                      onClick={() => {
                        if (!propertyType) {
                          setPropertyType(type);
                          setFormData({ ...formData, project_type: type });
                        }
                      }}
                      className={`px-4 py-2 rounded-full border transition
              ${
                propertyType === type
                  ? "bg-purple-100 text-purple-700 border-purple-500"
                  : "border-gray-300 text-gray-600"
              }
              ${
                propertyType && propertyType !== type
                  ? "opacity-50 cursor-not-allowed"
                  : "hover:bg-gray-100"
              }
            `}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeStep === 1 && (
            <div className="max-w-5xl mx-auto bg-white rounded-xl mb-32">
              <h2 className="text-2xl text-gray-900">Project Address</h2>
              <p className="text-gray-500 mt-1">
                Place the listing pin on the map
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                <div className="w-full h-80 rounded-lg overflow-hidden bg-gray-200">
                  <LoadScript
                    googleMapsApiKey={GOOGLE_MAPS_API_KEY}
                    libraries={["places"]}
                  >
                    <GoogleMap
                      mapContainerStyle={{ width: "100%", height: "100%" }}
                      center={{
                        lat: parseFloat(formData.latitude) || 18.5204,
                        lng: parseFloat(formData.longitude) || 73.8567,
                      }}
                      zoom={14}
                    >
                      <Marker
                        position={{
                          lat: parseFloat(formData.latitude) || 18.5204,
                          lng: parseFloat(formData.longitude) || 73.8567,
                        }}
                      />
                    </GoogleMap>
                  </LoadScript>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="col-span-2">
                    <label className="text-gray-700 font-medium">Address</label>
                    <LoadScript
                      googleMapsApiKey={GOOGLE_MAPS_API_KEY}
                      libraries={["places"]}
                    >
                      <Autocomplete
                        onLoad={(ac) => (autoCompleteRef.current = ac)}
                        onPlaceChanged={handlePlaceChanged}
                      >
                        <input
                          type="text"
                          value={formData.address || ""}
                          onChange={(e) => {
                            setFormData((prev) => ({
                              ...prev,
                              address: e.target.value,
                            }));
                            setIsModified(true);
                          }}
                          className="w-full border rounded-md p-3 text-gray-700 focus:ring-2 focus:ring-purple-500 outline-none"
                        />
                      </Autocomplete>
                    </LoadScript>
                  </div>

                  <div>
                    <label className="text-gray-700 font-medium">Country</label>
                    <select
                      value={formData.country || ""}
                      onChange={(e) => {
                        setFormData((prev) => ({
                          ...prev,
                          country: e.target.value,
                        }));
                        setIsModified(true);
                      }}
                      className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                    >
                      <option value="">Select Country</option>
                      <option value="India">India</option>
                      <option value="USA">USA</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-gray-700 font-medium">State</label>
                    <select
                      name="state"
                      value={formData.state || ""}
                      onChange={(e) => {
                        setFormData((prev) => ({
                          ...prev,
                          state: e.target.value,
                        }));
                        setIsModified(true);
                      }}
                      className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                    >
                      <option value="">Select State</option>
                      <option value="Andhra Pradesh">Andhra Pradesh</option>
                      <option value="Arunachal Pradesh">
                        Arunachal Pradesh
                      </option>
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
                      <option value="Jammu and Kashmir">
                        Jammu and Kashmir
                      </option>
                      <option value="Ladakh">Ladakh</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-gray-700 font-medium">City</label>
                    <input
                      type="text"
                      value={formData.city_name || ""}
                      onChange={(e) => {
                        setFormData((prev) => ({
                          ...prev,
                          city_name: e.target.value,
                        }));
                        setIsModified(true);
                      }}
                      placeholder="Enter City"
                      className="w-full border rounded-md p-3 text-gray-700 focus:ring-2 focus:ring-purple-500 outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-gray-700 font-medium">Zip</label>
                    <input
                      type="text"
                      placeholder="Zip Code"
                      value={formData.zip_code || ""}
                      onChange={(e) => {
                        setFormData((prev) => ({
                          ...prev,
                          zip_code: e.target.value,
                        }));
                        setIsModified(true);
                      }}
                      className="w-full border rounded-md p-3 text-gray-700 focus:ring-2 focus:ring-purple-500 outline-none"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeStep === 2 && (
            <>
              <div className="max-w-7xl mx-auto bg-white rounded-xl border p-3 mb-3">
                <div className="mb-6">
                  <h2 className="text-2xl font-semibold text-gray-900">
                    Project Details
                  </h2>
                  <p className="text-gray-500">
                    Enter and manage essential information related to your
                    property project.
                  </p>
                </div>

                {projects &&
                  projects.map((project, index) => (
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
                          onChange={(e) =>
                            handleProjectChange(index, "price", e.target.value)
                          }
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
                          className="border p-2 mt-1 rounded-md w-full text-gray-700 focus:ring-2 focus:ring-purple-500 outline-none"
                        >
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
                              console.log(
                                "Updated project at index:",
                                updatedProjects[index]
                              );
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
                          className="border p-2 mt-1 rounded-md w-full text-gray-700 focus:ring-2 focus:ring-purple-500 outline-none"
                        >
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
                                onClick={() =>
                                  document
                                    .getElementById(`fileInput-${index}`)
                                    .click()
                                }
                              >
                                + Upload Plan Photo
                              </button>
                              <input
                                id={`fileInput-${index}`}
                                type="file"
                                accept="image/*"
                                onChange={(e) =>
                                  handlePlanImageUpload(e, index)
                                }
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
                    Comprehensive overview covering scale, financials, features,
                    timeline, and compliance of the project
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
                      value={formData.total_project_size}
                      onChange={(e) => {
                        handleInputChange(e);
                        setIsModified(true);
                      }}
                      name="total_project_size"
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
                      value={formData.average_project_price}
                      onChange={(e) => {
                        handleInputChange(e);
                        setIsModified(true);
                      }}
                      name="average_project_price"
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
                      value={formData.congfigurations} // Correct field name
                      onChange={(e) => {
                        handleInputChange(e);
                        setIsModified(true);
                      }}
                      name="congfigurations" // Correct name to match field
                      className="w-full border rounded-md p-3 text-gray-700 focus:ring-2 focus:ring-purple-500 outline-none"
                    />
                  </div>

                  {/* Launch Date */}
                  <div className="relative">
                    <label className="block text-gray-700 font-medium mb-2">
                      Launch Date
                    </label>
                    <input
                      ref={calendarRef}
                      type="date"
                      value={formData.launch_date}
                      onChange={(e) => {
                        handleDateChange(e);
                        setIsModified(true);
                      }}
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
                      value={formData.possession_start}
                      onChange={(e) => {
                        handlePossessionStartChange(e);
                        setIsModified(true);
                      }}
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
                      value={formData.construction_status}
                      onChange={(e) => {
                        handleInputChange(e);
                        setIsModified(true);
                      }}
                      name="construction_status"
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
                      value={formData.rera_id}
                      onChange={(e) => {
                        handleInputChange(e);
                        setIsModified(true);
                      }}
                      name="rera_id"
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
                    Detailed layout insights focusing on spatial arrangement and
                    interior specifications.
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
                      value={formData.floor_living_dining}
                      onChange={(e) => {
                        handleInputChange(e);
                        setIsModified(true);
                      }}
                      name="floor_living_dining"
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
                      value={formData.floor_kitchen_toilet}
                      onChange={(e) => {
                        handleInputChange(e);
                        setIsModified(true);
                      }}
                      name="floor_kitchen_toilet"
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
                      value={formData.floor_bedroom}
                      onChange={(e) => {
                        handleInputChange(e);
                        setIsModified(true);
                      }}
                      name="floor_bedroom"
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
                      value={formData.floor_balcony}
                      onChange={(e) => {
                        handleInputChange(e);
                        setIsModified(true);
                      }}
                      name="floor_balcony"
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
                    Overview of surface finishes and treatments enhancing the
                    interior aesthetics.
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
                      value={formData.walls_living_dining}
                      onChange={(e) => {
                        handleInputChange(e);
                        setIsModified(true);
                      }}
                      name="walls_living_dining"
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
                      value={formData.walls_kitchen_toilet}
                      onChange={(e) => {
                        handleInputChange(e);
                        setIsModified(true);
                      }}
                      name="walls_kitchen_toilet"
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
                      value={formData.walls_servant_room}
                      onChange={(e) => {
                        handleInputChange(e);
                        setIsModified(true);
                      }}
                      name="walls_servant_room"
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
                    Details of overhead finishes contributing to overall
                    interior ambiance.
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
                      value={formData.ceiling}
                      onChange={(e) => {
                        handleInputChange(e);
                        setIsModified(true);
                      }}
                      name="ceiling"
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
                      value={formData.ceilings_servant_room}
                      onChange={(e) => {
                        handleInputChange(e);
                        setIsModified(true);
                      }}
                      name="ceilings_servant_room"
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
                    Details on materials and finishes for kitchen and toilet
                    countertops.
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
                      value={formData.counters_kitchen_toilet}
                      onChange={(e) => {
                        handleInputChange(e);
                        setIsModified(true);
                      }}
                      name="counters_kitchen_toilet"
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
                    Details of kitchen, toilet, and servant room fittings and
                    fixtures.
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
                      value={formData.fittings_fixtures_kitchen_toilet}
                      onChange={(e) => {
                        handleInputChange(e);
                        setIsModified(true);
                      }}
                      name="fittings_fixtures_kitchen_toilet"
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
                      value={formData.fittings_fixtures_servant_room_toilet}
                      onChange={(e) => {
                        handleInputChange(e);
                        setIsModified(true);
                      }}
                      name="fittings_fixtures_servant_room_toilet"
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
                    Door and Window: Details of internal doors and external
                    glazing used in the property, enhancing aesthetic appeal and
                    functionality.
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
                      value={formData.door_window_internal_door}
                      onChange={(e) => {
                        handleInputChange(e);
                        setIsModified(true);
                      }}
                      name="door_window_internal_door"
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
                      value={formData.door_window_external_glazing}
                      onChange={(e) => {
                        handleInputChange(e);
                        setIsModified(true);
                      }}
                      name="door_window_external_glazing"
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
                    Details on electrical installations, including power systems
                    and backup solutions ensuring reliability and efficiency.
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
                      value={formData.electrical}
                      onChange={(e) => {
                        handleInputChange(e);
                        setIsModified(true);
                      }}
                      name="electrical"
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
                      value={formData.backup}
                      onChange={(e) => {
                        handleInputChange(e);
                        setIsModified(true);
                      }}
                      name="backup"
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
                    Details regarding the security infrastructure, including
                    surveillance systems, alarms, and other safety measures for
                    enhanced protection.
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
                      value={formData.security_system}
                      onChange={(e) => {
                        handleInputChange(e);
                        setIsModified(true);
                      }}
                      name="security_system"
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
                    Details about the project, including an overview and
                    description that provides insight into the project's
                    purpose, goals, and unique aspects.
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
                      value={formData.project_description}
                      onChange={(e) => {
                        handleInputChange(e);
                        setIsModified(true);
                      }}
                      name="project_description"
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
                    This section allows users to select available amenities for
                    the project, with dynamically updated checkboxes to
                    represent selected features.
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
                        checked={selectedAmenities.includes(amenity._id)} // Check if this amenity is selected
                        onChange={() => toggleAmenity(amenity._id)} // Trigger toggle on change
                        className="form-checkbox h-5 w-5 text-purple-600 border-gray-300 focus:ring-purple-500"
                      />
                      <span
                        className={`text-gray-700 ${
                          selectedAmenities.includes(amenity._id)
                            ? "text-purple-600 font-medium"
                            : ""
                        }`}
                      >
                        {amenity.amenity_name}{" "}
                        {/* Display the name of the amenity */}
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
                      This step allows users to upload cover photo.
                    </p>
                    <div className="border-dashed border-2 border-gray-300 rounded-lg p-6 flex flex-col items-center mt-4 relative">
                      {coverImage || coverImageFromAPI ? (
                        <div className="relative w-full">
                          {/* Uploaded Image */}
                          <img
                            src={
                              coverImage
                                ? URL.createObjectURL(coverImage)
                                : coverImageFromAPI
                            }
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

                          <p className="text-gray-500 mt-2">
                            Drag and Drop Imag or Upload
                          </p>

                          <button
                            onClick={() => imageInputRef.current.click()}
                            className="mt-2 bg-purple-600 text-white px-4 py-2 rounded-md hover:bg-purple-700"
                          >
                            + Add Photo
                          </button>

                          <p className="text-xs text-gray-400 mt-2 text-center">
                            Property listing with more than 5 images get 3x more
                            views.
                            <br />
                            Accepted formats: .jpg, .gif, .bmp, .png | Max size:
                            50MB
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
                      <h2 className="text-xl  text-gray-900">Upload Video</h2>
                      <p className="text-gray-500 mt-1">
                        This step allows users to upload videos.
                      </p>
                      {video || videoFromAPI ? (
                        <div className="relative">
                          <video
                            controls
                            src={
                              video ? URL.createObjectURL(video) : videoFromAPI
                            }
                            className="w-full h-72 object-cover rounded-lg"
                          />
                          <button
                            onClick={handleVideoDelete}
                            className="absolute top-2 right-2 bg-black bg-opacity-50 p-1 rounded-full"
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
                      <span className="px-4 text-gray-700 text-lg font-bold">
                        OR
                      </span>
                      <div className="border-t border-gray-300 w-full"></div>
                    </div>

                    {/* Video Option */}
                    <div className="bg-white  rounded-xl p-6 border-1 border-gray-200">
                      <h2 className="text-xl  text-gray-900">Video Option</h2>
                      <p className="text-gray-500 mt-1">
                        This step allows users to upload video UR.
                      </p>
                      <div className="mt-4 flex gap-4">
                        <div className="w-1/2">
                          <label className="block mb-2 text-gray-700">
                            Select Video Source
                          </label>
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
                          <label className="block mb-2 text-gray-700">
                            Enter Video URL
                          </label>
                          <input
                            type="text"
                            // placeholder="Enter Video URL"
                            value={formData.video_url}
                            onChange={(e) => {
                              handleInputChange(e);
                              setIsModified(true);
                            }}
                            name="video_url"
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
    <p className="text-gray-700 mt-2">
      Drag and Drop Image Or Uploaded.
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
      Property listing with more than 5 images gets 3x more views.
      <br />
      Accepted formats: .jpg, .gif, .bmp, .png | Max size: 50MB
    </p>
    <p className="text-sm text-gray-500 mt-2">
      Total images: {imagesFromAPI.length + fileData.length}
    </p>
  </div>

  {/* Uploaded Images Grid */}
  <div className="grid grid-cols-4 gap-3 mt-6">
    {/* Existing images from API */}
    {imagesFromAPI?.map((image, index) => (
      <div key={index} className="relative">
        <img
          src={image.image}
          alt="Uploaded Property"
          className="w-full h-24 object-cover rounded-lg"
        />
        <button
          onClick={() => handleDelete(index)}
          className="absolute top-1 right-1 bg-black bg-opacity-50 p-1 rounded-md"
        >
          <Trash className="text-white w-4 h-4" />
        </button>
      </div>
    ))}

    {/* Preview newly selected images */}
    {fileData?.map((file, index) => (
      <div key={`new-${index}`} className="relative">
        <img
          src={URL.createObjectURL(file)}
          alt="New Upload"
          className="w-full h-24 object-cover rounded-lg"
        />
        <button
          onClick={() => handleRemoveNewImage(index)}
          className="absolute top-1 right-1 bg-black bg-opacity-50 p-1 rounded-md"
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
                      <h2 className="text-xl font-semibold text-gray-900">
                        Virtual Tour
                      </h2>
                      <p className="text-gray-500 mt-1">
                        This step allows users to indicate if a virtual tour is
                        available for the property.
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
                        <option value="yes">Yes</option>
                        <option value="no">No</option>
                      </select>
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
              // isModified && (
                <button
                  onClick={handleEditProject}
                  className="bg-purple-600 text-white px-6 py-2 rounded-md hover:bg-purple-700"
                >
                  Update Project
                </button>
              // )
            )}
          </div>
        </div>
      </div>
    </>
  );
};
export default Editproject;
