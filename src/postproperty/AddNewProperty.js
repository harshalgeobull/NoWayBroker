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
import { useHistory } from 'react-router-dom'
import { MultiSelect } from 'primereact/multiselect';
import 'primereact/resources/themes/lara-light-indigo/theme.css';
import 'primereact/resources/primereact.min.css';
import 'primeicons/primeicons.css';
import { MdErrorOutline } from "react-icons/md";
import Select, { components } from "react-select";

const AddNewProperty = () => {
  const [mapCenter, setMapCenter] = useState({ lat: 18.5204, lng: 73.8567 });
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [country, setCountry] = useState("");
  const [zipCode, setZipCode] = useState("");
  const [latitude, setLatitude] = useState(null);
  const [longitude, setLongitude] = useState(null);
  const autoCompleteRef = useRef(null);
  const GOOGLE_MAPS_API_KEY = "AIzaSyCY4i1-nQFNVTSYetMw7aofzBRwGvCH_Ms";
  const userId = sessionStorage.getItem("accessToken");
  const userType = sessionStorage.getItem("user_type");
  const user_name = sessionStorage.getItem("user_name");
  const Mobile_Number = sessionStorage.getItem("Mobile_Number");
  const user_email = sessionStorage.getItem("user_email");
  const [virtualTourLink, setVirtualTourLink] = useState("");
  const [propertyName, setPropertyName] = useState("");
  const [markAsFeatured, setMarkAsFeatured] = useState("No");
  const [adminApproval, setAdminApproval] = useState("Approved");
  const [propertyPrice, setPropertyPrice] = useState("");
  const [bhkType, setBhkType] = useState("");
  const [bathroom, setBathroom] = useState("");
  const [area, setArea] = useState("");
  const [areaIn, setAreaIn] = useState("");
  const [areaType, setAreaType] = useState("");
  const [propertyDescription, setPropertyDescription] = useState("");
  const [units, setUnits] = useState("");
  const [plotNo, setPlotNo] = useState("");
  const [availableFrom, setAvailableFrom] = useState("");
  const [availableOn, setAvailableOn] = useState("");
  const [operatingSince, setOpertingSince] = useState("");
  const [furnishedType, setFurnishedType] = useState("");
  const [totalFloor, setTotalFloor] = useState("");
  const [propertyFloor, setPropertyFloor] = useState("");
  const [block, setblock] = useState("");
  const [security, setSecurity] = useState("");
  const [activeStatus, setActiveStatus] = useState("");
  const [availableStatus, setAvailableStatus] = useState("");
  const [amenities, setAmenities] = useState("");
  const [possessionStatus, setPossessionStatus] = useState("");
  const [possessionDate, setPossessionDate] = useState("");
  const [ageOfProperty, setAgeOfProperty] = useState("");
  const [coveredParking, setCoveredParking] = useState("");
  const [uncoveredParking, setUncoveredParking] = useState("");
  const [balcony, setBalcony] = useState("");
  const [powerBackup, setPowerBackup] = useState("");
  const [facing, setFacing] = useState("");
  const [view, setView] = useState("");
  const [flooring, setFlooring] = useState("");
  const [waterSource, setWaterSource] = useState("");
  const [additionalRooms, setAdditionalRooms] = useState("");
  const [liftAvailability, setLiftAvailability] = useState("");
  const [loanAvailability, setLoanAvailability] = useState("");
  const [propertyNo, setPropertyNo] = useState("");
  const [officeSpaceType, setOfficeSpaceType] = useState("");
  const [pantry, setPantry] = useState("");
  const [personalWashroom, setPersonalWashroom] = useState("No");
  const [ceilingHeight, setCeilingHeight] = useState("");
  const [parkingAvailability, setParkingAvailability] = useState("");
  const [seatType, setSeatType] = useState("");
  const [numberOfSeatsAvailable, setNumberOfSeatsAvailable] = useState("");
  const [rent, setRent] = useState("");
  const [rentDuration, setRentDuration] = useState("");
  const [maintenanceCost, setMaintenanceCost] = useState("");
  const [maintenanceFrequency, setMaintenanceFrequency] = useState("");
  const [maintenanceIncluded, setMaintenanceIncluded] = useState("");
  const [securityDepositType, setSecurityDepositType] = useState("");
  const [customDepositAmount, setCustomDepositAmount] = useState("");
  const [availableForCompanyLease, setAvailableForCompanyLease] = useState("");
  const [availableFor, setAvailableFor] = useState("");
  const [suitedFor, setSuitedFor] = useState("");
  const [roomType, setRoomType] = useState([]);
  const [foodAvailable, setFoodAvailable] = useState("");
  const [foodChargesIncluded, setFoodChargesIncluded] = useState("");
  const [noticePeriod, setNoticePeriod] = useState("");
  const [noticePeriodOtherDays, setNoticePeriodOtherDays] = useState("");
  const [electricityChargesIncluded, setElectricityChargesIncluded] = useState("");
  const [totalBeds, setTotalBeds] = useState("");
  const [pgRules, setPgRules] = useState("");
  const [gateClosingTime, setGateClosingTime] = useState("");
  const [gateClosingHour, setGateClosingHour] = useState("");
  const [pgServices, setPgServices] = useState("");
  const [minLockinPeriod, setMinLockinPeriod] = useState("");
  const [amenitiesList, setAmenitiesList] = useState([]);
  const [selectedAmenities, setSelectedAmenities] = useState([]);
  const history = useHistory();
  const [showFeaturePopup, setShowFeaturePopup] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const [freePostCount, setFreePostCount] = useState(0);
  const [paidPostCount, setPaidPostCount] = useState(0);
  const [featureCount, setFeatureCount] = useState(0);
  const [isPostCountLoaded, setIsPostCountLoaded] = useState(false);

  const [formErrors, setFormErrors] = useState({});
  const [isStepValid, setIsStepValid] = useState(true);
  const [completedSteps, setCompletedSteps] = useState([]);

  const CustomMultiValue = (props) => {
    return (
      <components.MultiValue {...props}>
        <div title={props.data.label} className="flex items-center">
          {props.children}
        </div>
      </components.MultiValue>
    );
  };

  const options = [
    { value: "Pooja Room", label: "Pooja Room" },
    { value: "Servant Room", label: "Servant Room" },
    { value: "Study Room", label: "Study Room" },
    { value: "Extra Room", label: "Extra Room" },
  ];

  const roomOptions = [
    { label: "Private Room", value: "Private Room" },
    { label: "Twin Sharing", value: "Twin Sharing" },
    { label: "Triple Sharing", value: "Triple Sharing" },
    { label: "Quad Sharing", value: "Quad Sharing" }
  ];

  const pgRuleOptions = [
    { label: "1. No Smoking", value: "No Smoking" },
    { label: "2. No Guardian Stay", value: "No Guardian Stay" },
    { label: "3. No Drinking", value: "No Drinking" },
    { label: "4. No Non-Veg", value: "No Non-Veg" },
    { label: "5. Visitor Allow", value: "Visitor Allow" },
    { label: "6. Party", value: "Party" },
    { label: "7. Loud Music", value: "Loud Music" },
    { label: "8. Opposite Gender", value: "Opposite Gender" },
  ];

  const foodOptions = [
    { label: "Breakfast", value: "Breakfast" },
    { label: "Lunch", value: "Lunch" },
    { label: "Dinner", value: "Dinner" },
  ];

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
          setFreePostCount(countData.free_post_count || 0);
          setPaidPostCount(countData.paid_post_count || 0);
          setFeatureCount(countData.feature_count || 0);
        }

        setIsPostCountLoaded(true);
      } catch (error) {
        console.error("Error checking post limits:", error);
        setIsPostCountLoaded(true);
      }
    };

    if (userId) {
      checkPostLimits();
    }
  }, [userId]);

  useEffect(() => {
    if (isPostCountLoaded) {
      // Check both conditions only after data is loaded
      if (freePostCount <= 0 && paidPostCount <= 0) {
        setShowModal(true);
      } else {
        setShowModal(false);
      }
    }
  }, [freePostCount, paidPostCount, isPostCountLoaded]);


  useEffect(() => {
    if (showModal) {
      document.body.classList.add("overflow-hidden");
    } else {
      document.body.classList.remove("overflow-hidden");
    }

    // Cleanup on component unmount
    return () => {
      document.body.classList.remove("overflow-hidden");
    };
  }, [showModal]);

  const steps = [
    "Basic Info",
    "Address",
    "Property Details",
    "Amenities",
    "Photos / Videos",
  ];
  const [activeStep, setActiveStep] = useState(0);

  const prevStep = () => {
    setActiveStep((prev) => Math.max(prev - 1, 0));
  };

  const nextStep = () => {
    if (!completedSteps.includes(activeStep)) {
      setCompletedSteps((prev) => [...prev, activeStep]);
    }
    setActiveStep((prev) => Math.min(prev + 1, steps.length - 1));
  };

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
        "Office Space",
        "Shop",
        "Land",
        "Office Space in IT/SEZ",
        "Showroom",
        "Warehouse",
        "Industrial Plot",
        "Co-working Space",
      ]);
      setPropertyType("Office Space");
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
        "Office Space",
        "Shop",
        "Land",
        "Office Space in IT/SEZ",
        "Showroom",
        "Warehouse",
        "Industrial Plot",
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



  // Toggle logic for multiple selection
  const toggleAmenity = (amenity) => {
    console.log("Clicked Amenity:", amenity);
    setSelectedAmenities((prev) =>
      prev.includes(amenity)
        ? prev.filter((item) => item !== amenity)
        : [...prev, amenity]
    );
  };


  // Fetch amenities once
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

  // Sync selectedAmenities into formData
  useEffect(() => {
    setFormData((prev) => ({
      ...prev,
      amenities: selectedAmenities,
    }));
  }, [selectedAmenities]);

  const [videoURL, setVideoURL] = useState("");
  const [videoSource, setVideoSource] = useState("");

  // Cover Images - 
  const [coverImage, setCoverImage] = useState('');
  const imageInputRef = useRef(null);

  const handelCoverImageDelete = () => {
    setCoverImage(null);
  };


  // Properties Images - 
  const fileInputRef2 = useRef();
  const [propertyimages, setPropertyImages] = useState([]);
  const [fileData2, setFileData2] = useState([]);

  const imageInputRef2 = useRef(null);
  const handleImageUpload2 = (input) => {
    // input can be event or array of files
    let files = [];

    if (input && input.target && input.target.files) {
      // called from <input onChange>
      files = Array.from(input.target.files);
    } else if (Array.isArray(input)) {
      // called from drag-drop with files array
      files = input;
    } else {
      return; // invalid input
    }

    const maxSize = 50 * 1024 * 1024; // 50MB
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
      toast.error(`The following images are larger than 50MB: ${oversizedFiles.join(', ')}`);
    }

    if (propertyimages.length + newImages.length > maxImages) {
      toast.error("You can only upload a maximum of 5 images.");
      return;
    }

    setPropertyImages((prev) => [...prev, ...newImages]);
    setFileData2((prev) => [...prev, ...newFiles]);

    // Clear the file input value if this was an event
    if (input.target) {
      input.target.value = '';
    }
  };

  const handleDelete2 = (index) => {
    const updatedImages = propertyimages.filter((_, i) => i !== index);
    setPropertyImages(updatedImages);
  };

  // Video Upload Section - 
  const [video, setVideo] = useState(null);
  const [videoFile, setVideoFile] = useState(null);
  const videoInputRef = useRef();

  const handleVideoUpload = (e) => {
    const file = e.target.files[0];
    const maxSize = 10 * 1024 * 1024;

    if (!file) return;

    if (!file.type.startsWith("video/")) {
      toast.error("Only video files are allowed.");
      return;
    }

    if (file.size > maxSize) {
      toast.error("Video must be smaller than 10MB.");
      return;
    }

    if (video) {
      toast.error("Only one video allowed.");
      return;
    }
    setVideo(URL.createObjectURL(file));
    setVideoFile(file);
  };


  const handleVideoDelete = () => {
    setVideo(null);
    setVideoFile(null);
    if (videoInputRef.current) {
      videoInputRef.current.value = "";
    }
  };


  const handlePlaceChanged = () => {
    const place = autoCompleteRef.current.getPlace();
    if (!place.geometry || !place.address_components) return;

    const lat = place.geometry.location.lat();
    const lng = place.geometry.location.lng();

    setLatitude(lat);
    setLongitude(lng);
    setMapCenter({ lat, lng });

    setAddress(place.formatted_address || "");

    for (let comp of place.address_components) {
      const types = comp.types;
      if (types.includes("country")) setCountry(comp.long_name);
      if (types.includes("administrative_area_level_1")) setState(comp.long_name);
      if (types.includes("locality")) setCity(comp.long_name);
      if (types.includes("postal_code")) setZipCode(comp.long_name);
    }
  };


  const [formData, setFormData] = useState({
    user_id: userId,
    connect_to_name: user_name,
    connect_to_no: Mobile_Number,
    connect_to_email: user_email,
    building_type: buildingType,
    property_category_type: propertyCategory,
    user_type: userType,
    property_type: propertyType,
    property_name: propertyName,
    mark_as_featured: markAsFeatured,
    property_price: propertyPrice,
    bhk_type: bhkType,
    bathroom: bathroom,
    area: area,
    area_in: areaIn,
    area_type: areaType,
    property_description: propertyDescription,
    units: units,
    plot_no: plotNo,
    available_from: availableFrom,
    available_on: availableOn,
    operating_since: operatingSince,
    furnished_type: furnishedType,
    total_floor: totalFloor,
    property_floor: propertyFloor,
    block: block,
    security: security,
    active_status: activeStatus,
    available_status: availableStatus,
    admin_approval: adminApproval,
    possession_status: possessionStatus,
    possession_date: possessionDate,
    age_of_property: ageOfProperty,
    covered_parking: coveredParking,
    uncovered_parking: uncoveredParking,
    balcony: balcony,
    power_backup: powerBackup,
    facing: facing,
    view: view,
    flooring: flooring,
    property_video: video,
    water_source: waterSource,
    additional_rooms: additionalRooms,
    lift_availability: liftAvailability,
    loan_availability: loanAvailability,
    property_no: propertyNo,
    office_space_type: officeSpaceType,
    pantry: pantry,
    personal_washroom: personalWashroom,
    ceiling_height: ceilingHeight,
    parking_availability: parkingAvailability,
    seat_type: seatType,
    number_of_seats_available: numberOfSeatsAvailable,
    rent: rent,
    rent_duration: rentDuration,
    maintenance_cost: maintenanceCost,
    maintenance_frequency: maintenanceFrequency,
    maintenance_included: maintenanceIncluded,
    security_deposit_type: securityDepositType,
    custom_deposit_amount: customDepositAmount,
    available_for_company_lease: availableForCompanyLease,
    available_for: availableFor,
    suited_for: suitedFor,
    room_type: roomType,
    food_available: foodAvailable,
    food_charges_included: foodChargesIncluded,
    notice_period: noticePeriod,
    notice_period_other_days: noticePeriodOtherDays,
    electricity_charges_included: electricityChargesIncluded,
    total_beds: totalBeds,
    pg_rules: pgRules,
    gate_closing_time: gateClosingTime,
    gate_closing_hour: gateClosingHour,
    pg_services: pgServices,
    min_lockin_period: minLockinPeriod,
    video_url: videoURL,
    video_url_type: videoSource,
    virtual_tour_availability: virtualTourLink,
  });


  // Inside your component
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setIsSubmitting(true);
    const form = new FormData();
    for (const key in formData) {
      form.append(key, formData[key]);
    }

    // Append amenities as array
    for (let pair of form.entries()) {
      console.log(pair[0], pair[1]);
    }

    // Location fields
    form.append("address", address);
    form.append("city_name", city);
    form.append("country", country);
    form.append("state", state);
    form.append("zip_code", zipCode);
    form.append("latitude", latitude);
    form.append("longitude", longitude);

    // Cover image
    if (coverImage) {
      form.append("cover_image", coverImage);
    }

    // Video file
    if (videoFile) {
      form.append("property_video", videoFile);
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

      const propertyData = response.data;
      const property_id = propertyData?.data?._id;

      // Upload images
      let imagesSuccess = 0;
      let imagesFailure = 0;

      for (let i = 0; i < fileData2.length; i++) {
        const imageForm = new FormData();
        imageForm.append("property_id", property_id);
        imageForm.append("property_image", fileData2[i]);

        const res = await fetch(`${process.env.REACT_APP_API_URL}/cust_api/add_property_images`, {
          method: "POST",
          body: imageForm,
        });
      }

      toast.success("Property posted successfully.");
      history.push({
        pathname: "/dashboard",
        state: { page: "myProperties" },
      });

    } catch (error) {
      console.error("Error posting property:", error);
      toast.error("Failed to post property.");
      history.push({
        pathname: "/dashboard",
        state: { page: "myProperties" },
      });
    } finally {
      setIsSubmitting(false);
    }
  };


  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };


  const handleBuildingTypeChange = (type) => {
    setBuildingType(type);
    setFormData({ ...formData, building_type: type });
  };

  useEffect(() => {
    if (showModal || showFeaturePopup) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [showModal, showFeaturePopup]);

  // Inline Error - 
  const validateStepFields = () => {
    const errors = {};

    if (activeStep === 0) {
      if (!formData.property_name?.trim()) {
        errors.property_name = "Property Name is required";
      }
      else if (!/^[a-zA-Z0-9\s]+$/.test(formData.property_name)) {
        errors.property_name = "Alphanumeric fields only";
      }
    }

    if (activeStep === 1) {
      if (!address?.trim()) {
        errors.address = "Address is required";
      }
    }

    if (activeStep === 2) {

      if (
        !(propertyCategory === "Rent")
      ) {
        if (!formData.property_price?.trim()) {
          errors.property_price = "Property Price is required";
        }
      }
      if (!formData.area?.trim()) {
        errors.area = "area is required";
      }

      if (!formData.area_in?.trim()) {
        errors.area_in = "area in is required";
      }

      if (
        !(
          (propertyCategory === "Buy" &&
            buildingType === "Residential" &&
            propertyType === "Plot") ||
          (propertyCategory === "Rent" &&
            buildingType === "Residential" &&
            propertyType === "Plot") ||
          (propertyCategory === "Rent" &&
            buildingType === "Commercial" &&
            propertyType === "Industrial Plot") ||
          (propertyCategory === "Buy" &&
            buildingType === "Commercial" &&
            propertyType === "Land") ||
          (propertyCategory === "Rent" &&
            buildingType === "Commercial" &&
            propertyType === "Land") ||
          (propertyCategory === "Buy" &&
            buildingType === "Commercial" &&
            propertyType === "Industrial Plot") ||
          (propertyCategory === "Rent" &&
            buildingType === "Commercial" &&
            propertyType === "Industrial Plot") ||
          (propertyCategory === "Rent" &&
            buildingType === "Residential" &&
            propertyType === "PG")
        )
      ) {
        if (!formData.area_type?.trim()) {
          errors.area_type = "Area type is required";
        }
      }

      if (
        !(
          (propertyCategory === "Buy" &&
            buildingType === "Residential" &&
            propertyType === "Plot") ||
          (propertyCategory === "Rent" &&
            buildingType === "Residential" &&
            propertyType === "Plot") ||
          (propertyCategory === "Rent" &&
            buildingType === "Residential" &&
            propertyType === "PG")
        )
      ) {
        if (!formData.units?.trim()) {
          errors.units = "Units is required";
        }
      }

      if (
        !(
          (propertyCategory === "Buy" &&
            buildingType === "Residential" &&
            (propertyType === "Apartment" ||
              propertyType === "Villa" ||
              propertyType === "Plot"))
          || (propertyCategory === "Buy" &&
            buildingType === "Residential" &&
            propertyType === "Builder Floor")
          || (propertyCategory === "Buy" &&
            buildingType === "Residential" &&
            propertyType === "Penthouse")
          || (propertyCategory === "Buy" &&
            buildingType === "Residential" &&
            propertyType === "Independent House")
          || (propertyCategory === "Buy" &&
            buildingType === "Commercial" &&
            propertyType === "Showroom ")
          || (propertyCategory === "Buy" &&
            buildingType === "Commercial" &&
            propertyType === "Office Space")
          || (propertyCategory === "Buy" &&
            buildingType === "Commercial" &&
            propertyType === "Shop")
          || (propertyCategory === "Buy" &&
            buildingType === "Commercial" &&
            propertyType === "Office Space in IT/SEZ")
          || (propertyCategory === "Buy" &&
            buildingType === "Commercial" &&
            propertyType === "Showroom")
          || (propertyCategory === "Buy" &&
            buildingType === "Commercial" &&
            propertyType === "Warehouse")
          || (propertyCategory === "Buy" &&
            buildingType === "Commercial" &&
            propertyType === "Industrial Plot")
          || (propertyCategory === "Buy" &&
            buildingType === "Commercial" &&
            propertyType === "Co-working Space")
          || (propertyCategory === "Buy" &&
            buildingType === "Commercial" &&
            propertyType === "Land")
          || (propertyCategory === "Rent" &&
            buildingType === "Residential" &&
            propertyType === "Apartment")
          || (propertyCategory === "Rent" &&
            buildingType === "Residential" &&
            propertyType === "Villa")
          || (propertyCategory === "Rent" &&
            buildingType === "Residential" &&
            propertyType === "Builder Floor")
          || (propertyCategory === "Rent" &&
            buildingType === "Residential" &&
            propertyType === "Penthouse")
          || (propertyCategory === "Rent" &&
            buildingType === "Residential" &&
            propertyType === "Independent House")
          || (propertyCategory === "Rent" &&
            buildingType === "Residential" &&
            propertyType === "Plot")
          || (propertyCategory === "Rent" &&
            buildingType === "Residential" &&
            propertyType === "PG")
        )
      ) {
        if (!formData.rent?.trim()) {
          errors.rent = "rent is required";
        }
      }

      if (
        !(
          (propertyCategory === "Buy" &&
            buildingType === "Residential" &&
            (propertyType === "Apartment" ||
              propertyType === "Villa" ||
              propertyType === "Plot"))
          || (propertyCategory === "Buy" &&
            buildingType === "Residential" &&
            propertyType === "Builder Floor")
          || (propertyCategory === "Buy" &&
            buildingType === "Residential" &&
            propertyType === "Penthouse")
          || (propertyCategory === "Buy" &&
            buildingType === "Residential" &&
            propertyType === "Independent House")
          || (propertyCategory === "Buy" &&
            buildingType === "Commercial" &&
            propertyType === "Showroom")
          || (propertyCategory === "Buy" &&
            buildingType === "Commercial" &&
            propertyType === "Office Space")
          || (propertyCategory === "Buy" &&
            buildingType === "Commercial" &&
            propertyType === "Shop")
          || (propertyCategory === "Buy" &&
            buildingType === "Commercial" &&
            propertyType === "Land")
          || (propertyCategory === "Buy" &&
            buildingType === "Commercial" &&
            propertyType === "Office Space in IT/SEZ")
          || (propertyCategory === "Buy" &&
            buildingType === "Commercial" &&
            propertyType === "Showroom")
          || (propertyCategory === "Buy" &&
            buildingType === "Commercial" &&
            propertyType === "Warehouse")
          || (propertyCategory === "Buy" &&
            buildingType === "Commercial" &&
            propertyType === "Industrial Plot")
          || (propertyCategory === "Buy" &&
            buildingType === "Commercial" &&
            propertyType === "Co-working Space")
          || (propertyCategory === "Rent" &&
            buildingType === "Residential" &&
            propertyType === "Apartment")
          || (propertyCategory === "Rent" &&
            buildingType === "Residential" &&
            propertyType === "Villa")
          || (propertyCategory === "Rent" &&
            buildingType === "Residential" &&
            propertyType === "Builder Floor")
          || (propertyCategory === "Rent" &&
            buildingType === "Residential" &&
            propertyType === "Penthouse")
          || (propertyCategory === "Rent" &&
            buildingType === "Residential" &&
            propertyType === "Independent House")
          || (propertyCategory === "Rent" &&
            buildingType === "Residential" &&
            propertyType === "PG")
        )
      ) {
        if (!formData.security_deposit_type?.trim()) {
          errors.security_deposit_type = "security deposit type is required";
        }
      }

      if (
        !(
          (propertyCategory === "Buy" &&
            buildingType === "Residential" &&
            propertyType === "Plot")
          || (propertyCategory === "Rent" &&
            buildingType === "Residential" &&
            propertyType === "Plot")
          || (propertyCategory === "Rent" &&
            buildingType === "Commercial" &&
            propertyType === "Land")
          || (propertyCategory === "Rent" &&
            buildingType === "Commercial" &&
            propertyType === "Warehouse")
          || (propertyCategory === "Rent" &&
            buildingType === "Commercial" &&
            propertyType === "Industrial Plot")
          || (propertyCategory === "Buy" &&
            buildingType === "Commercial" &&
            propertyType === "Land")
          || (propertyCategory === "Buy" &&
            buildingType === "Commercial" &&
            propertyType === "Warehouse")
          || (propertyCategory === "Buy" &&
            buildingType === "Commercial" &&
            propertyType === "Industrial Plot")
        )
      ) {
        if (!formData.furnished_type?.trim()) {
          errors.furnished_type = "furnished type is required";
        }
      }
      if (
        !(
          (propertyCategory === "Buy" &&
            buildingType === "Residential" &&
            (propertyType === "Apartment" ||
              propertyType === "Villa" ||
              propertyType === "Plot"))
          || (propertyCategory === "Buy" &&
            buildingType === "Residential" &&
            propertyType === "Builder Floor")
          || (propertyCategory === "Buy" &&
            buildingType === "Residential" &&
            propertyType === "Penthouse")
          || (propertyCategory === "Buy" &&
            buildingType === "Residential" &&
            propertyType === "Independent House")
          || (propertyCategory === "Rent" &&
            buildingType === "Residential" &&
            propertyType === "Plot")
          || (propertyCategory === "Rent" &&
            buildingType === "Residential" &&
            propertyType === "Builder Floor")
          || (propertyCategory === "Rent" &&
            buildingType === "Commercial" &&
            propertyType === "Land")
          || (propertyCategory === "Rent" &&
            buildingType === "Commercial" &&
            propertyType === "Office Space in IT/SEZ 22")
          || (propertyCategory === "Rent" &&
            buildingType === "Commercial" &&
            propertyType === "Showroom")
          || (propertyCategory === "Rent" &&
            buildingType === "Commercial" &&
            propertyType === "Co-working Space")
          || (propertyCategory === "Buy" &&
            buildingType === "Commercial" &&
            propertyType === "Showroom")
          || (propertyCategory === "Buy" &&
            buildingType === "Commercial" &&
            propertyType === "Office Space")
          || (propertyCategory === "Buy" &&
            buildingType === "Commercial" &&
            propertyType === "Shop")
          || (propertyCategory === "Buy" &&
            buildingType === "Commercial" &&
            propertyType === "Land")
          || (propertyCategory === "Buy" &&
            buildingType === "Commercial" &&
            propertyType === "Office Space in IT/SEZ")
          || (propertyCategory === "Buy" &&
            buildingType === "Commercial" &&
            propertyType === "Showroom")
          || (propertyCategory === "Buy" &&
            buildingType === "Commercial" &&
            propertyType === "Warehouse")
          || (propertyCategory === "Buy" &&
            buildingType === "Commercial" &&
            propertyType === "Industrial Plot")
          || (propertyCategory === "Buy" &&
            buildingType === "Commercial" &&
            propertyType === "Co-working Space")
          || (propertyCategory === "Rent" &&
            buildingType === "Residential" &&
            propertyType === "Apartment")
          || (propertyCategory === "Rent" &&
            buildingType === "Residential" &&
            propertyType === "Villa")
          || (propertyCategory === "Rent" &&
            buildingType === "Residential" &&
            propertyType === "Builder Floor")
          || (propertyCategory === "Rent" &&
            buildingType === "Residential" &&
            propertyType === "Penthouse")
          || (propertyCategory === "Rent" &&
            buildingType === "Residential" &&
            propertyType === "Independent House")
          || (propertyCategory === "Rent" &&
            buildingType === "Residential" &&
            propertyType === "PG")
        )
      ) {
        if (!formData.available_for?.trim()) {
          errors.available_for = "available for is required";
        }
      }

      if (
        !(
          (propertyCategory === "Buy" &&
            buildingType === "Residential" &&
            (propertyType === "Apartment" ||
              propertyType === "Villa" ||
              propertyType === "Plot"))
          || (propertyCategory === "Buy" &&
            buildingType === "Residential" &&
            propertyType === "Builder Floor")
          || (propertyCategory === "Buy" &&
            buildingType === "Residential" &&
            propertyType === "Penthouse")
          || (propertyCategory === "Buy" &&
            buildingType === "Residential" &&
            propertyType === "Independent House")
          || (propertyCategory === "Rent" &&
            buildingType === "Residential" &&
            propertyType === "Apartment")
          || (propertyCategory === "Rent" &&
            buildingType === "Residential" &&
            propertyType === "Villa")
          || (propertyCategory === "Rent" &&
            buildingType === "Residential" &&
            propertyType === "Plot")
          || (propertyCategory === "Rent" &&
            buildingType === "Residential" &&
            propertyType === "Builder Floor")
          || (propertyCategory === "Rent" &&
            buildingType === "Residential" &&
            propertyType === "Penthouse")
          || (propertyCategory === "Rent" &&
            buildingType === "Residential" &&
            propertyType === "Independent House")
          || (propertyCategory === "Rent" &&
            buildingType === "Commercial" &&
            propertyType === "Office Space")
          || (propertyCategory === "Rent" &&
            buildingType === "Commercial" &&
            propertyType === "Shop")
          || (propertyCategory === "Rent" &&
            buildingType === "Commercial" &&
            propertyType === "Land")
          || (propertyCategory === "Rent" &&
            buildingType === "Commercial" &&
            propertyType === "Office Space in IT/SEZ")
          || (propertyCategory === "Rent" &&
            buildingType === "Commercial" &&
            propertyType === "Showroom")
          || (propertyCategory === "Rent" &&
            buildingType === "Commercial" &&
            propertyType === "Warehouse")
          || (propertyCategory === "Rent" &&
            buildingType === "Commercial" &&
            propertyType === "Industrial Plot")
          || (propertyCategory === "Rent" &&
            buildingType === "Commercial" &&
            propertyType === "Co-working Space")
          || (propertyCategory === "Buy" &&
            buildingType === "Commercial" &&
            propertyType === "Showroom")
          || (propertyCategory === "Buy" &&
            buildingType === "Commercial" &&
            propertyType === "Office Space")
          || (propertyCategory === "Buy" &&
            buildingType === "Commercial" &&
            propertyType === "Shop")
          || (propertyCategory === "Buy" &&
            buildingType === "Commercial" &&
            propertyType === "Land")
          || (propertyCategory === "Buy" &&
            buildingType === "Commercial" &&
            propertyType === "Office Space in IT/SEZ")
          || (propertyCategory === "Buy" &&
            buildingType === "Commercial" &&
            propertyType === "Showroom")
          || (propertyCategory === "Buy" &&
            buildingType === "Commercial" &&
            propertyType === "Warehouse")
          || (propertyCategory === "Buy" &&
            buildingType === "Commercial" &&
            propertyType === "Industrial Plot")
          || (propertyCategory === "Buy" &&
            buildingType === "Commercial" &&
            propertyType === "Co-working Space")
        )
      ) {
        if (!formData.room_type || formData.room_type.length === 0) {
          errors.room_type = "Room Type is required";
        }
      }

      if (
        !(
          (propertyCategory === "Buy" &&
            buildingType === "Residential" &&
            (propertyType === "Apartment" ||
              propertyType === "Villa" ||
              propertyType === "Plot"))
          || (propertyCategory === "Buy" &&
            buildingType === "Residential" &&
            propertyType === "Builder Floor")
          || (propertyCategory === "Buy" &&
            buildingType === "Residential" &&
            propertyType === "Penthouse")
          || (propertyCategory === "Buy" &&
            buildingType === "Residential" &&
            propertyType === "Independent House")
          || (propertyCategory === "Rent" &&
            buildingType === "Residential" &&
            propertyType === "Apartment")
          || (propertyCategory === "Rent" &&
            buildingType === "Residential" &&
            propertyType === "Villa")
          || (propertyCategory === "Rent" &&
            buildingType === "Residential" &&
            propertyType === "Plot")
          || (propertyCategory === "Rent" &&
            buildingType === "Residential" &&
            propertyType === "Builder Floor")
          || (propertyCategory === "Rent" &&
            buildingType === "Residential" &&
            propertyType === "Independent House")
          || (propertyCategory === "Rent" &&
            buildingType === "Commercial" &&
            propertyType === "Office Space 18")
          || (propertyCategory === "Rent" &&
            buildingType === "Commercial" &&
            propertyType === "Shop")
          || (propertyCategory === "Rent" &&
            buildingType === "Commercial" &&
            propertyType === "Land")
          || (propertyCategory === "Rent" &&
            buildingType === "Commercial" &&
            propertyType === "Office Space in IT/SEZ")
          || (propertyCategory === "Rent" &&
            buildingType === "Commercial" &&
            propertyType === "Showroom")
          || (propertyCategory === "Rent" &&
            buildingType === "Commercial" &&
            propertyType === "Warehouse")
          || (propertyCategory === "Rent" &&
            buildingType === "Commercial" &&
            propertyType === "Industrial Plot")
          || (propertyCategory === "Rent" &&
            buildingType === "Commercial" &&
            propertyType === "Co-working Space")
          || (propertyCategory === "Buy" &&
            buildingType === "Commercial" &&
            propertyType === "Showroom")
          || (propertyCategory === "Buy" &&
            buildingType === "Commercial" &&
            propertyType === "Office Space")
          || (propertyCategory === "Buy" &&
            buildingType === "Commercial" &&
            propertyType === "Shop")
          || (propertyCategory === "Buy" &&
            buildingType === "Commercial" &&
            propertyType === "Land")
          || (propertyCategory === "Buy" &&
            buildingType === "Commercial" &&
            propertyType === "Office Space in IT/SEZ")
          || (propertyCategory === "Buy" &&
            buildingType === "Commercial" &&
            propertyType === "Showroom")
          || (propertyCategory === "Buy" && buildingType === "Commercial" && propertyType === "Warehouse")
          || (propertyCategory === "Buy" && buildingType === "Commercial" && propertyType === "Industrial Plot")
          || (propertyCategory === "Buy" && buildingType === "Commercial" && propertyType === "Co-working Space")
          || (propertyCategory === "Rent" && buildingType === "Residential" && propertyType === "Penthouse")
        )
      ) {
        if (!formData.suited_for?.trim()) {
          errors.suited_for = "suited for is required";
        }
      }

      if (
        !(
          (propertyCategory === "Buy" &&
            buildingType === "Residential" &&
            (propertyType === "Apartment" ||
              propertyType === "Villa" ||
              propertyType === "Plot"))
          || (propertyCategory === "Buy" &&
            buildingType === "Residential" &&
            propertyType === "Builder Floor")
          || (propertyCategory === "Buy" &&
            buildingType === "Residential" &&
            propertyType === "Penthouse")
          || (propertyCategory === "Buy" &&
            buildingType === "Residential" &&
            propertyType === "Independent House")
          || (propertyCategory === "Rent" &&
            buildingType === "Residential" &&
            propertyType === "Apartment")
          || (propertyCategory === "Rent" &&
            buildingType === "Residential" &&
            propertyType === "Villa")
          || (propertyCategory === "Rent" &&
            buildingType === "Residential" &&
            propertyType === "Plot")
          || (propertyCategory === "Rent" &&
            buildingType === "Residential" &&
            propertyType === "Builder Floor")
          || (propertyCategory === "Rent" &&
            buildingType === "Residential" &&
            propertyType === "Penthouse")
          || (propertyCategory === "Rent" &&
            buildingType === "Residential" &&
            propertyType === "Independent House")
          || (propertyCategory === "Rent" &&
            buildingType === "Commercial" &&
            propertyType === "Office Space")
          || (propertyCategory === "Rent" &&
            buildingType === "Commercial" &&
            propertyType === "Shop")
          || (propertyCategory === "Rent" &&
            buildingType === "Commercial" &&
            propertyType === "Land")
          || (propertyCategory === "Rent" &&
            buildingType === "Commercial" &&
            propertyType === "Office Space in IT/SEZ")
          || (propertyCategory === "Rent" &&
            buildingType === "Commercial" &&
            propertyType === "Showroom")
          || (propertyCategory === "Rent" &&
            buildingType === "Commercial" &&
            propertyType === "Warehouse")
          || (propertyCategory === "Rent" &&
            buildingType === "Commercial" &&
            propertyType === "Industrial Plot")
          || (propertyCategory === "Rent" &&
            buildingType === "Commercial" &&
            propertyType === "Co-working Space")
          || (propertyCategory === "Buy" &&
            buildingType === "Commercial" &&
            propertyType === "Showroom")
          || (propertyCategory === "Buy" &&
            buildingType === "Commercial" &&
            propertyType === "Office Space")
          || (propertyCategory === "Buy" &&
            buildingType === "Commercial" &&
            propertyType === "Shop")
          || (propertyCategory === "Buy" &&
            buildingType === "Commercial" &&
            propertyType === "Land")
          || (propertyCategory === "Buy" &&
            buildingType === "Commercial" &&
            propertyType === "Office Space in IT/SEZ")
          || (propertyCategory === "Buy" &&
            buildingType === "Commercial" &&
            propertyType === "Showroom")
          || (propertyCategory === "Buy" &&
            buildingType === "Commercial" &&
            propertyType === "Warehouse")
          || (propertyCategory === "Buy" &&
            buildingType === "Commercial" &&
            propertyType === "Industrial Plot")
          || (propertyCategory === "Buy" &&
            buildingType === "Commercial" &&
            propertyType === "Co-working Space")
        )
      ) {
        if (!formData.food_charges_included?.trim()) {
          errors.food_charges_included = "food charges included is required";
        }
      }

      if (
        (propertyCategory === "Buy" && buildingType === "Residential" && propertyType === "Plot")
        ||
        (propertyCategory === "Rent" && buildingType === "Residential" && propertyType === "Plot")
      ) {
        if (!formData.plot_no?.trim()) {
          errors.plot_no = "plot no is required";
        }
      }

      if (
        !(
          (propertyCategory === "Buy" &&
            buildingType === "Residential" &&
            propertyType === "Plot")
          || (propertyCategory === "Rent" &&
            buildingType === "Residential" &&
            propertyType === "Plot")
          || (buildingType === "Commercial")
          || (propertyCategory === "Rent" &&
            buildingType === "Residential" &&
            propertyType === "PG")
        )
      ) {
        if (!formData.bhk_type?.trim()) {
          errors.bhk_type = "bhk type is required";
        }
      }
      if (formData.possession_status === "Under Construction") {
        if (!formData.possession_date?.trim()) {
          errors.possession_date = "Possession Date is required";
        }
      }

    }

    setFormErrors(errors);

    console.log(errors);
    return Object.keys(errors).length === 0;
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
                : completedSteps.includes(index)
                  ? "text-green-600"
                  : "text-gray-600"
                }`}
              onClick={() => {
                if (completedSteps.includes(index)) {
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
            <div className="max-w-3xl mx-auto rounded-xl  border border-gray-300 p-3 mb-20">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">
                Basic Details
              </h2>

              {/* Property Name */}
              <div className="mb-4">
                <label className="block text-gray-700 font-medium mb-1">
                  Property Name <span className="text-red-500 text-xl font-bold">*</span>
                </label>

                <input
                  type="text"
                  placeholder="Enter Name"
                  name="property_name"
                  className={`w-full p-3 rounded-lg outline-none focus:ring-2 focus:ring-purple-500 ${formErrors.property_name ? "border border-red-600" : "border border-gray-300"
                    }`}
                  value={formData.property_name}
                  onChange={handleInputChange}
                />

                {formErrors.property_name && (
                  <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                    <MdErrorOutline className="text-lg" />
                    {formErrors.property_name}
                  </p>
                )}
              </div>

              {/* Featured Checkbox */}
              <div className="flex items-center mb-4">
                <input
                  type="checkbox"
                  id="featured"
                  name="mark_as_featured"
                  className="mr-2 mb-2"
                  checked={formData.mark_as_featured === "Yes"}
                  onChange={(e) => {

                    if (e.target.checked && featureCount <= 0) {
                      setShowFeaturePopup(true);
                      return;
                    }

                    setFormData({
                      ...formData,
                      mark_as_featured: e.target.checked ? "Yes" : "No",
                    });
                  }}
                />
                <label
                  htmlFor="featured"
                  className="text-gray-700 flex items-center"
                >
                  Showcase Your Featured Property {" "}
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
                      className={`px-4 py-2 rounded-full border transition ${propertyCategory === category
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
                      className={`px-4 py-2 rounded-full border transition ${buildingType === type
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
                      className={`px-4 py-2 rounded-full border transition ${propertyType === type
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
                            className={`w-full border rounded-md p-3 text-gray-700 focus:ring-2 focus:ring-purple-500 outline-none ${formErrors.address ? "border-red-600" : "border-gray-300"
                              }`}
                          />
                        </Autocomplete>

                        {formErrors.address && (
                          <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                            <MdErrorOutline className="text-lg" />
                            {formErrors.address}
                          </p>
                        )}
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
                        <option value="Nepal">Nepal</option>
                        <option value="Bhutan">Bhutan</option>
                        <option value="China">China</option>
                        <option value="Myanmar">Myanmar</option>
                        <option value="Sri Lanka">Sri Lanka</option>
                        <option value="Afghanistan">Afghanistan</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-gray-700 font-medium">State</label>
                      <select
                        name="state"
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
                        <option value="NagaLand">NagaLand</option>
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
                        onChange={(e) => {
                          const value = e.target.value;
                          const isValid = /^[a-zA-Z0-9\s]*$/.test(value);
                          if (isValid) {
                            setCity(value);
                          }
                        }}
                        placeholder="Enter City"
                        className="w-full border rounded-md p-3 text-gray-700 focus:ring-2 focus:ring-purple-500 outline-none"
                      />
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
                        className="w-full border rounded-md p-3 text-gray-700 focus:ring-2 focus:ring-purple-500 outline-none"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}

          {activeStep === 2 && (
            <div className="max-w-5xl mx-auto bg-white rounded-xl mb-20">
              {!(
                (propertyCategory === "Rent" &&
                  buildingType === "Residential" &&
                  propertyType === "Plot")
                || (propertyCategory === "Rent" &&
                  buildingType === "Commercial" &&
                  propertyType === "Land")
                || (propertyCategory === "Rent" &&
                  buildingType === "Commercial" &&
                  propertyType === "Industrial Plot")
              ) && (
                  <div className="border border-gray-300 p-3 mb-3 rounded-xl">
                    <h2 className="text-2xl text-gray-900">Property Details</h2>
                    <p className="text-gray-500 mt-1">
                      Enter and manage essential information related to your property.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6 ">

                      {!(propertyCategory === "Rent")
                        && (
                          <div>
                            <label className="text-gray-700 font-medium">
                              Property Price <span className="text-red-500 text-xl font-bold">*</span>
                            </label>
                            <input
                              type="text"
                              placeholder="₹"
                              name="property_price"
                              value={formData.property_price}
                              onChange={(e) => {
                                const value = e.target.value;
                                if (/^\d*$/.test(value)) {
                                  handleInputChange(e);
                                }
                              }}
                              className={`w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none ${formErrors.property_price || !propertyPrice ? "border-red-600" : "border-gray-300"
                                }`}
                            />
                            {formErrors.property_price && (
                              <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                                <MdErrorOutline className="text-lg" />
                                {formErrors.property_price}
                              </p>
                            )}

                            {/* Suggested Price Card */}
                            <div className="mt-4 p-1 rounded-lg bg-pink-100 flex items-center space-x-1">
                              <span className="text-purple-500">✨</span>
                              <div>
                                <p className="text-gray-800 font-semibold">{formData.property_price}</p>
                                <p className="text-gray-600 text-sm">Suggested price for your area</p>
                              </div>
                            </div>
                          </div>
                        )}

                      {!(
                        (propertyCategory === "Buy" &&
                          buildingType === "Residential" &&
                          propertyType === "Plot")
                        || (propertyCategory === "Rent" &&
                          buildingType === "Residential" &&
                          propertyType === "Plot")
                        || (buildingType === "Commercial")
                        || (propertyCategory === "Rent" &&
                          buildingType === "Residential" &&
                          propertyType === "PG")
                      ) && (
                          <div>
                            <label className="text-gray-700 font-medium">
                              BHK <span className="text-red-500 text-xl font-bold">*</span>
                            </label>
                            <select
                              className={`w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none ${formErrors.bhk_type || !propertyPrice ? "border-red-600" : "border-gray-300"
                                }`}
                              value={formData.bhk_type}
                              onChange={(e) =>
                                setFormData({ ...formData, bhk_type: e.target.value })
                              }
                            >
                              <option value="">Select Configuration</option>
                              <option value="Studio">Studio</option>
                              <option value="1 RK">1 RK</option>
                              <option value="1 BHK">1 BHK</option>
                              <option value="1.5 BHK">1.5 BHK</option>
                              <option value="2 BHK">2 BHK</option>
                              <option value="2.5 BHK">2.5 BHK</option>
                              <option value="3 BHK">3 BHK</option>
                              <option value="3.5 BHK">3.5 BHK</option>
                              <option value="4 BHK">4 BHK</option>
                              <option value="5 BHK">5 BHK</option>
                              <option value="6 BHK">6 BHK</option>
                              <option value="6+ BHK">6+ BHK</option>
                            </select>
                            {formErrors.bhk_type && (
                              <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                                <MdErrorOutline className="text-lg" />
                                {formErrors.bhk_type}
                              </p>
                            )}
                          </div>
                        )}

                      {!(
                        (propertyCategory === "Buy" &&
                          buildingType === "Residential" &&
                          propertyType === "Plot")
                        || (propertyCategory === "Rent" &&
                          buildingType === "Residential" &&
                          propertyType === "Plot")
                        || (propertyCategory === "Rent" &&
                          buildingType === "Commercial" &&
                          propertyType === "Land")
                        || (propertyCategory === "Rent" &&
                          buildingType === "Commercial" &&
                          propertyType === "Industrial Plot")
                        || (propertyCategory === "Buy" &&
                          buildingType === "Commercial" &&
                          propertyType === "Land")
                        || (propertyCategory === "Buy" &&
                          buildingType === "Commercial" &&
                          propertyType === "Warehouse")
                        || (propertyCategory === "Buy" &&
                          buildingType === "Commercial" &&
                          propertyType === "Industrial Plot")
                      ) && (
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
                        )}

                    </div>
                  </div>
                )}

              {/* Area Details Section */}
              <div className="border border-gray-300 p-3 mb-3 rounded-xl">
                <h2 className="text-2xl text-gray-900">
                  Area Details
                </h2>
                <p className="text-gray-500 mt-1">
                  Comprehensive overview covering scale, financials, features, timeline, and compliance of the property Area Details.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                  <div>
                    <label className="text-gray-700 font-medium">
                      Area <span className="text-red-500 text-xl font-bold">*</span>
                    </label>
                    <input
                      type="text"
                      name="area"
                      value={formData.area}
                      onChange={(e) => {
                        const value = e.target.value;
                        if (/^\d{0,10}$/.test(value)) {
                          handleInputChange(e);
                        }
                      }}
                      className={`w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none ${formErrors.area ? "border-red-600" : "border-gray-300"
                        }`}
                    />
                    {formErrors.area && (
                      <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                        <MdErrorOutline className="text-lg" />
                        {formErrors.area}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="text-gray-700 font-medium">
                      Area In <span className="text-red-500 text-xl font-bold">*</span>
                    </label>
                    <select
                      className={`w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none ${formErrors.area_in ? "border-red-600" : "border-gray-300"
                        }`}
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
                    {formErrors.area_in && (
                      <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                        <MdErrorOutline className="text-lg" />
                        {formErrors.area_in}
                      </p>
                    )}
                  </div>

                  {!(
                    (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Plot")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Plot")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Industrial Plot")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Land")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Land")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Industrial Plot")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Industrial Plot")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "PG")
                  ) && (
                      <div>
                        <label className="text-gray-700 font-medium">
                          Area Type <span className="text-red-500 text-xl font-bold">*</span>
                        </label>
                        <select
                          className={`w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none ${formErrors.area_type ? "border-red-600" : "border-gray-300"
                            }`}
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
                        {formErrors.area_type && (
                          <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                            <MdErrorOutline className="text-lg" />
                            {formErrors.area_type}
                          </p>
                        )}
                      </div>
                    )}
                </div>


              </div>

              <div className="border border-gray-300 p-3 mb-3 rounded-xl">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">

                  {!(
                    (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Plot")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Plot")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "PG")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Office Space")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Shop")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Land")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Office Space in IT/SEZ")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Showroom")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Warehouse")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Industrial Plot")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Co-working Space")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Land")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Industrial Plot")
                  ) && (
                      <div>
                        <label className="text-gray-700 font-medium">Possession Status</label>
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
                    )}

                  {formData.possession_status === "Under Construction" && (
                    <div>
                      <label className="text-gray-700 font-medium">
                        Possession Date <span className="text-red-500 text-xl font-bold">*</span>
                      </label>
                      <input
                        type="date"
                        name="possession_date"
                        className={`w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none ${formErrors.possession_date ? "border-red-600" : "border-purple-300"
                          }`}
                        value={formData.possession_date || ""}
                        onChange={(e) =>
                          setFormData({ ...formData, possession_date: e.target.value })
                        }
                      />
                      {formErrors.possession_date && (
                        <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                          <MdErrorOutline className="text-lg" />
                          {formErrors.possession_date}
                        </p>
                      )}
                    </div>
                  )}


                  {!(
                    (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Villa") ||
                    (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Apartment") ||
                    (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Plot")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Penthouse")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Builder Floor")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Independent House")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Apartment")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Villa")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Plot")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Builder Floor")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Penthouse")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Independent House")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "PG")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Office Space")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Shop")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Land")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Office Space in IT/SEZ 22")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Showroom")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Warehouse")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Industrial Plot")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Co-working Space")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Land")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Industrial Plot")
                  ) && (
                      <div>
                        <label className="text-gray-700 font-medium">
                          Developer
                        </label>
                        <input
                          type="text"
                          name="developer"
                          className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                          value={formData.developer}
                          onChange={(e) => {
                            const value = e.target.value;
                            if (/^[a-zA-Z0-9]{0,10}$/.test(value)) {
                              handleInputChange(e);
                            }
                          }}
                        />
                      </div>
                    )}

                  {!(
                    (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Villa")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Apartment")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Plot")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Penthouse")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Independent House")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Apartment")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Villa")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Plot")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Builder Floor")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Penthouse")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Independent House")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "PG")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Office Space")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Shop")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Land")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Office Space in IT/SEZ")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Showroom")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Warehouse")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Industrial Plot")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Co-working Space")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Showroom")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Office Space")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Shop")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Land")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Office Space in IT/SEZ")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Showroom")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Warehouse")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Industrial Plot")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Co-working Space")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Builder Floor")
                  ) && (
                      <div>
                        <label className="text-gray-700 font-medium">
                          Project Type
                        </label>
                        <input
                          type="text"
                          name="project_type"
                          className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                          value={formData.project_type}
                          onChange={(e) => {
                            const value = e.target.value;
                            if (/^[a-zA-Z0-9]{0,10}$/.test(value)) {
                              handleInputChange(e);
                            }
                          }}
                        />
                      </div>
                    )}

                  {!(
                    (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Plot")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Plot")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "PG")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Land")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Warehouse")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Industrial Plot")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Land")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Warehouse")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Industrial Plot")
                  ) && (
                      <div>
                        <label className="text-gray-700 font-medium">
                          Floor Number
                        </label>
                        <input
                          type="text"
                          name="property_floor"
                          className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                          value={formData.property_floor}
                          onChange={(e) => {
                            const value = e.target.value;
                            if (/^[a-zA-Z0-9]{0,10}$/.test(value)) {
                              handleInputChange(e);
                            }
                          }}
                        />
                      </div>
                    )}

                  {!(
                    (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Plot")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Plot")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "PG")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Land")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Warehouse")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Industrial Plot")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Land")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Warehouse")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Industrial Plot")
                  ) && (
                      <div>
                        <label className="text-gray-700 font-medium">
                          Tower/Block Name
                        </label>
                        <input
                          type="text"
                          name="block"
                          className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                          value={formData.block}
                          onChange={(e) => {
                            const value = e.target.value;
                            if (/^[a-zA-Z0-9]{0,10}$/.test(value)) {
                              handleInputChange(e);
                            }
                          }}
                        />
                      </div>
                    )}


                  {!(
                    (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Plot")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Plot")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "PG")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Land")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Office Space in IT/SEZ")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Warehouse")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Industrial Plot")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Co-working Space")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Showroom")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Office Space")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Shop")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Land")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Office Space in IT/SEZ")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Showroom")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Warehouse")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Industrial Plot")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Co-working Space")
                  ) && (
                      <div>
                        <label className="text-gray-700 font-medium">
                          Total Floor
                        </label>
                        <input
                          type="text"
                          name="total_floor"
                          className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                          value={formData.total_floor}
                          onChange={(e) => {
                            const value = e.target.value;
                            if (/^[a-zA-Z0-9]{0,10}$/.test(value)) {
                              handleInputChange(e);
                            }
                          }}
                        />
                      </div>
                    )}

                  {!(
                    (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Villa")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Apartment")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Plot")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Builder Floor")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Penthouse")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Independent House")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Apartment")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Plot")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Builder Floor")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Penthouse")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Villa")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Independent House")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "PG")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Office Space")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Shop")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Land")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Office Space in IT/SEZ")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Showroom")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Warehouse")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Industrial Plot")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Co-working Space")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Showroom")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Office Space")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Shop")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Land")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Office Space in IT/SEZ")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Showroom")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Warehouse")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Industrial Plot")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Co-working Space")
                  ) && (
                      <div>
                        <label className="text-gray-700 font-medium">
                          Transaction Type
                        </label>
                        <input
                          type="text"
                          name="transaction_type"
                          className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                          value={formData.transaction_type}
                          onChange={(e) => {
                            const value = e.target.value;
                            if (/^[a-zA-Z0-9]{0,10}$/.test(value)) {
                              handleInputChange(e);
                            }
                          }}
                        />
                      </div>
                    )}

                  {!(
                    (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Plot")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Plot")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "PG")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Office Space")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Shop")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Land")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Office Space in IT/SEZ")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Warehouse")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Industrial Plot")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Co-working Space")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Showroom")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Office Space")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Shop")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Land")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Office Space in IT/SEZ")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Showroom")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Warehouse")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Industrial Plot")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Co-working Space")
                  ) && (
                      <div>
                        <label className="text-gray-700 font-medium">Additional Rooms</label>
                        <Select
                          isMulti
                          name="additional_rooms"
                          options={options}
                          value={options.filter(opt => formData.additional_rooms.includes(opt.value))}
                          onChange={(selectedOptions) =>
                            handleInputChange({
                              target: {
                                name: "additional_rooms",
                                value: selectedOptions.map((opt) => opt.value),
                              },
                            })
                          }
                          components={{ MultiValue: CustomMultiValue }}
                          placeholder="Select Additional Room"
                          classNamePrefix="react-select"
                          styles={{
                            control: (base, state) => ({
                              ...base,
                              minHeight: "60px",
                              padding: "6px",
                              borderColor: state.isFocused ? "#a855f7" : "#d1d5db",
                              boxShadow: state.isFocused ? "0 0 0 2px #a855f7" : "none",
                              borderRadius: "0.5rem",
                              fontSize: "16px",
                              display: "flex",
                              flexWrap: "nowrap",
                              overflowX: "auto",
                            }),
                            valueContainer: (base) => ({
                              ...base,
                              padding: "0 6px",
                              display: "flex",
                              flexWrap: "nowrap",
                              gap: "6px",
                              overflowX: "auto",
                              scrollbarWidth: "thin",
                              alignItems: "center",
                            }),
                            placeholder: (base) => ({
                              ...base,
                              color: "#1f2937",
                              fontSize: "16px",
                            }),
                            multiValue: (base) => ({
                              ...base,
                              backgroundColor: "#ede9fe",
                              borderRadius: "0.375rem",
                              display: "flex",
                              alignItems: "center",
                              padding: "2px 6px",
                              whiteSpace: "nowrap",
                            }),
                            multiValueLabel: (base) => ({
                              ...base,
                              color: "#6b21a8",
                              fontWeight: "500",
                            }),
                            multiValueRemove: (base) => ({
                              ...base,
                              color: "#6b21a8",
                              ':hover': {
                                backgroundColor: "#ddd6fe",
                                color: "#4c1d95",
                              }
                            }),
                          }}

                        />
                      </div>
                    )}

                  {!(
                    (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Warehouse")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Industrial Plot")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Co-working Space")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Office Space")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Shop")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Warehouse")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Industrial Plot")
                  ) && (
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
                    )}

                  {!(
                    (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Plot")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Plot")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Land")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Warehouse")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Industrial Plot")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Land")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Warehouse")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Industrial Plot")
                  ) && (
                      <div>
                        <label className="text-gray-700 font-medium">
                          Furnishing Type <span className="text-red-500 text-xl font-bold">*</span>
                        </label>
                        <select
                          className={`w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none ${formErrors.furnished_type ? "border-red-600" : "border-gray-300"
                            }`} onChange={(e) =>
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
                        {formErrors.furnished_type && (
                          <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                            <MdErrorOutline className="text-lg" />
                            {formErrors.furnished_type}
                          </p>
                        )}
                      </div>
                    )}

                  {!(
                    (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Plot")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Plot")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Land")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Industrial Plot")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Land")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Industrial Plot")
                  ) && (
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
                    )}

                  {!(
                    (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Plot")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Plot")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "PG")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Land")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Industrial Plot")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Land")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Industrial Plot")
                  ) && (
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
                    )}

                  {!(
                    (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Plot")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Plot")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "PG")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Land")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Industrial Plot")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Land")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Industrial Plot")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Industrial Plot")
                  ) && (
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
                    )}

                  {!(
                    (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Plot")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "PG")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Land")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Showroom")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Warehouse")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Industrial Plot")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Co-working Space")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Showroom")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Shop")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Land")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Showroom")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Warehouse")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Industrial Plot")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Co-working Space")
                  ) && (
                      <div>
                        <label className="text-gray-700 font-medium">Balcony</label>
                        <select
                          name="balcony"
                          className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                          value={formData.balcony}
                          onChange={handleInputChange}
                        >
                          <option value="">Select Balcony Type</option>
                          <option value="Connected">Connected</option>
                          <option value="Individual">Individual</option>
                          <option value="Room-attached">Room-attached</option>
                        </select>
                      </div>
                    )}

                  {!(
                    (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Plot")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Plot")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Land")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Showroom")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Industrial Plot")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Land")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Industrial Plot")
                  ) && (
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
                    )}

                  {!(
                    (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Industrial Plot")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Shop")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Warehouse")
                  ) && (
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
                    )}


                  {!(
                    (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Plot")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Plot")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Shop")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Land")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Industrial Plot")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Co-working Space")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Shop")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Land")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Industrial Plot")
                  ) && (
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
                    )}

                  {!(
                    (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Plot")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Plot")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Land")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Industrial Plot")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Co-working Space")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Showroom")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Shop")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Land")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Industrial Plot")
                  ) && (
                      <div>
                        <label className="text-gray-700 font-medium">Water Source</label>
                        <select
                          className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                          value={formData.water_source}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              water_source: e.target.value,
                            })
                          }
                        >
                          <option value="">Select Water Source</option>
                          <option value="Municipal Supply">Municipal Supply</option>
                          <option value="Borewell/ Underground">Borewell/ Underground</option>
                          <option value="Others">Others</option>
                        </select>
                      </div>
                    )}


                  {!(
                    (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Plot")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Plot")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "PG")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Land")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Warehouse")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Industrial Plot")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Land")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Warehouse")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Industrial Plot")
                  ) && (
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
                    )}


                  {!(
                    (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Apartment") ||
                    (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Villa")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Builder Floor")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Penthouse")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Independent House")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Apartment")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Villa")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Builder Floor")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Penthouse")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Independent House")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "PG")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Office Space")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Shop")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Land")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Office Space in IT/SEZ 22")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Showroom")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Warehouse")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Co-working Space")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Showroom")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Office Space")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Shop")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Land")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Office Space in IT/SEZ")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Showroom")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Warehouse")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Co-working Space")
                  ) && (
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
                    )}


                  {!(
                    (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Apartment") ||
                    (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Villa")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Plot")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Builder Floor")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Independent House")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Penthouse")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Apartment")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Villa")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Plot")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Builder Floor")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "PG")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Shop")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Land")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Showroom ")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Warehouse ")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Industrial Plot")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Co-working Space")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Showroom")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Shop")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Land")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Showroom")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Warehouse")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Industrial Plot")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Co-working Space")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Penthouse")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Independent House")
                  ) && (
                      <div>
                        <label className="text-gray-700 font-medium">Office Space Type</label>
                        <select
                          className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                          value={formData.office_space_type}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              office_space_type: e.target.value,
                            })
                          }
                        >
                          <option value="">Select Office Space Type</option>
                          <option value="Semi-Fitted">Semi-Fitted</option>
                          <option value="Fitted Space">Fitted Space</option>
                          <option value="Shell and Core">Shell and Core</option>
                        </select>
                      </div>
                    )}


                  {!(
                    (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Apartment") ||
                    (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Villa")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Plot")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Builder Floor")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Penthouse")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Independent House")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Apartment")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Villa")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Plot")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Builder Floor")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Penthouse")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Independent House")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "PG")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Land")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Office Space in IT/SEZ")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Warehouse")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Industrial Plot")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Land")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Warehouse")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Industrial Plot")
                  ) && (
                      <div>
                        <label className="text-gray-700 font-medium">Pantry</label>
                        <select
                          className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                          value={formData.pantry}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              pantry: e.target.value,
                            })
                          }
                        >
                          <option value="">Select Pantry Type</option>
                          <option value="Wet">Wet</option>
                          <option value="Dry">Dry</option>
                          <option value="None">None</option>
                        </select>

                      </div>
                    )}


                  {!(
                    (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Apartment") ||
                    (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Villa")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Plot")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Builder Floor")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Penthouse")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Independent House")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Apartment")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Villa")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Plot")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Builder Floor")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Penthouse")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Independent House")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "PG")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Land")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Industrial Plot")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Land")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Warehouse")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Industrial Plot")
                  ) && (
                      <div>
                        <label className="text-gray-700 font-medium">
                          Personal Washroom
                        </label>
                        <select
                          name="personal_washroom"
                          value={formData.personal_washroom}
                          onChange={handleInputChange}
                          className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                        >
                          <option value="">Select</option>
                          <option value="Yes">Yes</option>
                          <option value="No">No</option>
                        </select>
                      </div>
                    )}


                  {!(
                    (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Apartment") ||
                    (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Villa")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Apartment")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Plot")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Builder Floor")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "PG") ||
                    (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Office Space 18") ||
                    (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Land 22") ||
                    (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Office Space in IT/SEZ 22")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Land")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Land")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Villa")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Builder Floor")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Penthouse")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Penthouse")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Independent House")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Independent House")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Plot")
                  ) && (
                      <div>
                        <label className="text-gray-700 font-medium">
                          Ceiling Height
                        </label>
                        <input
                          type="text"
                          name="ceiling_height"
                          className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                          value={formData.ceiling_height}
                          onChange={(e) => {
                            const value = e.target.value;
                            if (/^[a-zA-Z0-9]{0,10}$/.test(value)) {
                              handleInputChange(e);
                            }
                          }}
                        />
                      </div>
                    )}


                  {!(
                    (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Apartment") ||
                    (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Villa")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Plot")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Builder Floor")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Penthouse")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Independent House")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Apartment")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Villa")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Plot")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Builder Floor")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Penthouse")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Independent House")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Shop")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Land")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Office Space in IT/SEZ")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Showroom")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Warehouse")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Industrial Plot")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Office Space")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Shop")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Land")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Office Space in IT/SEZ")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Showroom")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Warehouse")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Industrial Plot")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "PG")
                  ) && (
                      <div>
                        <label className="text-gray-700 font-medium">Seat Type</label>
                        <select
                          className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                          value={formData.seat_type}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              seat_type: e.target.value,
                            })
                          }
                        >
                          <option value="">Select Seat Type</option>
                          <option value="Open Seat">Open Seat</option>
                          <option value="Private Cabin">Private Cabin</option>
                          <option value="Conference Cabin">Conference Cabin</option>
                        </select>
                      </div>
                    )}


                  {!(
                    (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      (propertyType === "Apartment" ||
                        propertyType === "Villa" ||
                        propertyType === "Plot"))
                    || (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Builder Floor")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Penthouse")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Independent House")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Apartment")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Villa")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Plot")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Builder Floor")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Penthouse")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Independent House")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Office Space 18")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Shop")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Land")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Office Space in IT/SEZ")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Showroom")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Warehouse")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Industrial Plot")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Co-working Space")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Showroom")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Office Space")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Shop")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Land")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Office Space in IT/SEZ")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Showroom")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Warehouse")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Industrial Plot")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "PG")
                  ) && (
                      <div>
                        <label className="text-gray-700 font-medium">
                          Number of Seats Available
                        </label>
                        <input
                          type="text"
                          name="number_of_seats_available"
                          className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                          value={formData.number_of_seats_available}
                          onChange={(e) => {
                            const value = e.target.value;
                            if (/^[a-zA-Z0-9]{0,10}$/.test(value)) {
                              handleInputChange(e);
                            }
                          }}
                        />
                      </div>
                    )}


                  {!(
                    (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      (propertyType === "Apartment" ||
                        propertyType === "Villa" ||
                        propertyType === "Plot"))
                    || (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Builder Floor")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Penthouse")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Independent House")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Showroom ")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Office Space")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Shop")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Office Space in IT/SEZ")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Showroom")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Warehouse")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Industrial Plot")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Co-working Space")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Land")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Apartment")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Villa")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Builder Floor")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Penthouse")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Independent House")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Plot")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "PG")
                  ) && (
                      <div>
                        <label className="text-gray-700 font-medium">
                          Rent <span className="text-red-500 text-xl font-bold">*</span>
                        </label>
                        <input
                          type="text"
                          name="rent"
                          className={`w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none ${formErrors.rent ? "border-red-600" : "border-gray-300"
                            }`}
                          value={formData.rent}
                          onChange={(e) => {
                            const value = e.target.value;
                            if (/^[a-zA-Z0-9]{0,10}$/.test(value)) {
                              handleInputChange(e);
                            }
                          }}
                        />
                        {formErrors.rent && (
                          <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                            <MdErrorOutline className="text-lg" />
                            {formErrors.rent}
                          </p>
                        )}
                      </div>
                    )}

                  {!(
                    (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      (propertyType === "Apartment" ||
                        propertyType === "Villa" ||
                        propertyType === "Plot"))
                    || (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Builder Floor")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Penthouse")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Independent House")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Showroom")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Office Space")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Shop")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Land")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Office Space in IT/SEZ")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Showroom")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Warehouse")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Industrial Plot")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Co-working Space")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Apartment")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Villa")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Builder Floor")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Penthouse")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Independent House")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Plot")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "PG")
                  ) && (
                      <div>
                        <label className="text-gray-700 font-medium">Rent Duration</label>
                        <select
                          className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                          value={formData.rent_duration}
                          onChange={handleInputChange}
                        >
                          <option value="">Select Rent Duration</option>
                          <option value="Per Month">Per Month</option>
                          <option value="Per Year">Per Year</option>
                        </select>
                      </div>
                    )}


                  {!(
                    (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      (propertyType === "Apartment" ||
                        propertyType === "Villa" ||
                        propertyType === "Plot"))
                    || (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Builder Floor")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Penthouse")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Independent House")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Land")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Industrial Plot")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Showroom")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Office Space")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Shop")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Land")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Office Space in IT/SEZ")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Showroom")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Warehouse")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Industrial Plot")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Co-working Space")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Land")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Apartment")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Villa")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Builder Floor")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Penthouse")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Independent House")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Plot")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "PG")
                  ) && (
                      <div>
                        <label className="text-gray-700 font-medium">
                          Maintenance Cost
                        </label>
                        <input
                          type="text"
                          className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                          name="maintenance_cost"
                          value={formData.maintenance_cost}
                          onChange={(e) => {
                            const value = e.target.value;
                            if (/^[a-zA-Z0-9]{0,10}$/.test(value)) {
                              handleInputChange(e);
                            }
                          }}
                        />
                      </div>
                    )}

                  {!(
                    (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      (propertyType === "Apartment" ||
                        propertyType === "Villa" ||
                        propertyType === "Plot"))
                    || (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Builder Floor")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Penthouse")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Independent House")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Land")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Industrial Plot")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Showroom")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Office Space")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Shop")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Land")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Office Space in IT/SEZ")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Showroom")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Warehouse")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Industrial Plot")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Co-working Space")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Apartment")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Villa")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Builder Floor")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Penthouse")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Independent House")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Plot")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "PG")
                  ) && (
                      <div>
                        <label className="text-gray-700 font-medium">Maintenance Frequency</label>
                        <select
                          className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                          value={formData.maintenance_frequency}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              maintenance_frequency: e.target.value,
                            })
                          }
                        >
                          <option value="">Select Maintenance Frequency</option>
                          <option value="Per Sqft">Per Sqft</option>
                          <option value="Monthly">Monthly</option>
                          <option value="Quarterly">Quarterly</option>
                          <option value="Yearly">Yearly</option>
                          <option value="One-Time">One-Time</option>
                        </select>
                      </div>
                    )}

                  {!(
                    (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      (propertyType === "Apartment" ||
                        propertyType === "Villa" ||
                        propertyType === "Plot"))
                    || (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Builder Floor")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Penthouse")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Independent House")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Plot")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Independent House")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Office Space")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Land ")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Office Space in IT/SEZ")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Showroom")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Warehouse")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Industrial Plot")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Industrial Plot")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Co-working Space")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Showroom")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Office Space")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Shop")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Land")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Office Space in IT/SEZ")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Showroom")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Warehouse")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Industrial Plot")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Co-working Space")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Land")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Apartment")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Villa")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Builder Floor")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Penthouse")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Independent House")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "PG")
                  ) && (
                      <div>
                        <label className="text-gray-700 font-medium">Maintenance Included</label>
                        <select
                          className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                          value={formData.maintenance_included}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              maintenance_included: e.target.value,
                            })
                          }
                        >
                          <option value="">Select Maintenance Included</option>
                          <option value="Yes">Yes</option>
                          <option value="No">No</option>
                        </select>
                      </div>
                    )}

                  {!(
                    (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      (propertyType === "Apartment" ||
                        propertyType === "Villa" ||
                        propertyType === "Plot"))
                    || (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Builder Floor")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Penthouse")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Independent House")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Showroom")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Office Space")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Shop")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Land")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Office Space in IT/SEZ")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Showroom")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Warehouse")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Industrial Plot")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Co-working Space")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Apartment")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Villa")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Builder Floor")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Penthouse")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Independent House")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "PG")
                  ) && (
                      <div>
                        <label className="text-gray-700 font-medium">
                          Security Deposit Type <span className="text-red-500 text-xl font-bold">*</span>
                        </label>
                        <select
                          className={`w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none ${formErrors.security_deposit_type ? "border-red-600" : "border-gray-300"
                            }`}
                          value={formData.security_deposit_type}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              security_deposit_type: e.target.value,
                            })
                          }
                        >
                          <option value="">Select Deposit Type</option>
                          <option value="Zero Deposit">Zero Deposit</option>
                          <option value="One Month">One Month</option>
                          <option value="Two Months">Two Months</option>
                          <option value="Other">Other</option>
                        </select>
                        {formErrors.security_deposit_type && (
                          <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                            <MdErrorOutline className="text-lg" />
                            {formErrors.security_deposit_type}
                          </p>
                        )}
                      </div>
                    )}

                  {!(
                    (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      (propertyType === "Apartment" ||
                        propertyType === "Villa" ||
                        propertyType === "Plot"))
                    || (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Builder Floor")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Penthouse")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Independent House")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Plot")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Penthouse")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Independent House")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Land 22")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Office Space in IT/SEZ")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Warehouse")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Industrial Plot")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Co-working Space")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Showroom")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Office Space")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Shop")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Land")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Office Space in IT/SEZ")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Showroom")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Warehouse")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Industrial Plot")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Co-working Space")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Apartment")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Villa")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Builder Floor")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "PG")
                  ) && (

                      <div>
                        <label className="text-gray-700 font-medium">
                          Custom Deposit Amount
                        </label>
                        <input
                          type="text"
                          name="custom_deposit_amount"
                          className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                          value={formData.custom_deposit_amount}
                          onChange={(e) => {
                            const value = e.target.value;
                            if (/^[a-zA-Z0-9]{0,10}$/.test(value)) {
                              handleInputChange(e);
                            }
                          }}
                        />
                      </div>
                    )}

                  {!(
                    (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      (propertyType === "Apartment" ||
                        propertyType === "Villa" ||
                        propertyType === "Plot"))
                    || (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Builder Floor")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Penthouse")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Independent House")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Plot")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Builder Floor")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Land")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Office Space in IT/SEZ 22")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Showroom")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Co-working Space")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Showroom")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Office Space")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Shop")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Land")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Office Space in IT/SEZ")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Showroom")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Warehouse")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Industrial Plot")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Co-working Space")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Apartment")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Villa")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Builder Floor")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Penthouse")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Independent House")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "PG")
                  ) && (

                      <div>
                        <label className="text-gray-700 font-medium">Available for Company Lease</label>
                        <select
                          className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                          value={formData.available_for_company_lease}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              available_for_company_lease: e.target.value,
                            })
                          }
                        >
                          <option value="">Select Option</option>
                          <option value="Yes">Yes</option>
                          <option value="No">No</option>
                        </select>
                      </div>
                    )}

                  {!(
                    (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      (propertyType === "Apartment" ||
                        propertyType === "Villa" ||
                        propertyType === "Plot"))
                    || (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Builder Floor")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Penthouse")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Independent House")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Apartment")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Villa")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Plot")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Builder Floor")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Independent House")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Office Space")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Shop")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Land")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Office Space in IT/SEZ")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Showroom")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Warehouse")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Industrial Plot")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Co-working Space")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Showroom")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Office Space")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Shop")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Land")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Office Space in IT/SEZ")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Showroom")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Warehouse")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Industrial Plot")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Co-working Space")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Penthouse")
                  ) && (

                      <div>
                        <label className="text-gray-700 font-medium">
                          Available For <span className="text-red-500 text-xl font-bold">*</span>
                        </label>
                        <select
                          className={`w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none ${formErrors.available_for ? "border-red-600" : "border-gray-300"
                            }`}
                          value={formData.available_for}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              available_for: e.target.value,
                            })
                          }
                        >
                          <option value="">Select Availability</option>
                          <option value="Girls">Girls</option>
                          <option value="Boys">Boys</option>
                          <option value="All">All</option>
                        </select>
                        {formErrors.available_for && (
                          <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                            <MdErrorOutline className="text-lg" />
                            {formErrors.available_for}
                          </p>
                        )}
                      </div>
                    )}


                  {!(
                    (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      (propertyType === "Apartment" ||
                        propertyType === "Villa" ||
                        propertyType === "Plot"))
                    || (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Builder Floor")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Penthouse")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Independent House")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Apartment")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Villa")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Plot")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Builder Floor")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Independent House")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Office Space 18")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Shop")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Land")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Office Space in IT/SEZ")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Showroom")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Warehouse")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Industrial Plot")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Co-working Space")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Showroom")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Office Space")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Shop")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Land")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Office Space in IT/SEZ")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Showroom")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Warehouse")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Industrial Plot")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Co-working Space")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Penthouse")
                  ) && (

                      <div>
                        <label className="text-gray-700 font-medium">
                          Suited For <span className="text-red-500 text-xl font-bold">*</span>
                        </label>
                        <select
                          className={`w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none ${formErrors.suited_for ? "border-red-600" : "border-gray-300"
                            }`}
                          value={formData.suited_for}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              suited_for: e.target.value,
                            })
                          }
                        >
                          <option value="">Select Suitability</option>
                          <option value="Students">Students</option>
                          <option value="Working Professionals">Working Professionals</option>
                          <option value="Any">Any</option>
                        </select>
                        {formErrors.suited_for && (
                          <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                            <MdErrorOutline className="text-lg" />
                            {formErrors.suited_for}
                          </p>
                        )}
                      </div>
                    )}


                  {!(
                    (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      (propertyType === "Apartment" ||
                        propertyType === "Villa" ||
                        propertyType === "Plot"))
                    || (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Builder Floor")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Penthouse")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Independent House")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Apartment")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Villa")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Plot")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Builder Floor")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Penthouse")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Independent House")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Office Space")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Shop")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Land")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Office Space in IT/SEZ")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Showroom")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Warehouse")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Industrial Plot")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Co-working Space")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Showroom")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Office Space")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Shop")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Land")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Office Space in IT/SEZ")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Showroom")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Warehouse")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Industrial Plot")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Co-working Space")
                  ) && (

                      <div>
                        <label className="text-gray-700 font-medium block mb-2">
                          Room Type <span className="text-red-500 text-xl font-bold">*</span>
                        </label>

                        <Select
                          isMulti
                          name="room_type"
                          options={roomOptions}
                          value={roomOptions.filter(opt => formData.room_type.includes(opt.value))}
                          onChange={(selectedOptions) =>
                            handleInputChange({
                              target: {
                                name: "room_type",
                                value: selectedOptions.map((opt) => opt.value),
                              },
                            })
                          }
                          components={{ MultiValue: CustomMultiValue }}
                          placeholder="Select Room Types"
                          classNamePrefix="react-select"
                          styles={{
                            control: (base, state) => ({
                              ...base,
                              minHeight: "60px",
                              padding: "6px",
                              borderColor: state.isFocused ? "#a855f7" : "#d1d5db",
                              boxShadow: state.isFocused ? "0 0 0 2px #a855f7" : "none",
                              borderRadius: "0.5rem",
                              fontSize: "16px",
                              display: "flex",
                              flexWrap: "nowrap",
                              overflowX: "auto",
                            }),
                            valueContainer: (base) => ({
                              ...base,
                              padding: "0 6px",
                              display: "flex",
                              flexWrap: "nowrap",
                              gap: "6px",
                              overflowX: "auto",
                              scrollbarWidth: "thin",
                              alignItems: "center",
                            }),
                            placeholder: (base) => ({
                              ...base,
                              color: "#1f2937",
                              fontSize: "16px",
                            }),
                            multiValue: (base) => ({
                              ...base,
                              backgroundColor: "#ede9fe",
                              borderRadius: "0.375rem",
                              display: "flex",
                              alignItems: "center",
                              padding: "2px 6px",
                              whiteSpace: "nowrap",
                            }),
                            multiValueLabel: (base) => ({
                              ...base,
                              color: "#6b21a8",
                              fontWeight: "500",
                            }),
                            multiValueRemove: (base) => ({
                              ...base,
                              color: "#6b21a8",
                              ':hover': {
                                backgroundColor: "#ddd6fe",
                                color: "#4c1d95",
                              }
                            }),
                          }}
                        />
                        {formErrors.room_type && (
                          <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                            <MdErrorOutline className="text-lg" />
                            {formErrors.room_type}
                          </p>
                        )}
                      </div>
                    )}

                  {!(
                    (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      (propertyType === "Apartment" ||
                        propertyType === "Villa" ||
                        propertyType === "Plot"))
                    || (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Builder Floor")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Penthouse")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Independent House")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Apartment")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Villa")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Plot")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Builder Floor")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Penthouse")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Independent House")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Office Space")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Shop")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Land")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Office Space in IT/SEZ")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Showroom")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Warehouse")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Industrial Plot")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Co-working Space")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Showroom")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Office Space")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Shop")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Land")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Office Space in IT/SEZ")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Showroom")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Warehouse")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Industrial Plot")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Co-working Space")
                  ) && (

                      <div>
                        <label className="text-gray-700 font-medium">Food Available</label>
                        <Select
                          isMulti
                          name="food_available"
                          options={foodOptions}
                          value={foodOptions.filter(opt => formData.food_available.includes(opt.value))}
                          onChange={(selectedOptions) =>
                            handleInputChange({
                              target: {
                                name: "food_available",
                                value: selectedOptions.map((opt) => opt.value),
                              },
                            })
                          }
                          components={{ MultiValue: CustomMultiValue }}
                          placeholder="Select food available"
                          classNamePrefix="react-select"
                          styles={{
                            control: (base, state) => ({
                              ...base,
                              minHeight: "60px",
                              padding: "6px",
                              borderColor: state.isFocused ? "#a855f7" : "#d1d5db",
                              boxShadow: state.isFocused ? "0 0 0 2px #a855f7" : "none",
                              borderRadius: "0.5rem",
                              fontSize: "16px",
                              display: "flex",
                              flexWrap: "nowrap",
                              overflowX: "auto",
                            }),
                            valueContainer: (base) => ({
                              ...base,
                              padding: "0 6px",
                              display: "flex",
                              flexWrap: "nowrap",
                              gap: "6px",
                              overflowX: "auto",
                              scrollbarWidth: "thin",
                              alignItems: "center",
                            }),
                            placeholder: (base) => ({
                              ...base,
                              color: "#1f2937",
                              fontSize: "16px",
                            }),
                            multiValue: (base) => ({
                              ...base,
                              backgroundColor: "#ede9fe",
                              borderRadius: "0.375rem",
                              display: "flex",
                              alignItems: "center",
                              padding: "2px 6px",
                              whiteSpace: "nowrap",
                            }),
                            multiValueLabel: (base) => ({
                              ...base,
                              color: "#6b21a8",
                              fontWeight: "500",
                            }),
                            multiValueRemove: (base) => ({
                              ...base,
                              color: "#6b21a8",
                              ':hover': {
                                backgroundColor: "#ddd6fe",
                                color: "#4c1d95",
                              }
                            }),
                          }}
                        />

                      </div>
                    )}


                  {!(
                    (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      (propertyType === "Apartment" ||
                        propertyType === "Villa" ||
                        propertyType === "Plot"))
                    || (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Builder Floor")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Penthouse")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Independent House")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Apartment")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Villa")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Plot")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Builder Floor")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Penthouse")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Independent House")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Office Space")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Shop")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Land")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Office Space in IT/SEZ")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Showroom")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Warehouse")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Industrial Plot")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Co-working Space")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Showroom")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Office Space")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Shop")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Land")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Office Space in IT/SEZ")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Showroom")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Warehouse")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Industrial Plot")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Co-working Space")
                  ) && (

                      <div>
                        <label className="text-gray-700 font-medium">
                          Food Charges Included <span className="text-red-500 text-xl font-bold">*</span>
                        </label>
                        <select
                          className={`w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none ${formErrors.food_charges_included ? "border-red-600" : "border-gray-300"
                            }`}
                          value={formData.food_charges_included}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              food_charges_included: e.target.value,
                            })
                          }
                        >
                          <option value="">Select Food Charges</option>
                          <option value="Yes">Yes</option>
                          <option value="No">No</option>
                        </select>
                        {formErrors.food_charges_included && (
                          <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                            <MdErrorOutline className="text-lg" />
                            {formErrors.food_charges_included}
                          </p>
                        )}
                      </div>
                    )}

                  {!(
                    (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      (propertyType === "Apartment" ||
                        propertyType === "Villa" ||
                        propertyType === "Plot"))
                    || (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Builder Floor")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Penthouse")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Independent House")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Plot")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Land")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Office Space")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Shop")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Land")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Office Space in IT/SEZ")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Showroom")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Warehouse")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Industrial Plot")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Co-working Space")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Apartment")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Villa")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Builder Floor")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Penthouse")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Independent House")
                  ) && (

                      <div>
                        <label className="text-gray-700 font-medium">Notice Period</label>
                        <select
                          className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                          value={formData.notice_period}
                          onChange={(e) => {
                            const value = e.target.value;
                            setFormData({
                              ...formData,
                              notice_period: value,
                              notice_period_other_days: value === "Others" ? formData.notice_period_other_days : "",
                            });
                          }}
                        >
                          <option value="">Select Notice Period</option>
                          <option value="15">15</option>
                          <option value="30">30</option>
                          <option value="45">45</option>
                          <option value="Others">Others</option>
                        </select>
                      </div>
                    )}

                  {/* Conditionally Render the "Notice Period (Other Days)" Input */}
                  {formData.notice_period === "Others" && (
                    <div>
                      <label className="text-gray-700 font-medium">
                        Notice Period (Other Days)
                      </label>
                      <input
                        type="text"
                        name="notice_period_other_days"
                        className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                        value={formData.notice_period_other_days}
                        onChange={(e) => setFormData({
                          ...formData,
                          notice_period_other_days: e.target.value
                        })}
                      />
                    </div>
                  )}


                  {!(
                    (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      (propertyType === "Apartment" ||
                        propertyType === "Villa" ||
                        propertyType === "Plot"))
                    || (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Builder Floor")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Penthouse")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Independent House")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Apartment")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Villa")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Plot")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Builder Floor")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Penthouse")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Independent House")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Office Space 18")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Shop")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Land")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Office Space in IT/SEZ")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Showroom")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Warehouse")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Industrial Plot")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Co-working Space")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Office Space")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Shop")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Land")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Office Space in IT/SEZ")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Showroom")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Warehouse")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Industrial Plot")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Co-working Space")
                  ) && (

                      <div>
                        <label className="text-gray-700 font-medium">
                          Electricity Charges Included
                        </label>
                        <select
                          className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                          value={formData.electricity_charges_included}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              electricity_charges_included: e.target.value,
                            })
                          }
                        >
                          <option value="">Select Option</option>
                          <option value="Yes">Yes</option>
                          <option value="No">No</option>
                        </select>
                      </div>
                    )}


                  {!(
                    (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      (propertyType === "Apartment" ||
                        propertyType === "Villa" ||
                        propertyType === "Plot"))
                    || (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Builder Floor")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Penthouse")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Independent House")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Apartment")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Villa")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Plot")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Builder Floor")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Penthouse")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Independent House")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Office Space")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Shop")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Land")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Office Space in IT/SEZ")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Showroom")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Warehouse")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Industrial Plot")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Co-working Space")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Office Space")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Shop")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Land")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Office Space in IT/SEZ")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Showroom")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Warehouse")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Industrial Plot")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Co-working Space")
                  ) && (
                      <div>
                        <label className="text-gray-700 font-medium">
                          Total Beds
                        </label>
                        <input
                          type="text"
                          name="total_beds"
                          className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                          value={formData.total_beds}
                          onChange={(e) => {
                            const value = e.target.value;
                            if (/^[a-zA-Z0-9]{0,10}$/.test(value)) {
                              handleInputChange(e);
                            }
                          }}
                        />
                      </div>
                    )}



                  {!(
                    (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Apartment")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Plot")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Builder Floor")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Penthouse")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Independent House")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Apartment")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Villa")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Plot")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Builder Floor")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Penthouse")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Independent House")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Office Space")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Shop 20")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Land")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Office Space in IT/SEZ")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Showroom")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Warehouse")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Industrial Plot")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Co-working Space")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Office Space")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Shop")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Land")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Office Space in IT/SEZ")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Showroom")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Warehouse")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Industrial Plot")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Co-working Space")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Villa")
                  ) && (
                      <div>
                        <label className="text-gray-700 font-medium block mb-2">PG Rules</label>

                        <Select
                          isMulti
                          name="pg_rules"
                          options={pgRuleOptions}
                          value={pgRuleOptions.filter(opt => formData.pg_rules.includes(opt.value))}
                          onChange={(selectedOptions) =>
                            handleInputChange({
                              target: {
                                name: "pg_rules",
                                value: selectedOptions.map((opt) => opt.value),
                              },
                            })
                          }
                          components={{ MultiValue: CustomMultiValue }}
                          placeholder="Select PG Rules"
                          classNamePrefix="react-select"
                          styles={{
                            control: (base, state) => ({
                              ...base,
                              minHeight: "60px",
                              padding: "6px",
                              borderColor: state.isFocused ? "#a855f7" : "#d1d5db",
                              boxShadow: state.isFocused ? "0 0 0 2px #a855f7" : "none",
                              borderRadius: "0.5rem",
                              fontSize: "16px",
                              display: "flex",
                              flexWrap: "nowrap",
                              overflowX: "auto",
                            }),
                            valueContainer: (base) => ({
                              ...base,
                              padding: "0 6px",
                              display: "flex",
                              flexWrap: "nowrap",
                              gap: "6px",
                              overflowX: "auto",
                              scrollbarWidth: "thin",
                              alignItems: "center",
                            }),
                            placeholder: (base) => ({
                              ...base,
                              color: "#1f2937",
                              fontSize: "16px",
                            }),
                            multiValue: (base) => ({
                              ...base,
                              backgroundColor: "#ede9fe",
                              borderRadius: "0.375rem",
                              display: "flex",
                              alignItems: "center",
                              padding: "2px 6px",
                              whiteSpace: "nowrap",
                            }),
                            multiValueLabel: (base) => ({
                              ...base,
                              color: "#6b21a8",
                              fontWeight: "500",
                            }),
                            multiValueRemove: (base) => ({
                              ...base,
                              color: "#6b21a8",
                              ':hover': {
                                backgroundColor: "#ddd6fe",
                                color: "#4c1d95",
                              }
                            }),
                          }}
                        />


                      </div>
                    )}


                  {!(
                    (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      (propertyType === "Apartment" ||
                        propertyType === "Villa"
                        || (propertyCategory === "Buy" &&
                          buildingType === "Residential" &&
                          propertyType === "Builder Floor") |
                        propertyType === "Plot")) ||
                    (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Office Space") ||

                    (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Shop") ||

                    (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Land") ||

                    (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Land") ||
                    (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Office Space in IT/SEZ")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Apartment")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Villa")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Builder Floor")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Penthouse")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Penthouse")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Independent House")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Independent House")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Plot")
                  ) && (

                      <div>
                        <label className="text-gray-700 font-medium">
                          Gate Closing Time
                        </label>
                        <select
                          name="gate_closing_time"
                          className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                          value={formData.gate_closing_time}
                          onChange={handleInputChange}
                        >
                          <option value="">Select Option</option>
                          <option value="Yes">Yes</option>
                          <option value="No">No</option>
                        </select>
                      </div>
                    )}

                  {!(
                    (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      (propertyType === "Apartment" ||
                        propertyType === "Villa" ||
                        propertyType === "Plot"))
                    || (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Builder Floor")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Penthouse")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Independent House")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Apartment")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Villa")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Plot")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Builder Floor")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Penthouse")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Independent House")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Office Space")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Shop")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Land")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Office Space in IT/SEZ")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Showroom ")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Warehouse ")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Industrial Plot")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Co-working Space")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Office Space")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Shop")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Land")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Office Space in IT/SEZ")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Showroom")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Warehouse")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Industrial Plot")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Co-working Space")
                  ) && (

                      <div>
                        <label className="text-gray-700 font-medium">
                          Gate Closing Hour
                        </label>
                        <input
                          type="time"
                          name="gate_closing_hour"
                          className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                          value={formData.gate_closing_hour}
                          onChange={(e) => {
                            const value = e.target.value;
                            handleInputChange(e);
                          }}
                        />
                      </div>
                    )}


                  {!(
                    (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      (propertyType === "Apartment" ||
                        propertyType === "Villa" ||
                        propertyType === "Plot"))
                    || (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Builder Floor")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Penthouse")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Independent House")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Apartment")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Villa")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Plot")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Builder Floor")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Penthouse")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Independent House")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Office Space")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Shop")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Land")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Office Space in IT/SEZ")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Showroom ")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Warehouse ")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Industrial Plot")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Co-working Space")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Office Space")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Shop")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Land")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Office Space in IT/SEZ")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Showroom")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Warehouse")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Industrial Plot")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Co-working Space")
                  ) && (

                      <div>
                        <label className="text-gray-700 font-medium">
                          PG Services
                        </label>
                        <input
                          type="text"
                          name="pg_services"
                          className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                          value={formData.pg_services}
                          onChange={(e) => {
                            const value = e.target.value;
                            if (/^[a-zA-Z0-9]{0,10}$/.test(value)) {
                              handleInputChange(e);
                            }
                          }}
                        />
                      </div>
                    )}

                  {!(
                    (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      (propertyType === "Apartment" ||
                        propertyType === "Villa" ||
                        propertyType === "Plot"))
                    || (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Builder Floor")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Penthouse")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Independent House")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Apartment")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Villa")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Plot")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Builder Floor")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Penthouse")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Independent House")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Office Space")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Shop")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Land")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Office Space in IT/SEZ 22")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Showroom")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Warehouse")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Industrial Plot")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Office Space")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Shop")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Land")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Office Space in IT/SEZ")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Showroom")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Warehouse")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Industrial Plot")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "PG")
                  ) && (

                      <div>
                        <label className="text-gray-700 font-medium">
                          Min Lock-in Period
                        </label>
                        <input
                          type="text"
                          name="min_lockin_period"
                          value={formData.min_lockin_period}
                          onChange={(e) => {
                            const value = e.target.value;
                            if (/^[a-zA-Z0-9]{0,10}$/.test(value)) {
                              handleInputChange(e);
                            }
                          }}
                          className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                        />
                      </div>
                    )}

                  {!(
                    (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Plot")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Apartment")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Plot")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Land")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Commercial" &&
                      propertyType === "Industrial Plot")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Land")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Commercial" &&
                      propertyType === "Industrial Plot")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Apartment")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Villa")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Villa")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Builder Floor")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Builder Floor")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Penthouse")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Penthouse")
                    || (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Independent House")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Independent House")
                  ) && (
                      <div>
                        <label className="text-gray-700 font-medium">
                          Parking Availability
                        </label>
                        <select
                          className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                          value={formData.parking_availability}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              parking_availability: e.target.value,
                            })
                          }
                        >
                          <option value="">Select Option</option>
                          <option value="Yes">Yes</option>
                          <option value="No">No</option>
                        </select>
                      </div>
                    )}

                  {!(
                    (propertyCategory === "Buy" &&
                      buildingType === "Residential" &&
                      propertyType === "Plot")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "Plot")
                    || (propertyCategory === "Rent" &&
                      buildingType === "Residential" &&
                      propertyType === "PG")
                  ) && (
                      <div>
                        <label className="text-gray-700 font-medium">
                          Units <span className="text-red-500 text-xl font-bold">*</span>
                        </label>
                        <input
                          type="text"
                          className={`w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none ${formErrors.units ? "border-red-600" : "border-gray-300"
                            }`}
                          name="units"
                          value={formData.units}
                          onChange={(e) => {
                            const value = e.target.value;
                            if (/^[a-zA-Z0-9]{0,10}$/.test(value)) {
                              handleInputChange(e);
                            }
                          }}
                        />
                        {formErrors.units && (
                          <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                            <MdErrorOutline className="text-lg" />
                            {formErrors.units}
                          </p>
                        )}
                      </div>
                    )}

                  {(
                    (propertyCategory === "Buy" && buildingType === "Residential" && propertyType === "Plot")
                    ||
                    (propertyCategory === "Rent" && buildingType === "Residential" && propertyType === "Plot")
                  ) && (
                      <div>
                        <label className="text-gray-700 font-medium">
                          Plot No <span className="text-red-500 text-xl font-bold">*</span>
                        </label>
                        <input
                          type="text"
                          className={`w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none ${formErrors.plot_no ? "border-red-600" : "border-gray-300"
                            }`}
                          name="plot_no"
                          value={formData.plot_no}
                          onChange={(e) => {
                            const value = e.target.value;
                            if (/^[a-zA-Z0-9]{0,10}$/.test(value)) {
                              handleInputChange(e);
                            }
                          }}
                        />
                        {formErrors.plot_no && (
                          <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                            <MdErrorOutline className="text-lg" />
                            {formErrors.plot_no}
                          </p>
                        )}
                      </div>
                    )}

                  {(propertyCategory === "Rent" && buildingType === "Residential" && propertyType === "PG")
                    && (
                      <div>
                        <label className="text-gray-700 font-medium block mb-2">Available From</label>
                        <select
                          name="available_from"
                          value={formData.available_from}
                          onChange={handleInputChange}
                          className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none bg-white text-gray-800"
                        >
                          <option value="">Select availability</option>
                          <option value="Immediate">Immediate</option>
                          <option value="Later">Later</option>
                        </select>
                      </div>
                    )}


                  {/* Conditionally show calendar input if "Later" is selected */}
                  {formData.available_from === "Later" && (
                    <div>
                      <label className="text-gray-700 font-medium block mb-2">Available On</label>
                      <input
                        type="date"
                        name="available_on"
                        value={formData.available_on || ""}
                        onChange={handleInputChange}
                        className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                      />
                    </div>
                  )}

                  {(propertyCategory === "Rent" && buildingType === "Residential" && propertyType === "PG")
                    && (
                      <div>
                        <label className="text-gray-700 font-medium block mb-2">Operating Since(Per year's)</label>
                        <select
                          name="operating_since"
                          value={formData.operating_since}
                          onChange={handleInputChange}
                          className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none bg-white text-gray-800"
                        >
                          <option value="">Select range</option>
                          <option value="0-1">0–1</option>
                          <option value="2-4">2–4</option>
                          <option value="5-8">5–8</option>
                          <option value="9-12">9–12</option>
                          <option value="13+">13+</option>
                        </select>
                      </div>
                    )}

                </div>
              </div>


              <div className="max-w-7xl mx-auto bg-white rounded-xl p-3 border mb-16">
                {/* Header Section */}
                <div className="mb-6">
                  <h2 className="text-2xl font-semibold text-gray-900">
                    Property Info
                  </h2>
                  <p className="text-gray-500">
                    Details about the property, including an overview and description that provides insight into the properties purpose, goals, and unique aspects.
                  </p>
                </div>

                {/* Form Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
                  {/* About Project  */}
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">
                      About Property
                    </label>
                    <textarea
                      type="text"
                      name="property_description"
                      className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                      value={formData.property_description}
                      onChange={handleInputChange}
                    />
                  </div>
                </div>
              </div>

            </div>
          )}

          {(activeStep === 3) && (
            <div className="max-w-5xl mx-auto bg-white rounded-xl border border-gray-300 p-3 mb-3">
              <div>
                <h2 className="text-2xl text-gray-900">Amenities</h2>
                <p className="text-gray-500 mt-1">
                  This section allows users to select available amenities for the property, with dynamically updated checkboxes to represent selected features.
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
                      checked={selectedAmenities.includes(amenity._id)}
                      onChange={() => toggleAmenity(amenity._id)}
                      className="form-checkbox h-5 w-5 text-purple-600 border-gray-300 focus:ring-purple-500"
                    />
                    <span
                      className={`text-gray-700 ${selectedAmenities.includes(amenity._id)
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
                <div
                  className="bg-white  rounded-xl p-6 border-1 border-gray-200"
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => {
                    e.preventDefault();
                    const file = e.dataTransfer.files[0];
                    if (file && file.type.startsWith("image/")) {
                      setCoverImage(file);
                    }
                  }}
                >
                  <h2 className="text-xl  text-gray-900">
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

                        <p className="text-gray-500 mt-2">
                          Drag and Drop Imag or Upload
                        </p>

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
                <div className="flex flex-col gap-6">

                  <div
                    className="bg-white rounded-xl p-6 border border-gray-200"
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={(e) => {
                      e.preventDefault();
                      const file = e.dataTransfer.files[0];
                      if (file && file.type.startsWith("video/") && file.size <= 50 * 1024 * 1024) {
                        handleVideoUpload({ target: { files: [file] } });
                      }
                    }}
                  >
                    <h2 className="text-xl text-gray-900">Upload Video</h2>
                    <p className="text-gray-500 mt-1">You can upload one video. Max size: 50MB.</p>

                    {video ? (
                      <div className="relative mt-4">
                        <video controls src={video} className="w-full h-72 object-cover rounded-lg" />
                        <button
                          onClick={handleVideoDelete}
                          className="absolute top-2 right-2 bg-black bg-opacity-50 p-2 rounded-full"
                        >
                          <Trash className="text-white w-5 h-5" />
                        </button>
                      </div>
                    ) : (
                      <div className="mt-4">
                        <button
                          type="button"
                          onClick={() => videoInputRef.current && videoInputRef.current.click()}
                          className="bg-purple-600 text-white px-4 py-2 rounded-md hover:bg-purple-700"
                        >
                          Upload Video
                        </button>
                        <p className="text-xs text-gray-400 mt-2">
                          Accepted formats: .mp4, .mov, etc. | Max: 50MB
                        </p>
                      </div>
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

                  {/* Video  Url Section */}
                  <div className="bg-white rounded-xl p-6 border-1 border-gray-200">
                    <h2 className="text-xl text-gray-900">Video Option</h2>
                    <p className="text-gray-500 mt-1">
                      This step allows users to upload video UR.
                    </p>
                    <div className="mt-4 flex gap-4">
                      <div className="w-1/2">
                        <label className="block mb-2 text-gray-700">
                          Select Video Source
                        </label>
                        <select
                          name="video_url_type"
                          value={formData.video_url_type}
                          onChange={handleInputChange}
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
                          name="video_url"
                          value={formData.video_url}
                          onChange={handleInputChange}
                          className="mt-2 w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Upload Property Photos */}
                <div
                  className="bg-white rounded-xl p-6 border-1 border-gray-200"
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => {
                    e.preventDefault();
                    const files = Array.from(e.dataTransfer.files);
                    const imageFiles = files.filter(
                      (file) => file.type.startsWith("image/") && file.size <= 5 * 1024 * 1024
                    );

                    if (imageFiles.length > 0) {
                      handleImageUpload2(imageFiles);
                    }
                  }}
                >
                  <h2 className="text-xl text-gray-900">
                    Upload photos of your property
                  </h2>
                  <p className="text-gray-500 mt-1">
                    This step allows users to uploading additional images.
                  </p>
                  <div className="border-dashed border-2 border-gray-300 rounded-lg p-8 flex flex-col items-center mt-4">
                    <div className="text-gray-400 text-8xl">
                      <MdOutlineDriveFolderUpload />
                    </div>
                    <p className="text-gray-700 mt-2">Drag and Drop Image Or Upload</p>
                    <button
                      disabled={propertyimages.length >= 5}
                      onClick={() => imageInputRef2.current.click()}
                      className={`mt-2 px-4 py-2 rounded-md ${propertyimages.length >= 5
                        ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                        : "bg-purple-600 text-white hover:bg-purple-700"
                        }`}
                    >
                      + Add Photos
                    </button>
                    <p className="text-xs text-gray-400 mt-2 text-center">
                      Property listing with more than 5 images gets 3x more
                      views.
                      <br />
                      Accepted formats: .jpg, .gif, .bmp, .png | Max size: 50MB
                    </p>
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      ref={imageInputRef2}
                      onChange={handleImageUpload2}
                      className="hidden"
                    />
                  </div>

                  {/* Uploaded Images Grid */}
                  <div
                    className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6"
                  >
                    {propertyimages.map((image, index) => (
                      <div key={index} className="relative">
                        <img
                          src={image}
                          alt={`Uploaded ${index}`}
                          className="w-full h-24 object-cover rounded-lg"
                        />
                        <button
                          onClick={() => handleDelete2(index)}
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
                  if (validateStepFields()) {
                    nextStep();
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
                className={`mt-4 px-4 py-2 rounded ${isSubmitting ? "bg-gray-400" : "bg-green-600 hover:bg-green-700"} text-white`}
              >
                {isSubmitting ? "Submitting..." : "Submit"}
              </button>
            )}
          </div>
        </div>
      </div >

      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
          <div className="bg-white p-6 rounded-xl shadow-2xl w-full max-w-md">
            <h2 className="text-xl font-semibold mb-4 text-red-600">
              Free Property Posting Limit Reached
            </h2>
            <p className="mb-6 text-gray-700">
              Your free property posting limit has ended. Please purchase a plan to continue posting properties.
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

export default AddNewProperty;