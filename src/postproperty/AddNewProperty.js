import React, { useState, useEffect, useRef } from "react";
import { IoIosInformationCircle } from "react-icons/io";
import { Trash } from "lucide-react"; // Using Lucide Icons for delete button
import { MdOutlineDriveFolderUpload } from "react-icons/md";
import axios from "axios";
import { GoogleMap, LoadScript, Marker, Autocomplete } from "@react-google-maps/api";

const AddNewProperty = () => {

  const [mapCenter, setMapCenter] = useState({ lat: 18.5204, lng: 73.8567 });
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [country, setCountry] = useState('');
  const [zipCode, setZipCode] = useState('');
  const [latitude, setLatitude] = useState('');
  const [longitude, setLongitude] = useState('');
  const autoCompleteRef = useRef(null);
  const GOOGLE_MAPS_API_KEY = "AIzaSyCY4i1-nQFNVTSYetMw7aofzBRwGvCH_Ms";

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
  const propertyCategories = ["Buy", "Rent",];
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
        "Co-working Space"
      ]);
      setPropertyType("Office Space 18");
    } else if (propertyCategory === "Buy" && buildingType === "Residential") {
      setPropertyTypes([
        "Apartment",
        "Plot",
        "Villa",
        "Builder Floor",
        "Penthouse",
        "Independent House"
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
        "Co-working Space"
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
        "PG"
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
        <nav className="w-full bg-gray-200 text-black p-4 flex justify-center items-center">
          <h1 className="text-xl">Add New Property</h1>
        </nav>

        {/* Stepper Navigation */}
        <div className="flex flex-wrap justify-center gap-2 p-3 bg-white w-full">
          {steps.map((step, index) => (
            <button
              key={index}
              className={`px-4 py-2 rounded-full text-sm font-medium transition ${activeStep === index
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
                  Mark as featured this property{" "}
                  <IoIosInformationCircle className="text-yellow-500 ml-1 cursor-pointer text-lg" />
                </label>
              </div>


              {/* Property Category */}
              <div className="mb-4">
                <label className="block text-gray-700 font-medium mb-1">Property Category Type</label>
                <div className="flex flex-wrap gap-3">
                  {propertyCategories.map((category) => (
                    <button
                      key={category}
                      className={`px-4 py-2 rounded-full border transition ${propertyCategory === category
                        ? "bg-purple-100 text-purple-700 border-purple-500"
                        : "border-gray-300 text-gray-600 hover:bg-gray-100"}`}
                      onClick={() => setPropertyCategory(category)}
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
                  Property Type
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

                {/* Address Form */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="col-span-2">
                    <label className="text-gray-700 font-medium">Address</label>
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
                      className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500"
                    />
                    {/* Suggested Price Card */}
                    <div className="mt-4 p-1 rounded-lg bg-pink-100 flex items-center space-x-1">
                      <span className="text-purple-500">✨</span>
                      <div>
                        <p className="text-gray-800 font-semibold">Rs. 1,40,00,000 - Rs. 2,50,000</p>
                        <p className="text-gray-600 text-sm">Suggested price for your area</p>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="text-gray-700 font-medium">BHK</label>
                    <select className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500">
                      <option>1 BHK</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-gray-700 font-medium">
                      Bathroom
                    </label>
                    <select className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500">
                      <option>1</option>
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
                      className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500"
                    />
                  </div>

                  <div>
                    <label className="text-gray-700 font-medium">Area In</label>
                    <select className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500">
                      <option>Sq.ft</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-gray-700 font-medium">
                      Area Type
                    </label>
                    <select className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500">
                      <option>Carpet Area</option>
                    </select>
                  </div>
                </div>
              </div>
              <div className="border border-gray-300 p-3 mb-3 rounded-xl">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                  <div>
                    <label className="text-gray-700 font-medium">Status</label>
                    <input
                      type="text"
                      placeholder="Enter Area"
                      className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500"
                    />
                  </div>

                  <div>
                    <label className="text-gray-700 font-medium">
                      Developer
                    </label>
                    <input
                      type="text"
                      placeholder="Enter Area"
                      className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500"
                    />
                  </div>
                  <div>
                    <label className="text-gray-700 font-medium">
                      Project Type
                    </label>
                    <input
                      type="text"
                      placeholder="Enter Area"
                      className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500"
                    />
                  </div>
                  <div>
                    <label className="text-gray-700 font-medium">
                      Floor Number
                    </label>
                    <input
                      type="text"
                      placeholder="Enter Area"
                      className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500"
                    />
                  </div>
                  <div>
                    <label className="text-gray-700 font-medium">
                      Total Floor
                    </label>
                    <input
                      type="text"
                      placeholder="Enter Area"
                      className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500"
                    />
                  </div>
                  <div>
                    <label className="text-gray-700 font-medium">
                      Transaction Type
                    </label>
                    <input
                      type="text"
                      placeholder="Enter Area"
                      className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500"
                    />
                  </div>
                  <div>
                    <label className="text-gray-700 font-medium">
                      Additional Rooms
                    </label>
                    <input
                      type="text"
                      placeholder="Enter Area"
                      className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500"
                    />
                  </div>
                  <div>
                    <label className="text-gray-700 font-medium">Facing</label>
                    <input
                      type="text"
                      placeholder="Enter Area"
                      className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500"
                    />
                  </div>
                  <div>
                    <label className="text-gray-700 font-medium">
                      Furnishing Type
                    </label>
                    <input
                      type="text"
                      placeholder="Enter Area"
                      className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500"
                    />
                  </div>
                  <div>
                    <label className="text-gray-700 font-medium">Property Floor</label>
                    <input type="text" placeholder="Enter Property Floor" className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500" />
                  </div>

                  <div>
                    <label className="text-gray-700 font-medium">Age of Property</label>
                    <input type="text" placeholder="Enter Age of Property" className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500" />
                  </div>

                  <div>
                    <label className="text-gray-700 font-medium">Covered Parking</label>
                    <input type="text" placeholder="Enter Covered Parking" className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500" />
                  </div>

                  <div>
                    <label className="text-gray-700 font-medium">Uncovered Parking</label>
                    <input type="text" placeholder="Enter Uncovered Parking" className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500" />
                  </div>

                  <div>
                    <label className="text-gray-700 font-medium">Balcony</label>
                    <input type="text" placeholder="Enter Balcony Count" className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500" />
                  </div>

                  <div>
                    <label className="text-gray-700 font-medium">Power Backup</label>
                    <input type="text" placeholder="Enter Power Backup Info" className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500" />
                  </div>

                  <div>
                    <label className="text-gray-700 font-medium">Facing</label>
                    <input type="text" placeholder="Enter Facing Direction" className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500" />
                  </div>

                  <div>
                    <label className="text-gray-700 font-medium">View</label>
                    <input type="text" placeholder="Enter View Info" className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500" />
                  </div>

                  <div>
                    <label className="text-gray-700 font-medium">Flooring</label>
                    <input type="text" placeholder="Enter Flooring Type" className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500" />
                  </div>

                  <div>
                    <label className="text-gray-700 font-medium">Water Source</label>
                    <input type="text" placeholder="Enter Water Source" className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500" />
                  </div>

                  <div>
                    <label className="text-gray-700 font-medium">Additional Rooms</label>
                    <input type="text" placeholder="Enter Additional Rooms" className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500" />
                  </div>

                  <div>
                    <label className="text-gray-700 font-medium">Lift Availability</label>
                    <input type="text" placeholder="Enter Lift Availability" className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500" />
                  </div>

                  <div>
                    <label className="text-gray-700 font-medium">Loan Availability</label>
                    <input type="text" placeholder="Enter Loan Availability" className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500" />
                  </div>

                  <div>
                    <label className="text-gray-700 font-medium">Property Number</label>
                    <input type="text" placeholder="Enter Property Number" className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500" />
                  </div>

                  <div>
                    <label className="text-gray-700 font-medium">Office Space Type</label>
                    <input type="text" placeholder="Enter Office Space Type" className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500" />
                  </div>

                  <div>
                    <label className="text-gray-700 font-medium">Pantry</label>
                    <input type="text" placeholder="Enter Pantry Info" className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500" />
                  </div>

                  <div>
                    <label className="text-gray-700 font-medium">Personal Washroom</label>
                    <input type="text" placeholder="Enter Washroom Info" className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500" />
                  </div>

                  <div>
                    <label className="text-gray-700 font-medium">Ceiling Height</label>
                    <input type="text" placeholder="Enter Ceiling Height" className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500" />
                  </div>
                  <div>
                    <label className="text-gray-700 font-medium">Seat Type</label>
                    <input type="text" placeholder="Enter Seat Type" className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500" />
                  </div>

                  <div>
                    <label className="text-gray-700 font-medium">Number of Seats Available</label>
                    <input type="text" placeholder="Enter Available Seats" className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500" />
                  </div>

                  <div>
                    <label className="text-gray-700 font-medium">Rent</label>
                    <input type="text" placeholder="Enter Rent Amount" className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500" />
                  </div>

                  <div>
                    <label className="text-gray-700 font-medium">Rent Duration</label>
                    <input type="text" placeholder="Enter Rent Duration" className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500" />
                  </div>

                  <div>
                    <label className="text-gray-700 font-medium">Maintenance Cost</label>
                    <input type="text" placeholder="Enter Maintenance Cost" className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500" />
                  </div>

                  <div>
                    <label className="text-gray-700 font-medium">Maintenance Frequency</label>
                    <input type="text" placeholder="Enter Maintenance Frequency" className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500" />
                  </div>

                  <div>
                    <label className="text-gray-700 font-medium">Maintenance Included</label>
                    <input type="text" placeholder="Yes / No" className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500" />
                  </div>

                  <div>
                    <label className="text-gray-700 font-medium">Security Deposit Type</label>
                    <input type="text" placeholder="Enter Deposit Type" className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500" />
                  </div>

                  <div>
                    <label className="text-gray-700 font-medium">Custom Deposit Amount</label>
                    <input type="text" placeholder="Enter Deposit Amount" className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500" />
                  </div>

                  <div>
                    <label className="text-gray-700 font-medium">Available for Company Lease</label>
                    <input type="text" placeholder="Yes / No" className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500" />
                  </div>

                  <div>
                    <label className="text-gray-700 font-medium">Available For</label>
                    <input type="text" placeholder="Enter Availability Info" className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500" />
                  </div>

                  <div>
                    <label className="text-gray-700 font-medium">Suited For</label>
                    <input type="text" placeholder="Enter Suited For Info" className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500" />
                  </div>

                  <div>
                    <label className="text-gray-700 font-medium">Room Type</label>
                    <input type="text" placeholder="Enter Room Type" className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500" />
                  </div>

                  <div>
                    <label className="text-gray-700 font-medium">Food Available</label>
                    <input type="text" placeholder="Yes / No" className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500" />
                  </div>

                  <div>
                    <label className="text-gray-700 font-medium">Food Charges Included</label>
                    <input type="text" placeholder="Yes / No" className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500" />
                  </div>

                  <div>
                    <label className="text-gray-700 font-medium">Notice Period</label>
                    <input type="text" placeholder="Enter Notice Period in Days" className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500" />
                  </div>

                  <div>
                    <label className="text-gray-700 font-medium">Notice Period (Other Days)</label>
                    <input type="text" placeholder="Enter Alternative Notice Period" className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500" />
                  </div>

                  <div>
                    <label className="text-gray-700 font-medium">Electricity Charges Included</label>
                    <input type="text" placeholder="Yes / No" className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500" />
                  </div>

                  <div>
                    <label className="text-gray-700 font-medium">Total Beds</label>
                    <input type="text" placeholder="Enter Total Beds Count" className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500" />
                  </div>

                  <div>
                    <label className="text-gray-700 font-medium">PG Rules</label>
                    <input type="text" placeholder="Enter PG Rules" className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500" />
                  </div>

                  <div>
                    <label className="text-gray-700 font-medium">Gate Closing Time</label>
                    <input type="text" placeholder="Enter Gate Closing Time" className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500" />
                  </div>

                  <div>
                    <label className="text-gray-700 font-medium">Gate Closing Hour</label>
                    <input type="text" placeholder="Enter Closing Hour (e.g., 10 PM)" className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500" />
                  </div>

                  <div>
                    <label className="text-gray-700 font-medium">PG Services</label>
                    <input type="text" placeholder="Enter PG Services" className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500" />
                  </div>

                  <div>
                    <label className="text-gray-700 font-medium">Min Lock-in Period</label>
                    <input type="text" placeholder="Enter Lock-in Period" className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500" />
                  </div>

                  <div>
                    <label className="text-gray-700 font-medium">Parking Availability</label>
                    <input type="text" placeholder="Enter Parking Info" className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500" />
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

























// import React, { useState, useEffect } from "react";
// import { IoIosInformationCircle } from "react-icons/io";
// import { Trash } from "lucide-react"; // Using Lucide Icons for delete button
// import { MdOutlineDriveFolderUpload } from "react-icons/md";
// import axios from "axios";

// const AddNewProperty = () => {


//   const steps = [
//     "Basic Info",
//     "Address",
//     "Property Details",
//     "Amenities",
//     "Photos / Videos",
//   ];
//   const [activeStep, setActiveStep] = useState(0);

//   const nextStep = () =>
//     setActiveStep((prev) => Math.min(prev + 1, steps.length - 1));
//   const prevStep = () => setActiveStep((prev) => Math.max(prev - 1, 0));

//   const [buildingType, setBuildingType] = useState("Residential");
//   const [propertyType, setPropertyType] = useState("Apartment");

//   const buildingTypes = ["Residential", "Commercial"];
//   const [propertyTypes, setPropertyTypes] = useState([
//     "Apartment",
//     "Plot",
//     "Villa",
//     "Builder Floor",
//     "Penthouse",
//     "Independent House",
//   ]);


//   useEffect(() => {
//     if (buildingType === "Commercial") {
//       setPropertyTypes([
//         "Office Space 18",
//         "Shop 20",
//         "Land 22",
//         "Office Space in IT/SEZ 22",
//         "Showroom 24",
//         "Warehouse 26",
//         "Industrial Plot 27",
//         "Co-working Space",
//       ]);
//       setPropertyType("Office Space 18"); // Set default property type for Commercial
//     } else {
//       setPropertyTypes([
//         "Apartment",
//         "Plot",
//         "Villa",
//         "Builder Floor",
//         "Penthouse",
//         "Independent House",
//       ]);
//       setPropertyType("Apartment"); // Set default property type for Residential
//     }
//   }, [buildingType]);

//   const [selectedAmenities, setSelectedAmenities] = useState([]);



//   // State for dynamic fields in the 3rd step
//   const [dynamicFields, setDynamicFields] = useState({
//     price: "",
//     bhk: "1 BHK",
//     bathroom: "1",
//     area: "",
//     areaIn: "Sq.ft",
//     areaType: "Carpet Area",
//     status: "",
//     developer: "",
//     projectType: "",
//     floorNumber: "",
//     totalFloor: "",
//     transactionType: "",
//     additionalRooms: "pooja room",
//     facing: "",
//     furnishingType: "",
//   });

//   // Update dynamic fields based on buildingType and propertyType
//   useEffect(() => {
//     if (buildingType === "Residential") {
//       switch (propertyType) {
//         case "Apartment":
//           setDynamicFields({
//             ...dynamicFields,
//             bhk: "1 BHK",
//             bathroom: "1",
//             areaType: "Carpet Area",
//             transactionType: "Sale",
//             furnishingType: "Semi-Furnished",
//           });
//           break;

//         case "Villa":
//           setDynamicFields({
//             ...dynamicFields,
//             bhk: "3 BHK",
//             bathroom: "3",
//             areaType: "Super Built-Up Area",
//             transactionType: "Sale",
//             furnishingType: "Fully Furnished",
//           });
//           break;

//         case "Independent House":
//           setDynamicFields({
//             ...dynamicFields,
//             bhk: "4 BHK",
//             bathroom: "4",
//             areaType: "Plot Area",
//             transactionType: "Sale",
//             furnishingType: "Unfurnished",
//           });
//           break;

//         default:
//           // Default fields for other property types
//           setDynamicFields({
//             ...dynamicFields,
//             bhk: "2 BHK",
//             bathroom: "2",
//             areaType: "Carpet Area",
//             transactionType: "Sale",
//             furnishingType: "Semi-Furnished",
//           });
//       }
//     } else if (buildingType === "Commercial") {
//       switch (propertyType) {
//         case "Office Space 18":
//           setDynamicFields({
//             ...dynamicFields,
//             bhk: "Open Space",
//             bathroom: "2",
//             areaType: "Built-Up Area",
//             transactionType: "Lease",
//             furnishingType: "Unfurnished",
//           });
//           break;

//         case "Shop 20":
//           setDynamicFields({
//             ...dynamicFields,
//             bhk: "1 Room",
//             bathroom: "1",
//             areaType: "Built-Up Area",
//             transactionType: "Lease",
//             furnishingType: "Unfurnished",
//           });
//           break;

//         case "Warehouse 26":
//           setDynamicFields({
//             ...dynamicFields,
//             bhk: "Open Space",
//             bathroom: "1",
//             areaType: "Industrial Area",
//             transactionType: "Lease",
//             furnishingType: "Unfurnished",
//           });
//           break;

//         default:

//       }
//     }
//   }, [buildingType, propertyType]);

//   const toggleAmenity = (amenity) => {
//     setSelectedAmenities((prev) =>
//       prev.includes(amenity)
//         ? prev.filter((item) => item !== amenity)
//         : [...prev, amenity]
//     );
//   };

//   const amenitiesList = [
//     "Air Conditioning",
//     "Lawn",
//     "Refrigerator",
//     "Washer",
//     "Amenities Name",
//     "Dryer",
//     "Microwave",
//     "Swimming Pool",
//     "Gym",
//     "Amenities Name",
//     "Outdoor Shower",
//     "TV Cable",
//     "Lawn",
//     "Washer",
//     "Amenities Name",
//   ];

//   const [videoURL, setVideoURL] = useState("");
//   const [videoSource, setVideoSource] = useState("Youtube Video");

//   const [images, setImages] = useState([
//     "https://images.pexels.com/photos/53610/large-home-residential-house-architecture-53610.jpeg?auto=compress&cs=tinysrgb&w=600",
//     "https://images.pexels.com/photos/53610/large-home-residential-house-architecture-53610.jpeg?auto=compress&cs=tinysrgb&w=600",
//     "https://images.pexels.com/photos/53610/large-home-residential-house-architecture-53610.jpeg?auto=compress&cs=tinysrgb&w=600",
//     "https://images.pexels.com/photos/53610/large-home-residential-house-architecture-53610.jpeg?auto=compress&cs=tinysrgb&w=600",
//   ]);

//   const handleDelete = (index) => {
//     const updatedImages = images.filter((_, i) => i !== index);
//     setImages(updatedImages);
//   };

//   return (
//     <>
//       <div className="min-h-screen bg-white flex flex-col items-center">
//         {/* Navbar */}
//         <nav className="w-full bg-gray-200 text-black p-4 flex justify-center items-center">
//           <h1 className="text-xl">Add New Property</h1>
//         </nav>

//         {/* Stepper Navigation */}
//         <div className="flex flex-wrap justify-center gap-2 p-3 bg-white w-full">
//           {steps.map((step, index) => (
//             <button
//               key={index}
//               className={`px-4 py-2 rounded-full text-sm font-medium transition ${activeStep === index
//                 ? "bg-gray-200 text-purple-600"
//                 : "text-gray-600"
//                 }`}
//               onClick={() => setActiveStep(index)}
//             >
//               {index + 1}. {step}
//             </button>
//           ))}
//         </div>

//         {/* Form Card */}
//         <div className="bg-white p-6 w-full max-w-7xl">
//           {/* Render Step Content */}
//           {activeStep === 0 && (
//             <div className="max-w-3xl mx-auto rounded-xl  border border-gray-300 p-3 mb-20">
//               <h2 className="text-xl font-semibold text-gray-800 mb-4">
//                 Basic Details
//               </h2>

//               {/* Property Name */}
//               <div className="mb-4">
//                 <label className="block text-gray-700 font-medium mb-1">
//                   Property Name
//                 </label>
//                 <input
//                   type="text"
//                   placeholder="Enter Name"
//                   className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-500"
//                 />
//               </div>

//               {/* Featured Checkbox */}
//               <div className="flex items-center mb-4">
//                 <input type="checkbox" id="featured" className="mr-2 mb-2" />
//                 <label
//                   htmlFor="featured"
//                   className="text-gray-700 flex items-center"
//                 >
//                   Mark as featured this property{" "}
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
//                       className={`px-4 py-2 rounded-full border transition ${buildingType === type
//                         ? "bg-purple-100 text-purple-700 border-purple-500"
//                         : "border-gray-300 text-gray-600 hover:bg-gray-100"
//                         }`}
//                       onClick={() => setBuildingType(type)}
//                     >
//                       {type}
//                     </button>
//                   ))}
//                 </div>
//               </div>

//               {/* Property Type */}
//               <div className="mb-4">
//                 <label className="block text-gray-700 font-medium mb-1">
//                   Property Type
//                 </label>
//                 <div className="flex flex-wrap gap-1">
//                   {propertyTypes.map((type) => (
//                     <button
//                       key={type}
//                       className={`px-4 py-2 rounded-full border transition ${propertyType === type
//                         ? "bg-purple-100 text-purple-700 border-purple-500"
//                         : "border-gray-300 text-gray-600 hover:bg-gray-100"
//                         }`}
//                       onClick={() => setPropertyType(type)}
//                     >
//                       {type}
//                     </button>
//                   ))}
//                 </div>
//               </div>
//             </div>
//           )}

//           {activeStep === 1 && (
//             <div className="max-w-5xl mx-auto bg-white rounded-xl border border-gray-300 p-3 mb-20">
//               <h2 className="text-2xl text-gray-900">Property Address</h2>
//               <p className="text-gray-500 mt-1">
//                 Place the listing pin on the map
//               </p>

//               <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
//                 {/* Map Section */}
//                 <div className="w-full h-80 rounded-lg overflow-hidden bg-gray-200">
//                   <img
//                     src="https://via.placeholder.com/400x250"
//                     alt="Map"
//                     className="w-full h-full object-cover"
//                   />
//                 </div>

//                 {/* Address Form */}
//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                   <div className="col-span-2">
//                     <label className="text-gray-700 font-medium">Address</label>
//                     <input
//                       type="text"
//                       placeholder="Enter Address"
//                       className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500"
//                     />
//                   </div>

//                   <div>
//                     <label className="text-gray-700 font-medium">Country</label>
//                     <select className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500">
//                       <option>Country</option>
//                     </select>
//                   </div>

//                   <div>
//                     <label className="text-gray-700 font-medium">State</label>
//                     <select className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500">
//                       <option>State</option>
//                     </select>
//                   </div>

//                   <div>
//                     <label className="text-gray-700 font-medium">City</label>
//                     <select className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500">
//                       <option>City</option>
//                     </select>
//                   </div>

//                   <div>
//                     <label className="text-gray-700 font-medium">Zip</label>
//                     <input
//                       type="text"
//                       placeholder="Zip"
//                       className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500"
//                     />
//                   </div>
//                 </div>
//               </div>
//             </div>
//           )}

//           {activeStep === 2 && (
//             <div className="max-w-5xl mx-auto bg-white rounded-xl mb-20">
//               <div className="border border-gray-300 p-3 mb-3 rounded-xl">
//                 <h2 className="text-2xl text-gray-900">Property Details</h2>
//                 <p className="text-gray-500 mt-1">
//                   Lorem ipsum dolor sit amet, consectetur adipiscing elit
//                 </p>

//                 <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6 ">
//                   <div>
//                     <label className="text-gray-700 font-medium">BHK</label>
//                     <select
//                       value={dynamicFields.bhk}
//                       onChange={(e) =>
//                         setDynamicFields({ ...dynamicFields, bhk: e.target.value })
//                       }
//                       className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500"
//                     >
//                       <option>Studio</option>
//                       <option>1 Rk</option>
//                       <option>1</option>
//                       <option>1.5</option>
//                       <option>2</option>
//                       <option>2.5</option>
//                       <option>3</option>
//                       <option>3.5</option>
//                       <option>4</option>
//                       <option>5</option>
//                       <option>6</option>
//                       <option>6 +</option>
//                     </select>
//                   </div>

//                   <div>
//                     <label className="text-gray-700 font-medium">Bathroom</label>
//                     <select
//                       value={dynamicFields.bathroom}
//                       onChange={(e) =>
//                         setDynamicFields({ ...dynamicFields, bathroom: e.target.value })
//                       }
//                       className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500"
//                     >
//                       <option>1</option>
//                       <option>2</option>
//                       <option>3</option>
//                     </select>
//                   </div>

//                   <div>
//                     <label className="text-gray-700 font-medium">
//                       Transaction Type
//                     </label>
//                     <input
//                       type="text"
//                       value={dynamicFields.transactionType}
//                       onChange={(e) =>
//                         setDynamicFields({ ...dynamicFields, transactionType: e.target.value })
//                       }
//                       className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500"
//                     />
//                   </div>

//                   <div>
//                     <label className="text-gray-700 font-medium">
//                       Furnishing Type
//                     </label>
//                     <input
//                       type="text"
//                       value={dynamicFields.furnishingType}
//                       onChange={(e) =>
//                         setDynamicFields({ ...dynamicFields, furnishingType: e.target.value })
//                       }
//                       className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500"
//                     />
//                   </div>
//                 </div>
//               </div>

//               {/* Area Details Section */}
//               <div className="border border-gray-300 p-3 mb-3 rounded-xl">
//                 <h2 className="text-2xl text-gray-900">Area Details</h2>
//                 <p className="text-gray-500 mt-1">
//                   Lorem ipsum dolor sit amet, consectetur adipiscing elit
//                 </p>

//                 <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
//                   <div>
//                     <label className="text-gray-700 font-medium">Area</label>
//                     <input
//                       type="text"
//                       placeholder="Enter Area"
//                       className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500"
//                     />
//                   </div>

//                   <div>
//                     <label className="text-gray-700 font-medium">Area In</label>
//                     <select className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500">
//                       <option>Sq.ft</option>
//                     </select>
//                   </div>

//                   <div>
//                     <label className="text-gray-700 font-medium">
//                       Area Type
//                     </label>
//                     <select className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500">
//                       <option>Carpet Area</option>
//                     </select>
//                   </div>
//                 </div>
//               </div>
//               <div className="border border-gray-300 p-3 mb-3 rounded-xl">
//                 <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
//                   <div>
//                     <label className="text-gray-700 font-medium">Status</label>
//                     <input
//                       type="text"
//                       placeholder="Enter Area"
//                       className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500"
//                     />
//                   </div>

//                   <div>
//                     <label className="text-gray-700 font-medium">
//                       Developer
//                     </label>
//                     <input
//                       type="text"
//                       placeholder="Enter Area"
//                       className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500"
//                     />
//                   </div>
//                   <div>
//                     <label className="text-gray-700 font-medium">
//                       Project Type
//                     </label>
//                     <input
//                       type="text"
//                       placeholder="Enter Area"
//                       className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500"
//                     />
//                   </div>
//                   <div>
//                     <label className="text-gray-700 font-medium">
//                       Floor Number
//                     </label>
//                     <input
//                       type="text"
//                       placeholder="Enter Area"
//                       className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500"
//                     />
//                   </div>
//                   <div>
//                     <label className="text-gray-700 font-medium">
//                       Total Floor
//                     </label>
//                     <input
//                       type="text"
//                       placeholder="Enter Area"
//                       className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500"
//                     />
//                   </div>
//                   <div>
//                     <label className="text-gray-700 font-medium">
//                       Transaction Type
//                     </label>
//                     <input
//                       type="text"
//                       placeholder="Enter Area"
//                       className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500"
//                     />
//                   </div>
//                   {/* <div>
//                     <label className="text-gray-700 font-medium">
//                       Additional Rooms
//                     </label>
//                     <input
//                       type="text"
//                       placeholder="Enter Area"
//                       className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500"
//                     />
//                   </div> */}
//                   <div>
//                     <label className="text-gray-700 font-medium">Additional Rooms</label>
//                     <select
//                       value={dynamicFields.additionalRooms}
//                       onChange={(e) =>
//                         setDynamicFields({ ...dynamicFields, additionalRooms: e.target.value })
//                       }
//                       className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500"
//                     >
//                       <option>Pooja Room</option>
//                       <option>Servant Room</option>
//                       <option>Study Room</option>
//                       <option>Extra Room</option>
//                     </select>
//                   </div>
//                   <div>
//                     <label className="text-gray-700 font-medium">Facing</label>
//                     <input
//                       type="text"
//                       placeholder="Enter Area"
//                       className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500"
//                     />
//                   </div>
//                   <div>
//                     <label className="text-gray-700 font-medium">
//                       Furnishing Type
//                     </label>
//                     <input
//                       type="text"
//                       placeholder="Enter Area"
//                       className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500"
//                     />
//                   </div>
//                 </div>
//               </div>
//               <div className="max-w-7xl mx-auto bg-white rounded-xl p-3 border mb-16">
//                 {/* Header Section */}
//                 <div className="mb-6">
//                   <h2 className="text-2xl font-semibold text-gray-900">
//                     Property Info
//                   </h2>
//                   <p className="text-gray-500">
//                     Lorem ipsum dolor sit amet, consectetur adipiscing elit
//                   </p>
//                 </div>

//                 {/* Form Grid */}
//                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
//                   {/* About Project  */}
//                   <div>
//                     <label className="block text-gray-700 font-medium mb-2">
//                       About Property
//                     </label>
//                     <input
//                       type="text"
//                       className="w-full border rounded-md p-3 text-gray-700 focus:ring-2 focus:ring-purple-500 outline-none"
//                     />
//                   </div>
//                 </div>
//               </div>
//             </div>
//           )}

//           {activeStep === 3 && (
//             <div className="max-w-5xl mx-auto bg-white rounded-xl border border-gray-300 p-3 mb-3">
//               <div>
//                 <h2 className="text-2xl text-gray-900">Amenities</h2>
//                 <p className="text-gray-500 mt-1">
//                   Lorem ipsum dolor sit amet, consectetur adipiscing elit
//                 </p>
//               </div>

//               <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
//                 {amenitiesList.map((amenity, index) => (
//                   <label
//                     key={index}
//                     className="flex items-center space-x-2 cursor-pointer"
//                   >
//                     <input
//                       type="checkbox"
//                       checked={selectedAmenities.includes(amenity)}
//                       onChange={() => toggleAmenity(amenity)}
//                       className="form-checkbox h-5 w-5 text-purple-600 border-gray-300 focus:ring-purple-500"
//                     />
//                     <span
//                       className={`text-gray-700 ${selectedAmenities.includes(amenity)
//                         ? "text-purple-600 font-medium"
//                         : ""
//                         }`}
//                     >
//                       {amenity}
//                     </span>
//                   </label>
//                 ))}
//               </div>
//             </div>
//           )}

//           {activeStep === 4 && (
//             <div className="max-w-5xl mx-auto p-6">
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
//                 {/* Upload Property Cover Photo */}
//                 <div className="bg-white rounded-xl p-6 border-1 border-gray-200">
//                   <h2 className="text-xl text-gray-900">
//                     Upload property cover photo
//                   </h2>
//                   <p className="text-gray-500 mt-1">
//                     Lorem ipsum dolor sit amet, consectetur adipiscing elit
//                   </p>
//                   <div className="border-dashed border-2 border-gray-300 rounded-lg p-6 flex flex-col items-center mt-4">
//                     <div className="text-gray-400 text-8xl">
//                       <MdOutlineDriveFolderUpload />
//                     </div>
//                     <p className="text-gray-500 mt-2">Drag and Drop Image Or</p>
//                     <button className="mt-2 bg-purple-600 text-white px-4 py-2 rounded-md hover:bg-purple-700">
//                       + Add Photos
//                     </button>
//                     <p className="text-xs text-gray-400 mt-2 text-center">
//                       Property listing with more than 5 images get 3x more
//                       views.
//                       <br />
//                       Accepted formats: .jpg, .gif, .bmp, .png | Max size: 10MB
//                     </p>
//                   </div>
//                 </div>

//                 {/* Upload Video Section */}
//                 <div className="flex flex-col gap-6">
//                   <div className="bg-white rounded-xl p-6 border-1 border-gray-200">
//                     <h2 className="text-xl text-gray-900">Upload Video</h2>
//                     <p className="text-gray-500 mt-1">
//                       Lorem ipsum dolor sit amet, consectetur adipiscing elit
//                     </p>
//                     <button className="mt-4 bg-purple-600 text-white px-4 py-2 rounded-md hover:bg-purple-700">
//                       Upload Video
//                     </button>
//                   </div>

//                   <div className="bg-white rounded-xl p-6 border-1 border-gray-200">
//                     <h2 className="text-xl text-gray-900">Video Option</h2>
//                     <p className="text-gray-500 mt-1">
//                       Lorem ipsum dolor sit amet, consectetur adipiscing elit
//                     </p>
//                     <div className="mt-4 flex gap-4">
//                       <div className="w-1/2">
//                         <label className="block mb-2 text-gray-700">Upload Video</label>
//                         <select
//                           value={videoSource}
//                           onChange={(e) => setVideoSource(e.target.value)}
//                           className="border-gray-300 border-1 p-2 rounded-md w-full focus:ring-purple-500 focus:border-purple-500"
//                         >
//                           <option>Youtube Video</option>
//                           <option>Vimeo</option>
//                           <option>Other</option>
//                         </select>
//                       </div>

//                       <div className="w-1/2">
//                         <label className="block mb-2 text-gray-700">Enter Video URL</label>
//                         <input
//                           type="text"
//                           // placeholder="Enter Video URL"
//                           value={videoURL}
//                           onChange={(e) => setVideoURL(e.target.value)}
//                           className="border-gray-300 border-1 p-2 rounded-md w-full focus:ring-purple-500 focus:border-purple-500"
//                         />
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               </div>

//               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                 {/* Upload Property Photos */}
//                 <div className="bg-white rounded-xl p-6 border-1 border-gray-200">
//                   <h2 className="text-xl text-gray-900">
//                     Upload photos of your property
//                   </h2>
//                   <p className="text-gray-500 mt-1">
//                     Lorem ipsum dolor sit amet, consectetur adipiscing elit
//                   </p>

//                   <div className="border-dashed border-2 border-gray-300 rounded-lg p-8 flex flex-col items-center mt-4">
//                     <div className="text-gray-400 text-8xl">
//                       <MdOutlineDriveFolderUpload />
//                     </div>
//                     <p className="text-gray-700 mt-2">Drag and Drop Image Or</p>
//                     <button className="mt-3 bg-purple-600 text-white px-4 py-2 rounded-md hover:bg-purple-700">
//                       + Add Photos
//                     </button>
//                     <p className="text-xs text-gray-400 mt-2 text-center">
//                       Property listing with more than 5 images gets 3x more
//                       views.
//                       <br />
//                       Accepted formats: .jpg, .gif, .bmp, .png | Max size: 10MB
//                     </p>
//                   </div>

//                   {/* Uploaded Images Grid */}
//                   <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6">
//                     {images.map((image, index) => (
//                       <div key={index} className="relative">
//                         <img
//                           src={image}
//                           alt="Uploaded Property"
//                           className="w-full h-24 object-cover rounded-lg"
//                         />
//                         <button
//                           onClick={() => handleDelete(index)}
//                           className="absolute top-1 right-1 bg-black bg-opacity-50 p-1 rounded-md"
//                         >
//                           <Trash className="text-white w-4 h-4" />
//                         </button>
//                       </div>
//                     ))}
//                   </div>
//                 </div>

//                 {/* Virtual Tour Section */}
//                 <div className="flex flex-col gap-6">
//                   <div className="bg-white rounded-xl p-6 border-1 border-gray-200">
//                     <h2 className="text-xl font-semibold text-gray-900">
//                       Virtual Tour
//                     </h2>
//                     <p className="text-gray-500 mt-1">
//                       Lorem ipsum dolor sit amet, consectetur adipiscing elit
//                     </p>

//                     <label className="block text-gray-700 font-medium mt-4">
//                       Virtual Tour
//                     </label>
//                     <input
//                       type="text"
//                       placeholder="Enter virtual tour link..."
//                       className="mt-2 w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
//                     />
//                   </div>
//                 </div>
//               </div>
//             </div>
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
//                 onClick={nextStep}
//                 className="bg-purple-600 text-white px-5 py-2 rounded-lg hover:bg-purple-700"
//               >
//                 Continue
//               </button>
//             ) : (
//               <button className="bg-green-600 text-white px-5 py-2 rounded-lg hover:bg-green-700">
//                 Submit
//               </button>
//             )}
//           </div>
//         </div>
//       </div>
//     </>
//   );
// };

// export default AddNewProperty;