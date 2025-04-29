import React, { useState, useEffect, useRef } from "react";
import { IoIosInformationCircle } from "react-icons/io";
import { Trash } from "lucide-react"; // Using Lucide Icons for delete button
import { MdOutlineDriveFolderUpload } from "react-icons/md";
import axios from "axios";
import {
  GoogleMap,
  LoadScript,
  Marker,
  Autocomplete,
} from "@react-google-maps/api";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const AddNewProperty = () => {
  const [mapCenter, setMapCenter] = useState({ lat: 18.5204, lng: 73.8567 });
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [country, setCountry] = useState("");
  const [zipCode, setZipCode] = useState("");
  const [latitude, setLatitude] = useState("");
  const [longitude, setLongitude] = useState("");
  const autoCompleteRef = useRef(null);
  const GOOGLE_MAPS_API_KEY = "AIzaSyCY4i1-nQFNVTSYetMw7aofzBRwGvCH_Ms";
  const userId = sessionStorage.getItem("accessToken");
  const userType = sessionStorage.getItem("User_Type");

  const steps = [
    "Basic Info",
    "Address",
    "Property Details",
    "Amenities",
    "Photos / Videos",
  ];
  const [activeStep, setActiveStep] = useState(0);

  const nextStep = () =>
    setActiveStep((prev) => Math.min(prev + 1, steps.length - 1));
  const prevStep = () => setActiveStep((prev) => Math.max(prev - 1, 0));

  const [propertyCategory, setPropertyCategory] = useState("Buy");
  const [buildingType, setBuildingType] = useState("Residential");
  const [propertyType, setPropertyType] = useState("Apartment");
  const propertyCategories = ["Buy", "Rent"];
  const buildingTypes = ["Residential", "Commercial"];
  const [propertyTypes, setPropertyTypes] = useState([
    "Apartment",
    "Plot",
    "Villa",
    "Builder Floor",
    "Penthouse",
    "Independent House",
  ]);

  useEffect(() => {
    if (propertyCategory === "Buy" && buildingType === "Commercial") {
      setPropertyTypes([
        "Office Space 18",
        "Shop 20",
        "Land 22",
        "Office Space in IT/SEZ 22",
        "Showroom 24",
        "Warehouse 26",
        "Industrial Plot 27",
        "Co-working Space",
      ]);
      setPropertyType("Office Space 18");
    } else if (propertyCategory === "Buy" && buildingType === "Residential") {
      setPropertyTypes([
        "Apartment",
        "Plot",
        "Villa",
        "Builder Floor",
        "Penthouse",
        "Independent House",
      ]);
      setPropertyType("Apartment");
    }
  }, [propertyCategory, buildingType]);

  useEffect(() => {
    if (propertyCategory === "Rent" && buildingType === "Commercial") {
      setPropertyTypes([
        "Office Space 18",
        "Shop 20",
        "Land 22",
        "Office Space in IT/SEZ 22",
        "Showroom 24",
        "Warehouse 26",
        "Industrial Plot 27",
        "Co-working Space",
      ]);
      setPropertyType("Office Space 18");
    } else if (propertyCategory === "Rent" && buildingType === "Residential") {
      setPropertyTypes([
        "Apartment",
        "Plot",
        "Villa",
        "Builder Floor",
        "Penthouse",
        "Independent House",
        "PG",
      ]);
      setPropertyType("Apartment");
    }
  }, [propertyCategory, buildingType]);

  const [selectedAmenities, setSelectedAmenities] = useState([]);

  const toggleAmenity = (amenity) => {
    setSelectedAmenities((prev) =>
      prev.includes(amenity)
        ? prev.filter((item) => item !== amenity)
        : [...prev, amenity]
    );
  };

  const [amenitiesList, setAmenitiesList] = useState([]);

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

  const [formData, setFormData] = useState({
    user_id: userId,
    property_name: "",
    mark_as_featured: "No",
    building_type: buildingType,
    property_category_type: propertyCategory,
    user_type: userType,
    property_type: propertyType,
    address: address,
    city_name: city,
    country: country,
    state: state,
    zip_code: zipCode,
    latitude: latitude,
    longitude: longitude,
    property_price: "",
    bhk_type: "",
    bathroom: "",
    area: "",
    area_in: "",
    area_type: "",
    property_description: "",
    units: "",
    furnished_type: "",
    total_floor: "",
    property_floor: "",
    security: "",
    active_status: "",
    available_status: "",
    amenities: "",
    admin_approval: "",
    connect_to_name: "",
    connect_to_no: "",
    connect_to_email: "",
    possession_status: "",
    possession_date: "",
    age_of_property: "",
    covered_parking: "",
    uncovered_parking: "",
    balcony: "",
    power_backup: "",
    facing: "",
    view: "",
    flooring: "",
    property_video: "",
    water_source: "",
    additional_rooms: "",
    lift_availability: "",
    loan_availability: "",
    property_no: "",
    office_space_type: "",
    pantry: "",
    personal_washroom: "",
    ceiling_height: "",
    parking_availability: "",
    seat_type: "",
    number_of_seats_available: "",
    rent: "",
    rent_duration: "",
    maintenance_cost: "",
    maintenance_frequency: "",
    maintenance_included: "",
    security_deposit_type: "",
    custom_deposit_amount: "",
    available_for_company_lease: "",
    available_for: "",
    suited_for: "",
    room_type: "",
    food_available: "",
    food_charges_included: "",
    notice_period: "",
    notice_period_other_days: "",
    electricity_charges_included: "",
    total_beds: "",
    pg_rules: "",
    gate_closing_time: "",
    gate_closing_hour: "",
    pg_services: "",
    min_lockin_period: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = new FormData();

    for (const key in formData) {
      form.append(key, formData[key]);
    }

    try {
      const response = await axios.post(
        `${process.env.REACT_APP_API_URL}/cust_api/post_property`,
        form,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );
      console.log("Success:", response.data);
      toast.success("Property posted successfully!");
    } catch (error) {
      console.error("Error posting property:", error);
      toast.error("Failed to post property.");
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleBuildingTypeChange = (type) => {
    setBuildingType(type);
    setFormData({ ...formData, building_type: type });
  };

  return (
    <>
      <div className="min-h-screen bg-white flex flex-col items-center">
        {/* Navbar */}
        <nav className="w-full bg-gray-200 text-black p-4 flex justify-center items-center">
          <h1 className="text-xl">Add New Property</h1>
        </nav>

        {/* Stepper Navigation */}
        <div className="flex flex-wrap justify-center gap-2 p-3 bg-white w-full">
          {steps.map((step, index) => (
            <button
              key={index}
              className={`px-4 py-2 rounded-full text-sm font-medium transition ${
                activeStep === index
                  ? "bg-gray-200 text-purple-600"
                  : "text-gray-600"
              }`}
              onClick={() => setActiveStep(index)}
            >
              {index + 1}. {step}
            </button>
          ))}
        </div>

        {/* Form Card */}
        <div className="bg-white p-6 w-full max-w-7xl">
          {/* Render Step Content */}
          {activeStep === 0 && (
            <div className="max-w-3xl mx-auto rounded-xl  border border-gray-300 p-3 mb-20">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">
                Basic Details
              </h2>

              {/* Property Name */}
              <div className="mb-4">
                <label className="block text-gray-700 font-medium mb-1">
                  Property Name
                </label>
                <input
                  type="text"
                  placeholder="Enter Name"
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                  value={formData.property_name}
                  onChange={handleInputChange}
                />
              </div>

              {/* Featured Checkbox */}
              <div className="flex items-center mb-4">
                <input
                  type="checkbox"
                  id="featured"
                  className="mr-2 mb-2"
                  checked={formData.mark_as_featured === "Yes"}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      mark_as_featured: e.target.checked ? "Yes" : "No",
                    })
                  }
                />
                <label
                  htmlFor="featured"
                  className="text-gray-700 flex items-center"
                >
                  Mark as featured this property{" "}
                  <IoIosInformationCircle className="text-yellow-500 ml-1 cursor-pointer text-lg" />
                </label>
              </div>

              {/* Property Category */}
              <div className="mb-4">
                <label className="block text-gray-700 font-medium mb-1">
                  Property Category Type
                </label>
                <div className="flex flex-wrap gap-3">
                  {propertyCategories.map((category) => (
                    <button
                      key={category}
                      className={`px-4 py-2 rounded-full border transition ${
                        propertyCategory === category
                          ? "bg-purple-100 text-purple-700 border-purple-500"
                          : "border-gray-300 text-gray-600 hover:bg-gray-100"
                      }`}
                      onClick={() => {
                        setPropertyCategory(category);
                        setFormData({
                          ...formData,
                          property_category_type: category,
                        });
                      }}
                    >
                      {category}
                    </button>
                  ))}
                </div>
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
                      className={`px-4 py-2 rounded-full border transition ${
                        buildingType === type
                          ? "bg-purple-100 text-purple-700 border-purple-500"
                          : "border-gray-300 text-gray-600 hover:bg-gray-100"
                      }`}
                      onClick={() => handleBuildingTypeChange(type)}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              {/* Property Type */}
              <div className="mb-4">
                <label className="block text-gray-700 font-medium mb-1">
                  Property Type
                </label>
                <div className="flex flex-wrap gap-1">
                  {propertyTypes.map((type) => (
                    <button
                      key={type}
                      className={`px-4 py-2 rounded-full border transition ${
                        propertyType === type
                          ? "bg-purple-100 text-purple-700 border-purple-500"
                          : "border-gray-300 text-gray-600 hover:bg-gray-100"
                      }`}
                      onClick={() => {
                        setPropertyType(type);
                        setFormData({ ...formData, property_type: type });
                      }}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeStep === 1 && (
            <div className="max-w-5xl mx-auto bg-white rounded-xl border border-gray-300 p-3 mb-20">
              <h2 className="text-2xl text-gray-900">Property Address</h2>
              <p className="text-gray-500 mt-1">
                Place the listing pin on the map
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                {/* Map Section */}
                <div className="w-full h-80 rounded-lg overflow-hidden bg-gray-200">
                  <LoadScript
                    googleMapsApiKey={GOOGLE_MAPS_API_KEY}
                    libraries={["places"]}
                  >
                    <GoogleMap
                      mapContainerStyle={{ width: "100%", height: "100%" }}
                      center={mapCenter}
                      zoom={14}
                    >
                      <Marker position={mapCenter} />
                    </GoogleMap>
                  </LoadScript>
                </div>

                {/* Address Form */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                          placeholder="Enter Address"
                          value={address}
                          onChange={(e) => setAddress(e.target.value)}
                          className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                        />
                      </Autocomplete>
                    </LoadScript>
                  </div>

                  <div>
                    <label className="text-gray-700 font-medium">Country</label>
                    <select
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                      className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500  outline-none"
                    >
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
                      placeholder="Enter City"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                    />
                  </div>

                  {/* Zip Code */}
                  <div>
                    <label className="text-gray-700 font-medium">Zip</label>
                    <input
                      type="text"
                      placeholder="Zip"
                      value={zipCode}
                      onChange={(e) => setZipCode(e.target.value)}
                      className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeStep === 2 && (
            <div className="max-w-5xl mx-auto bg-white rounded-xl mb-20">
              <div className="border border-gray-300 p-3 mb-3 rounded-xl">
                <h2 className="text-2xl text-gray-900">Property Details</h2>
                <p className="text-gray-500 mt-1">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6 ">
                  <div>
                    <label className="text-gray-700 font-medium">
                      Property Price
                    </label>
                    <input
                      type="text"
                      placeholder="Enter Price"
                      className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                      value={formData.property_price}
                      onChange={handleInputChange}
                    />
                    {/* Suggested Price Card */}
                    <div className="mt-4 p-1 rounded-lg bg-pink-100 flex items-center space-x-1">
                      <span className="text-purple-500">✨</span>
                      <div>
                        <p className="text-gray-800 font-semibold">
                          Rs. 1,40,00,000 - Rs. 2,50,000
                        </p>
                        <p className="text-gray-600 text-sm">
                          Suggested price for your area
                        </p>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="text-gray-700 font-medium">BHK</label>
                    <select
                      className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                      value={formData.bhk_type}
                      onChange={(e) =>
                        setFormData({ ...formData, bhk_type: e.target.value })
                      }
                    >
                      <option>Studio </option>
                      <option>1 RK</option>
                      <option>1 BHK</option>
                      <option>1.5 BHK</option>
                      <option>2 BHK</option>
                      <option>2.5 BHK</option>
                      <option>3 BHK</option>
                      <option>3.5 BHK</option>
                      <option>4 BHK</option>
                      <option>5 BHK</option>
                      <option>6 BHK</option>
                      <option>6+ BHK</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-gray-700 font-medium">
                      Bathroom
                    </label>
                    <select
                      className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                      value={formData.bathroom}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          bathroom: Number(e.target.value),
                        })
                      }
                    >
                      <option value="">Select Bathrooms</option>
                      {[...Array(9)].map((_, index) => (
                        <option key={index + 1} value={index + 1}>
                          {index + 1}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Area Details Section */}
              <div className="border border-gray-300 p-3 mb-3 rounded-xl">
                <h2 className="text-2xl text-gray-900">Area Details</h2>
                <p className="text-gray-500 mt-1">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                  <div>
                    <label className="text-gray-700 font-medium">Area</label>
                    <input
                      type="text"
                      placeholder="Enter Area"
                      className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                      value={formData.area}
                      onChange={handleInputChange}
                    />
                  </div>

                  <div>
                    <label className="text-gray-700 font-medium">Area In</label>
                    <select
                      className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                      value={formData.area_in}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          area_in: e.target.value,
                        })
                      }
                    >
                      <option value="">Select Area Unit</option>
                      <option value="Sq Ft">Sq Ft</option>
                      <option value="Sq Yd">Sq Yd</option>
                      <option value="Sq Mt">Sq Mt</option>
                      <option value="Acre">Acre</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-gray-700 font-medium">
                      Area Type
                    </label>
                    <select
                      className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                      value={formData.area_type}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          area_type: e.target.value,
                        })
                      }
                    >
                      <option value="">Select Area Type</option>
                      <option value="Carpet Area">Carpet Area</option>
                      <option value="Plot Area">Plot Area</option>
                      <option value="Saleable Area">Saleable Area</option>
                      <option value="Built-up Area">Built-up Area</option>
                    </select>
                  </div>
                </div>
              </div>
              <div className="border border-gray-300 p-3 mb-3 rounded-xl">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                  <div>
                    <label className="text-gray-700 font-medium">Status</label>
                    <select
                      className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          possession_status: e.target.value,  
                        })
                      }
                    >
                      <option value="">Select Status</option>
                      <option value="Ready To Move">Ready To Move</option>
                      <option value="Under Construction">
                        Under Construction
                      </option>
                    </select>
                  </div>

                  <div>
                    <label className="text-gray-700 font-medium">
                      Developer
                    </label>
                    <input
                      type="text"
                      className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                      value={formData.developer}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div>
                    <label className="text-gray-700 font-medium">
                      Project Type
                    </label>
                    <input
                      type="text"
                      className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                      value={formData.project_type}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div>
                    <label className="text-gray-700 font-medium">
                      Floor Number
                    </label>
                    <input
                      type="text"
                      className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                      value={formData.property_floor}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div>
                    <label className="text-gray-700 font-medium">
                      Total Floor
                    </label>
                    <input
                      type="text"
                      className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                      value={formData.total_floor}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div>
                    <label className="text-gray-700 font-medium">
                      Transaction Type
                    </label>
                    <input
                      type="text"
                      className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                      value={formData.transaction_type}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div>
                    <label className="text-gray-700 font-medium">
                      Additional Rooms
                    </label>
                    <input
                      type="text"
                      className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                      value={formData.additional_rooms}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div>
                    <label className="text-gray-700 font-medium">Facing</label>
                    <select
                      className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                      value={formData.facing}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          facing: e.target.value,
                        })
                      }
                    >
                      <option value="">Select Facing</option>
                      <option value="East">East</option>
                      <option value="West">West</option>
                      <option value="North">North</option>
                      <option value="South">South</option>
                      <option value="North East">North East</option>
                      <option value="North West">North West</option>
                      <option value="South East">South East</option>
                      <option value="South West">South West</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-gray-700 font-medium">
                      Furnishing Type
                    </label>
                    <select
                      className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          furnished_type: e.target.value,
                        })
                      }
                    >
                      <option value="">Select Furnishing Type</option>
                      <option value="Furnished">Furnished</option>
                      <option value="UnFurnished">UnFurnished</option>
                      <option value="SemiFurnished">SemiFurnished</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-gray-700 font-medium">
                      Age of Property
                    </label>
                    <select
                      className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                      value={formData.age_of_property}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          age_of_property: e.target.value,
                        })
                      }
                    >
                      <option value="">Select Age of Property</option>
                      <option value="0-1">0-1</option>
                      <option value="2-4">2-4</option>
                      <option value="5-7">5-7</option>
                      <option value="8-10">8-10</option>
                      <option value="10+">10+</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-gray-700 font-medium">
                      Covered Parking
                    </label>
                    <select
                      className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                      value={formData.covered_parking}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          covered_parking: e.target.value,
                        })
                      }
                    >
                      <option value="">Select Covered Parking</option>
                      <option value="1">1</option>
                      <option value="2">2</option>
                      <option value="3">3</option>
                      <option value="4">4</option>
                      <option value="5">5</option>
                      <option value="6">6</option>
                      <option value="6+">6+</option>
                      <option value="NA">NA</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-gray-700 font-medium">
                      Uncovered Parking
                    </label>
                    <select
                      className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                      value={formData.uncovered_parking}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          uncovered_parking: e.target.value,
                        })
                      }
                    >
                      <option value="">Select Uncovered Parking</option>
                      <option value="1">1</option>
                      <option value="2">2</option>
                      <option value="3">3</option>
                      <option value="4">4</option>
                      <option value="5">5</option>
                      <option value="6">6</option>
                      <option value="6+">6+</option>
                      <option value="NA">NA</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-gray-700 font-medium">Balcony</label>
                    <input
                      type="text"
                      className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                      value={formData.balcony}
                      onChange={handleInputChange}
                    />
                  </div>

                  <div>
                    <label className="text-gray-700 font-medium">
                      Power Backup
                    </label>
                    <select
                      className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                      value={formData.power_backup}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          power_backup: e.target.value,
                        })
                      }
                    >
                      <option value="">Select Power Backup</option>
                      <option value="No Back-up">No Back-up</option>
                      <option value="Available">Available</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-gray-700 font-medium">View</label>
                    <select
                      className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                      value={formData.view}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          view: e.target.value,
                        })
                      }
                    >
                      <option value="">Select View</option>
                      <option value="Beach View">Beach View</option>
                      <option value="Garden View">Garden View</option>
                      <option value="Golf View">Golf View</option>
                      <option value="Lake View">Lake View</option>
                      <option value="Park View">Park View</option>
                      <option value="Road View">Road View</option>
                      <option value="Community View">Community View</option>
                      <option value="Pool View">Pool View</option>
                      <option value="Creek View">Creek View</option>
                      <option value="Sea View">Sea View</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-gray-700 font-medium">
                      Flooring
                    </label>
                    <select
                      className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                      value={formData.flooring}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          flooring: e.target.value,
                        })
                      }
                    >
                      <option value="">Select Flooring</option>
                      <option value="Marble">Marble</option>
                      <option value="Concrete">Concrete</option>
                      <option value="Cemented">Cemented</option>
                      <option value="Carpeted">Carpeted</option>
                      <option value="Wooden">Wooden</option>
                      <option value="Others">Others</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-gray-700 font-medium">
                      Water Source
                    </label>
                    <input
                      type="text"
                      placeholder="Enter Water Source"
                      className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                      value={formData.water_source}
                      onChange={handleInputChange}
                    />
                  </div>

                  <div>
                    <label className="text-gray-700 font-medium">
                      Lift Availability
                    </label>
                    <select
                      className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                      value={formData.lift_availability}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          lift_availability: e.target.value,
                        })
                      }
                    >
                      <option value="">Select Lift Availability</option>
                      <option value="Yes">Yes</option>
                      <option value="No">No</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-gray-700 font-medium">
                      Loan Availability
                    </label>
                    <select
                      className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                      value={formData.loan_availability}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          loan_availability: e.target.value,
                        })
                      }
                    >
                      <option value="">Select Loan Availability</option>
                      <option value="Yes">Yes</option>
                      <option value="No">No</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-gray-700 font-medium">
                      Office Space Type
                    </label>
                    <input
                      type="text"
                      placeholder="Enter Office Space Type"
                      className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-gray-700 font-medium">Pantry</label>
                    <input
                      type="text"
                      placeholder="Enter Pantry Info"
                      className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-gray-700 font-medium">
                      Personal Washroom
                    </label>
                    <input
                      type="text"
                      placeholder="Enter Washroom Info"
                      className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-gray-700 font-medium">
                      Ceiling Height
                    </label>
                    <input
                      type="text"
                      placeholder="Enter Ceiling Height"
                      className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-gray-700 font-medium">
                      Seat Type
                    </label>
                    <input
                      type="text"
                      placeholder="Enter Seat Type"
                      className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-gray-700 font-medium">
                      Number of Seats Available
                    </label>
                    <input
                      type="text"
                      placeholder="Enter Available Seats"
                      className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-gray-700 font-medium">Rent</label>
                    <input
                      type="text"
                      placeholder="Enter Rent Amount"
                      className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-gray-700 font-medium">
                      Rent Duration
                    </label>
                    <input
                      type="text"
                      placeholder="Enter Rent Duration"
                      className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-gray-700 font-medium">
                      Maintenance Cost
                    </label>
                    <input
                      type="text"
                      placeholder="Enter Maintenance Cost"
                      className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-gray-700 font-medium">
                      Maintenance Frequency
                    </label>
                    <input
                      type="text"
                      placeholder="Enter Maintenance Frequency"
                      className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-gray-700 font-medium">
                      Maintenance Included
                    </label>
                    <input
                      type="text"
                      placeholder="Yes / No"
                      className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-gray-700 font-medium">
                      Security Deposit Type
                    </label>
                    <input
                      type="text"
                      placeholder="Enter Deposit Type"
                      className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-gray-700 font-medium">
                      Custom Deposit Amount
                    </label>
                    <input
                      type="text"
                      placeholder="Enter Deposit Amount"
                      className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-gray-700 font-medium">
                      Available for Company Lease
                    </label>
                    <input
                      type="text"
                      placeholder="Yes / No"
                      className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-gray-700 font-medium">
                      Available For
                    </label>
                    <input
                      type="text"
                      placeholder="Enter Availability Info"
                      className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-gray-700 font-medium">
                      Suited For
                    </label>
                    <input
                      type="text"
                      placeholder="Enter Suited For Info"
                      className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-gray-700 font-medium">
                      Room Type
                    </label>
                    <input
                      type="text"
                      placeholder="Enter Room Type"
                      className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-gray-700 font-medium">
                      Food Available
                    </label>
                    <input
                      type="text"
                      placeholder="Yes / No"
                      className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-gray-700 font-medium">
                      Food Charges Included
                    </label>
                    <input
                      type="text"
                      placeholder="Yes / No"
                      className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-gray-700 font-medium">
                      Notice Period
                    </label>
                    <input
                      type="text"
                      placeholder="Enter Notice Period in Days"
                      className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-gray-700 font-medium">
                      Notice Period (Other Days)
                    </label>
                    <input
                      type="text"
                      placeholder="Enter Alternative Notice Period"
                      className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-gray-700 font-medium">
                      Electricity Charges Included
                    </label>
                    <input
                      type="text"
                      placeholder="Yes / No"
                      className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-gray-700 font-medium">
                      Total Beds
                    </label>
                    <input
                      type="text"
                      placeholder="Enter Total Beds Count"
                      className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-gray-700 font-medium">
                      PG Rules
                    </label>
                    <input
                      type="text"
                      placeholder="Enter PG Rules"
                      className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-gray-700 font-medium">
                      Gate Closing Time
                    </label>
                    <input
                      type="text"
                      placeholder="Enter Gate Closing Time"
                      className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-gray-700 font-medium">
                      Gate Closing Hour
                    </label>
                    <input
                      type="text"
                      placeholder="Enter Closing Hour (e.g., 10 PM)"
                      className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-gray-700 font-medium">
                      PG Services
                    </label>
                    <input
                      type="text"
                      placeholder="Enter PG Services"
                      className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-gray-700 font-medium">
                      Min Lock-in Period
                    </label>
                    <input
                      type="text"
                      placeholder="Enter Lock-in Period"
                      className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-gray-700 font-medium">
                      Parking Availability
                    </label>
                    <input
                      type="text"
                      placeholder="Enter Parking Info"
                      className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                    />
                  </div>
                </div>
              </div>
              <div className="max-w-7xl mx-auto bg-white rounded-xl p-3 border mb-16">
                {/* Header Section */}
                <div className="mb-6">
                  <h2 className="text-2xl font-semibold text-gray-900">
                    Property Info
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
                      About Property
                    </label>
                    <input
                      type="text"
                      className="w-full border rounded-md p-3 text-gray-700 focus:ring-2 focus:ring-purple-500 outline-none"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeStep === 3 && (
            <div className="max-w-5xl mx-auto bg-white rounded-xl border border-gray-300 p-3 mb-3">
              <div>
                <h2 className="text-2xl text-gray-900">Amenities</h2>
                <p className="text-gray-500 mt-1">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit
                </p>
              </div>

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
                      className={`text-gray-700 ${
                        selectedAmenities.includes(amenity)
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
          )}

          {activeStep === 4 && (
            <div className="max-w-5xl mx-auto p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
                {/* Upload Property Cover Photo */}
                <div className="bg-white rounded-xl p-6 border-1 border-gray-200">
                  <h2 className="text-xl text-gray-900">
                    Upload property cover photo
                  </h2>
                  <p className="text-gray-500 mt-1">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit
                  </p>
                  <div className="border-dashed border-2 border-gray-300 rounded-lg p-6 flex flex-col items-center mt-4">
                    <div className="text-gray-400 text-8xl">
                      <MdOutlineDriveFolderUpload />
                    </div>
                    <p className="text-gray-500 mt-2">Drag and Drop Image Or</p>
                    <button className="mt-2 bg-purple-600 text-white px-4 py-2 rounded-md hover:bg-purple-700">
                      + Add Photos
                    </button>
                    <p className="text-xs text-gray-400 mt-2 text-center">
                      Property listing with more than 5 images get 3x more
                      views.
                      <br />
                      Accepted formats: .jpg, .gif, .bmp, .png | Max size: 10MB
                    </p>
                  </div>
                  {/* Uploaded Images Grid */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6">
                    {images.map((image, index) => (
                      <div key={index} className="relative">
                        <img
                          src={image}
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
                  </div>
                </div>

                {/* Upload Video Section */}
                <div className="flex flex-col gap-6">
                  <div className="bg-white rounded-xl p-6 border-1 border-gray-200">
                    <h2 className="text-xl text-gray-900">Upload Video</h2>
                    <p className="text-gray-500 mt-1">
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit
                    </p>
                    <button className="mt-4 bg-purple-600 text-white px-4 py-2 rounded-md hover:bg-purple-700">
                      Upload Video
                    </button>
                  </div>

                  <div className="bg-white rounded-xl p-6 border-1 border-gray-200">
                    <h2 className="text-xl text-gray-900">Video Option</h2>
                    <p className="text-gray-500 mt-1">
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit
                    </p>
                    <div className="mt-4 flex gap-4">
                      <div className="w-1/2">
                        <label className="block mb-2 text-gray-700">
                          Upload Video
                        </label>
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
                        <label className="block mb-2 text-gray-700">
                          Enter Video URL
                        </label>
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
                {/* Upload Property Photos */}
                <div className="bg-white rounded-xl p-6 border-1 border-gray-200">
                  <h2 className="text-xl text-gray-900">
                    Upload photos of your property
                  </h2>
                  <p className="text-gray-500 mt-1">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit
                  </p>

                  <div className="border-dashed border-2 border-gray-300 rounded-lg p-8 flex flex-col items-center mt-4">
                    <div className="text-gray-400 text-8xl">
                      <MdOutlineDriveFolderUpload />
                    </div>
                    <p className="text-gray-700 mt-2">Drag and Drop Image Or</p>
                    <button className="mt-3 bg-purple-600 text-white px-4 py-2 rounded-md hover:bg-purple-700">
                      + Add Photos
                    </button>
                    <p className="text-xs text-gray-400 mt-2 text-center">
                      Property listing with more than 5 images gets 3x more
                      views.
                      <br />
                      Accepted formats: .jpg, .gif, .bmp, .png | Max size: 10MB
                    </p>
                  </div>

                  {/* Uploaded Images Grid */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6">
                    {images.map((image, index) => (
                      <div key={index} className="relative">
                        <img
                          src={image}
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
                  </div>
                </div>

                {/* Virtual Tour Section */}
                <div className="flex flex-col gap-6">
                  <div className="bg-white rounded-xl p-6 border-1 border-gray-200">
                    <h2 className="text-xl font-semibold text-gray-900">
                      Virtual Tour
                    </h2>
                    <p className="text-gray-500 mt-1">
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit
                    </p>

                    <label className="block text-gray-700 font-medium mt-4">
                      Virtual Tour
                    </label>
                    <input
                      type="text"
                      placeholder="Enter virtual tour link..."
                      className="mt-2 w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                    />
                  </div>
                </div>
              </div>
            </div>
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
              <button className="bg-green-600 text-white px-5 py-2 rounded-lg hover:bg-green-700">
                Submit
              </button>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default AddNewProperty;