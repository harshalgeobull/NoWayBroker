import React, { useState, useEffect } from "react";
import { IoIosInformationCircle } from "react-icons/io";
import { Trash } from "lucide-react"; // Using Lucide Icons for delete button
import { MdOutlineDriveFolderUpload } from "react-icons/md";
import axios from "axios";

const AddNewProperty = () => {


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
    if (buildingType === "Commercial") {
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
    } else {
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
  }, [buildingType]);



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
                  <img
                    src="https://via.placeholder.com/400x250"
                    alt="Map"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Address Form */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="col-span-2">
                    <label className="text-gray-700 font-medium">Address</label>
                    <input
                      type="text"
                      placeholder="Enter Address"
                      className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500"
                    />
                  </div>

                  <div>
                    <label className="text-gray-700 font-medium">Country</label>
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