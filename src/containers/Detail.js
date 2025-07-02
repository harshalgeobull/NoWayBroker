import { React, useState, useRef, useEffect } from "react";
import { FaBed, FaBath, FaRupeeSign } from "react-icons/fa";
import { MdLocationOn } from "react-icons/md";
import { FiShare2, FiHeart } from "react-icons/fi";
import { FaHome } from "react-icons/fa";
import { IoMdBed } from "react-icons/io";
import { BiArea } from "react-icons/bi";
import { MdOutlineLocationOn } from "react-icons/md";
import { GoArrowLeft, GoArrowRight } from "react-icons/go";
import { FaHeart } from "react-icons/fa";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { FaUser } from "react-icons/fa";
import { faVideo } from "@fortawesome/free-solid-svg-icons";
import { AiOutlineGlobal } from "react-icons/ai";
import { FaRulerCombined } from "react-icons/fa";
import { faChair } from "@fortawesome/free-solid-svg-icons";
import { MdOutlineBedroomParent } from "react-icons/md";
import { AiOutlineUser } from "react-icons/ai";
import { BiShapeSquare } from "react-icons/bi";
import { PiShareNetworkLight } from "react-icons/pi";
import axios from "axios";
import { Link } from "react-router-dom";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "../styles/RecommendedProperties.css";
import { BsHouseDoorFill, BsArrowsFullscreen } from "react-icons/bs";
import { faShareNodes } from "@fortawesome/free-solid-svg-icons";
import { useHistory } from "react-router-dom"; // import for routing
import { PiCubeFocus, PiCricketThin } from "react-icons/pi";
import { useParams, useLocation } from "react-router-dom";
import { toast } from "react-toastify";
import { FiUser } from "react-icons/fi";
import Login1 from "../auth/Login1";
import SignUp1 from "../auth/SignUp1";
import GetScheduleVTourproperty from "../containers/GetScheduleVTourproperty";
import { HiOutlineArrowRight } from "react-icons/hi"; // thinner arrow
import ShareModal from "../containers/ShareModal";
import ContactDetails from "../containers/ContactDetails";
import { Heart } from "lucide-react";


const defaultImage = "/image/appstore.png";

const Detail = ({ propertyData }) => {
  // const [showAllImages, setShowAllImages] = useState(false);
  const [savedProperties, setSavedProperties] = useState([]);
  const [properties, setProperties] = useState([]);
  // const [isLoggedIn, setIsLoggedIn] = useState(false);
  const sliderRef = useRef(null);
  const [currentShareUrl1, setcurrentShareUrl1] = useState("");
  const [propertyDetails, setPropertyDetails] = useState({});
  const userId = sessionStorage.getItem("accessToken");
  const history = useHistory();
  const [currentShareUrl, setCurrentShareUrl] = useState("");
  const [activeShareId, setActiveShareId] = useState(null);


  const [freeViewCount, setFreeViewCount] = useState(0);
  const [paidViewCount, setPaidViewCount] = useState(0);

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
        setFreeViewCount(countData.free_view_count || 0);
        setPaidViewCount(countData.paid_view_count || 0);
      }
    } catch (error) {
      console.error("Error checking post limits:", error);
    }
  };

  useEffect(() => {
    if (userId) {
      checkPostLimits();
    }
  }, [userId]);

  const handleAddCount = async (updatedCount) => {
    try {
      const addCountFormData = new FormData();
      if (freeViewCount > 0) {
        addCountFormData.append("free_view_count", updatedCount);
      } else {
        addCountFormData.append("paid_view_count", updatedCount);
      }
      addCountFormData.append("user_id", userId);

      const response = await fetch(`${process.env.REACT_APP_API_URL}/cust_api/add_count`, {
        method: "POST",
        body: addCountFormData,
      });

      const data = await response.json();

      if (response.ok) {
        checkPostLimits();
      } else {
        console.error("Failed to update count:", data.message);
      }
    } catch (error) {
      console.error("API error:", error);
    }
  };

  useEffect(() => {
    // const userId = sessionStorage.getItem("AccessToken");
    if (userId) {
      setIsLoggedIn(true);
      fetchSavedProperties(userId);
    } else {
      setIsLoggedIn(false);
    }
  }, []);

  const fetchSavedProperties = async () => {
    // const userId = sessionStorage.getItem("AccessToken");
    try {
      const response = await axios.post(
        `${process.env.REACT_APP_API_URL}/cust_api/get_favorite_properties`,
        { user_id: userId }
      );
      if (response.data.status === 1 && Array.isArray(response.data.data)) {
        const savedIds = response.data.data.map((prop) => prop._id);
        setSavedProperties(savedIds);
      } else {
        setSavedProperties([]);
        console.error("No saved properties found.");
      }
    } catch (error) {
      console.error("Error fetching saved properties:", error);
    }
  };

  const fetchRecommendedProperties = async () => {
    try {
      const response = await axios.post(
        `${process.env.REACT_APP_API_URL}/cust_api/get_featured_property`,
        { user_id: userId }
      );
      if (response.data.status === 1 && Array.isArray(response.data.data)) {
        setProperties(response.data.data);
      } else {
        setProperties([]);
      }
    } catch (error) {
      console.error("Error fetching recommended properties:", error);
    }
  };

  useEffect(() => {
    fetchRecommendedProperties();
  }, []);


  //add to favorite started
  const [isFavorite, setIsFavorite] = useState(false);
  const [favoriteId, setFavoriteId] = useState(null); // Store the favorite_id for removal

  // Check if the property is a favorite on page load or when propertyDetails changes
  const checkIfFavorite = async (propertyId) => {
    // const userId = sessionStorage.getItem("accessToken");
    if (!userId || !propertyId) return;

    try {
      const response = await axios.post(
        `${process.env.REACT_APP_API_URL}/cust_api/get_favorite_properties`,
        { user_id: userId }
      );

      const favoriteList = response.data.data || [];
      const matchedFavorite = favoriteList.find(
        (fav) => String(fav._id) === String(propertyId)
      );

      if (matchedFavorite) {
        setIsFavorite(true);
        setFavoriteId(matchedFavorite.favorite_id); // Save favorite_id for removal
      } else {
        setIsFavorite(false);
        setFavoriteId(null);
      }
    } catch (error) {
      console.error("Error checking favorite status:", error);
    }
  };

  useEffect(() => {
    checkIfFavorite(propertyDetails?._id);
  }, [propertyDetails?._id]);

  //  Add to favorites
  const addToFavorites = async () => {
    if (!userId) {
      setIsLoginModalOpen(true);
      return;
    }

    try {
      const response = await axios.post(
        `${process.env.REACT_APP_API_URL}/cust_api/add_to_favorite`,
        {
          user_id: userId,
          property_id: propertyDetails._id,
        }
      );
      setIsFavorite(true); // Immediately set isFavorite to true
      checkIfFavorite(_id); // Save the favorite_id from the response
      toast.success("Property has been saved to your favorites!");
      fetchPropertyDetails(_id);
      fetchRecommendedProperties();
    } catch (error) {
      console.error("Error adding property to favorites:", error);
      toast.error("Failed to save the property. Please try again.");
    }
  };

  // Remove from favorites
  const removeFromFavorites = async () => {
    if (!favoriteId) return;

    try {
      await axios.delete(
        `${process.env.REACT_APP_API_URL}/cust_api/remove_from_favorite`,
        { data: { favorite_id: favoriteId } } // DELETE request with body
      );

      toast.success("Property removed from your favorites.");
      checkIfFavorite(_id);
      fetchPropertyDetails(_id);
      fetchRecommendedProperties();
    } catch (error) {
      console.error("Error removing property from favorites:", error);
      toast.error("Failed to remove the property. Please try again.");
    }
  };

  //  Add to favorites
  const addToFavoritesRecommendedProperty = async (PropertyId) => {
    if (!userId) {
      setIsLoginModalOpen(true);
      return;
    }

    try {
      const response = await axios.post(
        `${process.env.REACT_APP_API_URL}/cust_api/add_to_favorite`,
        {
          user_id: userId,
          property_id: PropertyId,
        }
      );
      toast.success("Property has been saved to your favorites!");
      checkIfFavorite(_id);
      fetchPropertyDetails(_id);
      fetchRecommendedProperties();
    } catch (error) {
      toast.error("Failed to save the property. Please try again.");
    }
  };

  // Remove from favorites
  const removeFromFavoritesRecommendedProperty = async (FavoriteId) => {
    try {
      await axios.delete(
        `${process.env.REACT_APP_API_URL}/cust_api/remove_from_favorite`,
        { data: { favorite_id: FavoriteId } }
      );

      toast.success("Property removed from your favorites.");
      checkIfFavorite(_id);
      fetchPropertyDetails(_id);
      fetchRecommendedProperties();
    } catch (error) {
      toast.error("Failed to remove the property. Please try again.");
    }
  };

  // Slider settings
  const [activeIndexes, setActiveIndexes] = useState({});
  const BASE_URL = "http://13.127.244.70:4444";

  const settings = {
    infinite: true,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    arrows: false,
    cssEase: "linear",
    centerMode: false,
    centerPadding: "0px",
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  const openShareModal1 = (url) => {
    setcurrentShareUrl1(url);
    const modal = document.getElementById("shareModal1");
    if (modal) {
      modal.style.display = "block";
    }
  };

  const openShareModal = (url, propertyId) => {
    setCurrentShareUrl(url);
    setActiveShareId(propertyId);
    setIsShareModalOpen(true);
  };

  const formatPrice = (price) => {
    if (!price) return "";
    if (price >= 10000000) {
      return (price / 10000000).toFixed(1) + " Cr";
    } else if (price >= 100000) {
      return (price / 100000).toFixed(1) + " L";
    } else if (price >= 1000) {
      return (price / 1000).toFixed(1) + " K";
    } else {
      return price;
    }
  };

  // for the image section with 'get_property_detail' api

  const { _id } = useParams();
  const location = useLocation();
  const property_owner_id = location.state?.property_owner_id;
  const [aboutPropertyText, setAboutPropertyText] = useState("");

  const [showAll, setShowAll] = useState(false);
  const [allAmenities, setAllAmenities] = useState([]);
  const visibleAmenities = showAll ? allAmenities : allAmenities.slice(0, 8);

  const [propertyImages, setPropertyImages] = useState([]);
  const [showAllImages, setShowAllImages] = useState(false);
  const [longitude, setLongitude] = useState(0);
  const [latitude, setLatitude] = useState(0);
  const [userDetails, setuserDetails] = useState([]);


  const user_id = sessionStorage.getItem("accessToken");
  useEffect(() => {
    const customer_id = user_id;

    if (propertyDetails?._id && propertyDetails?.user_id && customer_id) {
      const formData = new FormData();
      formData.append("property_id", propertyDetails?._id);
      formData.append("user_id", propertyDetails?.user_id);
      formData.append("customer_id", customer_id);

      axios
        .post(`${process.env.REACT_APP_API_URL}/cust_api/add_view_property`, formData)
        .then((res) => {
          if (res.data?.status === 1) {
            console.log("View property recorded");
          }
        })
        .catch((err) => {
          console.error("Failed to record property view:", err);
        });
    }
  }, [propertyDetails?._id, user_id]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const fetchPropertyDetails = async (id) => {
    try {
      const res = await axios.post(
        `${process.env.REACT_APP_API_URL}/cust_api/get_property_details`,
        { property_id: id, user_id: userId }
      );

      const data = res.data?.data;

      if (data?.property_images?.length > 0) {
        setPropertyImages(data.property_images);
      } else {
        setPropertyImages([]);
      }

      if (data?.amenities?.length > 0) {
        setAllAmenities(data.amenities);
      } else {
        setAllAmenities([]);
      }

      if (data?.tour_schedule?.length > 0) {
        const dateParts = data.tour_schedule[0].schedule_date.split("-");
        const year = dateParts[0].slice(-2); // "25"
        const month = parseInt(dateParts[1], 10) - 1; // month index
        const day = parseInt(dateParts[2], 10); // 24

        const monthName = new Date(0, month).toLocaleString("default", {
          month: "short",
        });

        const scheduledLabel = `Scheduled ${day} ${monthName} ${year}`;
        setScheduledDateLabel(scheduledLabel);
      } else {
        setScheduledDateLabel("Virtual Tour");
      }

      if (data?.property_details?.property_description) {
        setAboutPropertyText(data.property_details.property_description);
      } else {
        setAboutPropertyText("");
      }

      if (data?.property_details) {
        setPropertyDetails(data.property_details);
      } else {
        setPropertyDetails({});
      }

      if (data.user_details) {
        setuserDetails(data.user_details[0]); // <-- Add this
      }
      console.log("userdetails", userDetails);

      const pd = data.property_details;
      setLatitude(pd.latitude);
      setLongitude(pd.longitude);
    } catch (err) {
      console.error("Error fetching property details", err);
      setPropertyImages([]);
      setAllAmenities([]);
    }
  };

  useEffect(() => {
    fetchPropertyDetails(_id);
  }, [_id]);

  // for send Enquiry 'add_property_enquiry' api

  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [contactNumber, setContactNumber] = useState("");
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isSignUpModalOpen, setIsSignUpModalOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [enquiryStatus, setEnquiryStatus] = useState(null); // success or error

  // Existing useEffect (on mount)
  useEffect(() => {
    const mobileNumber = sessionStorage.getItem("Mobile_Number");
    if (mobileNumber) {
      setContactNumber(mobileNumber);
    }
  }, []);

  //  New useEffect to check sessionStorage and update contact number after login
  useEffect(() => {
    let interval;

    if (isLoginModalOpen === false && !contactNumber) {
      interval = setInterval(() => {
        const mobileNumber = sessionStorage.getItem("Mobile_Number");
        if (mobileNumber) {
          setContactNumber(mobileNumber);
          clearInterval(interval); // Stop checking once we have it
        }
      }, 500); // Check every 500ms
    }

    return () => clearInterval(interval); // Cleanup
  }, [isLoginModalOpen, contactNumber]);

  const userType = sessionStorage.getItem("user_type");
  // Handle Enquiry Form submission
  const handleEnquirySubmit = async (e) => {
    e.preventDefault();

    const accessToken = sessionStorage.getItem("accessToken");

    if (!accessToken) {
      setIsLoginModalOpen(true);
      return;
    }

    const enquiryData = {
      property_id: propertyDetails?._id,
      user_id: propertyDetails?.user_id,
      customer_id: accessToken,
      name,
      user_type: userType,
      contact_number: contactNumber,
      message,
    };

    try {
      const response = await axios.post(
        `${process.env.REACT_APP_API_URL}/cust_api/add_property_enquiry`,
        enquiryData
      );

      if (response.data.status) {
        setEnquiryStatus({
          type: "success",
          message: "Enquiry sent successfully!",
        });
        setName("");
        setMessage("");
      } else {
        setEnquiryStatus({ type: "error", message: "Failed to send enquiry!" });
      }
    } catch (error) {
      setEnquiryStatus({ type: "error", message: "Something went wrong!" });
    }
  };

  // Trigger login modal on input if not logged in
  const handleFieldChange = () => {
    const accessToken = sessionStorage.getItem("accessToken");
    if (!accessToken) {
      setIsLoginModalOpen(true);
    }
  };

  const handleLoginSuccess = () => {
    const mobileNumber = sessionStorage.getItem("Mobile_Number");
    if (mobileNumber) {
      setIsLoggedIn(true);
      setContactNumber(mobileNumber);
      setIsLoginModalOpen(false);
    }
  };

  // for the schedule virtula tour
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [scheduledDateLabel, setScheduledDateLabel] = useState("Virtual Tour");
  const [openVirtualTourAfterLogin, setOpenVirtualTourAfterLogin] =
    useState(false);
  useEffect(() => {
    const token = sessionStorage.getItem("accessToken");
    if (token && openVirtualTourAfterLogin) {
      setIsModalOpen(true); // Open Virtual Tour
      setOpenVirtualTourAfterLogin(false); // Reset flag
    }
  }, [isLoggedIn]);

  // for share model
  const [openShareModalAfterLogin, setOpenShareModalAfterLogin] =
    useState(false);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  useEffect(() => {
    const token = sessionStorage.getItem("accessToken");
    if (token && openShareModalAfterLogin) {
      setIsShareModalOpen(true); // Open Share modal
      setOpenShareModalAfterLogin(false); // Reset flag
    }
  }, [isLoggedIn]);

  const handleCloseShareModal = () => {
    setIsShareModalOpen(false);
  };

  //for the contact details
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const [openContactModalAfterLogin, setOpenContactModalAfterLogin] =
    useState(false);

  const userName = sessionStorage.getItem("user_name");
  const userMobile = sessionStorage.getItem("Mobile_Number");

  useState(false);
  useEffect(() => {
    if (sessionStorage.getItem("accessToken") && openContactModalAfterLogin) {
      setIsContactModalOpen(true);
      setOpenContactModalAfterLogin(false);
    }
  }, [openContactModalAfterLogin]);

  // Add this line below all useState declarations or just before return:
  const overviewFields = [
    [
      "Area",
      propertyDetails?.area
        ? `${propertyDetails.area} ${propertyDetails.area_in || ""}`
        : null,
    ],
    ["Status", propertyDetails?.available_status || null],
    ["Developer", propertyDetails?.developer || null],
    ["Additional Rooms", propertyDetails?.additional_rooms || null],
    ["Project", propertyDetails?.property_name || null],
    ["Facing", propertyDetails?.facing || null],
    [
      "Floor",
      propertyDetails?.property_floor && propertyDetails?.total_floor
        ? `${propertyDetails.property_floor} (Out of ${propertyDetails.total_floor} Floors)`
        : null,
    ],
    ["Lifts", propertyDetails?.lift_availability || null],
    ["Transaction Type", propertyDetails?.property_category_type || null],
  ].filter(([_, value]) => value);

  //more details

  const moreDetailsFields = [
    [
      "Price",
      propertyDetails?.property_price
        ? `₹${formatPrice(propertyDetails.property_price)}` +
        (propertyDetails?.maintenance_cost
          ? ` | ₹${formatPrice(
            propertyDetails.maintenance_cost
          )} | Maintenance Cost ₹${propertyDetails.maintenance_cost}`
          : "")
        : null,
    ],
    [
      "Booking Amount",
      propertyDetails?.custom_deposit_amount
        ? `₹${propertyDetails.custom_deposit_amount}`
        : null,
    ],
    // ["RERA ID", propertyDetails?.property_no || null],
    [
      "Address",
      propertyDetails?.address &&
        propertyDetails?.city_name &&
        propertyDetails?.state &&
        propertyDetails?.zip_code
        ? `${propertyDetails.address}, ${propertyDetails.city_name}, ${propertyDetails.state}, ${propertyDetails.zip_code}`
        : null,
    ],
    ["Landmarks", propertyDetails?.landmarks || null],
    ["Furnishing", propertyDetails?.furnished_type || null],
    ["Flooring", propertyDetails?.flooring || null],
    ["Near Landmark", propertyDetails?.near_landmark || null],
    ["Flat Name", propertyDetails?.flat_name || null],
    ["Maintenance Frequency", propertyDetails?.maintenance_frequency || null],
    [
      "Maintenance Included",
      propertyDetails?.maintenance_included ? "Yes" : "No",
    ],
    ["Security Deposit Type", propertyDetails?.security_deposit_type || null],
    [
      "Available for Company Lease",
      propertyDetails?.available_for_company_lease || null,
    ],
    ["Available For", propertyDetails?.available_for || null],
    ["Suited For", propertyDetails?.suited_for || null],
    ["Room Type", propertyDetails?.room_type || null],
    ["Food Available", propertyDetails?.food_available || null],
    ["Food Charges Included", propertyDetails?.food_charges_included || null],
    ["Notice Period", propertyDetails?.notice_period || null],
    [
      "Notice Period Other Days",
      propertyDetails?.notice_period_other_days || null,
    ],
    [
      "Electricity Charges Included",
      propertyDetails?.electricity_charges_included || null,
    ],
    ["Total Beds", propertyDetails?.total_beds || null],
    ["PG Rules", propertyDetails?.pg_rules || null],
    ["Gate Closing Time", propertyDetails?.gate_closing_time || null],
    ["Gate Closing Hour", propertyDetails?.gate_closing_hour || null],
    ["PG Services", propertyDetails?.pg_services || null],
    ["Min Lockin Period", propertyDetails?.min_lockin_period || null],
    [
      "Virtual Tour Availability",
      propertyDetails?.virtual_tour_availability || null,
    ],
    ["Property Category Type", propertyDetails?.property_category_type || null],
    ["Water Source", propertyDetails?.water_source || null],
    ["Additional Rooms", propertyDetails?.additional_rooms || null],
    ["Lift Availability", propertyDetails?.lift_availability || null],
    ["Loan Availability", propertyDetails?.loan_availability || null],
    ["Office Space Type", propertyDetails?.office_space_type || null],
    ["Pantry", propertyDetails?.pantry || null],
    ["Personal Washroom", propertyDetails?.personal_washroom || null],
    ["Ceiling Height", propertyDetails?.ceiling_height || null],
    ["Parking Availability", propertyDetails?.parking_availability || null],
    ["Seat Type", propertyDetails?.seat_type || null],
    [
      "Number of Seats Available",
      propertyDetails?.number_of_seats_available || null,
    ],
    ["Rent", propertyDetails?.rent || null],
    ["Rent Duration", propertyDetails?.rent_duration || null],
    ["Property Added Date", propertyDetails?.property_added_date || null],
    ["Possession Status", propertyDetails?.possession_status || null],
    ["Possession Date", propertyDetails?.possession_date || null],
    ["Age of Property", propertyDetails?.age_of_property || null],
    ["Covered Parking", propertyDetails?.covered_parking || null],
    ["Uncovered Parking", propertyDetails?.uncovered_parking || null],
    ["Balcony", propertyDetails?.balcony || null],
    ["Power Backup", propertyDetails?.power_backup || null],
    ["Facing", propertyDetails?.facing || null],
    ["View", propertyDetails?.view || null],
    ["Area In", propertyDetails?.area_in || null],
    ["Area Type", propertyDetails?.area_type || null],
    ["Total Floor", propertyDetails?.total_floor || null],
    ["Property Floor", propertyDetails?.property_floor || null],
    ["Available Status", propertyDetails?.available_status || null],
  ].filter(([_, value]) => value);


  const handleClick = () => {
    history.push("/featuredDashboard");
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);


  // Prevent background scrolling when modal is open
  useEffect(() => {
    if (isShareModalOpen || isContactModalOpen || showAllImages || isModalOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    // Cleanup when component unmounts
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isShareModalOpen, isContactModalOpen, showAllImages, isModalOpen]);


  return (
    <>
      <div className="max-w-full px-4 sm:px-16 mx-auto">
        {/* Property Details Section */}
        <div className="bg-purple-50 shadow-sm rounded-lg p-2 mb-4 w-full h-auto relative">
          {propertyDetails?.property_price && (
            <div className="absolute top-4 right-4 flex items-center space-x-4">
              <p className="text-3xl font-bold text-purple-600 flex mt-5 items-center">
                <FaRupeeSign className="mr-2" />
                {propertyDetails?.property_category_type === "Rent" ? (
                  <>
                    {formatPrice(propertyDetails?.rent)}{" "}
                    <span className="text-base ml-1 text-gray-700">
                      ({propertyDetails?.rent_duration})
                    </span>
                  </>
                ) : (
                  formatPrice(propertyDetails?.property_price)
                )}
              </p>
            </div>
          )}

          <h2 className="text-3xl font-normal ml-6 mt-2">
            {propertyDetails?.bhk_type ? `${propertyDetails.bhk_type} ` : ""}
            {propertyDetails?.area ? `${propertyDetails.area} Sq-ft ` : ""}
            {propertyDetails?.property_type
              ? `${propertyDetails.property_type} `
              : ""}
            for {propertyDetails?.property_category_type
              ? `${propertyDetails.property_category_type}`
              : ""}
          </h2>

          <p className="text-xl text-gray-700 font-bold ml-6">
            {propertyDetails?.city_name || "City Name N/A"}
          </p>
          <div className="flex items-center space-x-8 mt-6 ml-5">
            {propertyDetails?.bhk_type && (
              <div className="flex items-center space-x-2">
                <FaBed className="text-purple-600 text-2xl" />
                <span className="text-lg font-bold">
                  {propertyDetails.bhk_type}
                </span>
              </div>
            )}

            {propertyDetails?.area && (
              <div className="flex items-center space-x-2">
                <FaRulerCombined className="text-purple-600 text-2xl" />
                <span className="text-lg font-bold">
                  {propertyDetails.area} sqft
                </span>
              </div>
            )}

            {propertyDetails?.bathroom && (
              <div className="flex items-center space-x-2">
                <FaBath className="text-purple-600 text-2xl" />
                <span className="text-lg font-bold">
                  {propertyDetails.bathroom} Bathroom
                </span>
              </div>
            )}
          </div>

          <div className="flex justify-end mt-6 space-x-4">
            {propertyDetails.virtual_tour_availability === "Yes" && (
              <button
                className={`px-6 py-2 text-lg flex items-center gap-2 w-full sm:w-auto justify-center 
      ${scheduledDateLabel === "Virtual Tour"
                    ? "bg-white border text-purple-600 rounded-lg"
                    : "bg-[#FFD700] text-black rounded-full"
                  }`}
                onClick={() => {
                  const token = sessionStorage.getItem("accessToken");

                  if (scheduledDateLabel !== "Virtual Tour") {
                    history.push({
                      pathname: "/dashboard",
                      state: { page: "myVirtualtour" },
                    });
                  } else {
                    if (token) {
                      setIsModalOpen(true);
                    } else {
                      setOpenVirtualTourAfterLogin(true);
                      setIsLoginModalOpen(true);
                    }
                  }
                }}
              >
                <PiCubeFocus size={20} />
                {scheduledDateLabel}
                {scheduledDateLabel !== "Virtual Tour" && (
                  <HiOutlineArrowRight size={16} />
                )}
              </button>
            )}

            {isModalOpen && (
              <GetScheduleVTourproperty
                onClose={() => setIsModalOpen(false)}
                propertyDetails={propertyDetails}
                setScheduledDateLabel={setScheduledDateLabel}
                setIsModalOpen={setIsModalOpen}
              />
            )}
            <div
              className="bg-purple-600 text-white px-3 py-1 sm:px-4 sm:py-2 rounded-lg text-sm sm:text-lg w-full sm:w-auto cursor-pointer"
              onClick={() => {
                const token = sessionStorage.getItem("accessToken");
                if (token) {
                  if (!userDetails) {
                    // Avoid opening the modal if user data is missing
                    toast.error("User data not found");
                    return;
                  }

                  if (freeViewCount > 0) {
                    const updatedCount = -1;
                    setFreeViewCount(updatedCount);
                    handleAddCount(updatedCount);
                  } else if (paidViewCount > 0) {
                    const updatedCount = -1;
                    setPaidViewCount(updatedCount);
                    handleAddCount(updatedCount);
                  }

                  setIsContactModalOpen(true);
                } else {
                  setOpenContactModalAfterLogin(true);
                  setIsLoginModalOpen(true);
                }
              }}
            >
              Contact Details
            </div>
            {isContactModalOpen && (
              <ContactDetails
                onClose={() => setIsContactModalOpen(false)}
                fullName={
                  freeViewCount <= 0 && paidViewCount <= 0
                    ? `****${userDetails?.full_name?.slice(-1) || "N/A"}`
                    : userDetails?.full_name || "N/A"
                }
                mobile={
                  freeViewCount <= 0 && paidViewCount <= 0
                    ? `********${userDetails?.mobile_number?.slice(-3) || "000"}`
                    : userDetails?.mobile_number || "N/A"
                }
                userEmail={
                  freeViewCount <= 0 && paidViewCount <= 0
                    ? userDetails?.email
                      ? `*******${userDetails?.email?.slice(-3)}`
                      : "N/A"
                    : userDetails?.email || "N/A"
                }
                showUpgradePrompt={freeViewCount <= 0 && paidViewCount <= 0}
              />
            )}
            <div
              className="w-10 h-10 bg-white flex items-center justify-center rounded-md cursor-pointer"
              onClick={() => {
                if (propertyDetails.is_favorite) {
                  removeFromFavoritesRecommendedProperty(propertyDetails.favorite_id);
                } else {
                  addToFavoritesRecommendedProperty(propertyDetails._id);
                }
              }}
            >
              <FiHeart
                className={`text-2xl ${propertyDetails.is_favorite ? "text-red-600 fill-red-600" : "text-gray-600"
                  }`}
              />
            </div>

            <div
              className="w-8 h-8 sm:w-10 sm:h-10 bg-white flex items-center justify-center rounded-md cursor-pointer"
              onClick={() => {
                setIsShareModalOpen(true);
              }}
            >
              <FiShare2 className="text-gray-600 text-xl sm:text-2xl" />

            </div>
          </div>
        </div>

        {/* Image Section & Contact Form */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-2 h-auto md:h-[550px]">
          {/* Left Side Image Section */}
          <div className="col-span-2 grid grid-cols-1 md:grid-cols-1 gap-1">
            {/* Image Section */}
            <div className="flex flex-col md:flex-row gap-2 mt-6">
              {/* Left Side - Main Image */}
              <div className="md:basis-[60%]">
                <img
                  src={propertyDetails.cover_image}
                  alt="Main"
                  className="rounded-2xl w-full h-64 md:h-[400px] object-cover"
                />
              </div>

              {/* Right Side - Video on Top + One Image Below */}
              <div className="md:basis-[40%] flex flex-col justify-start gap-2 px-2">
                {/* Video */}
                {propertyDetails?.property_video ? (
                  <video
                    controls
                    className="rounded-2xl w-full h-48 md:h-[195px] object-cover"
                  >
                    <source
                      src={propertyDetails.property_video}
                      type="video/mp4"
                    />
                    Your browser does not support the video tag.
                  </video>
                ) : (
                  <p className="text-gray-500 text-lg text-center mt-2">
                    No video available for this property.
                  </p>
                )}

                {/* One Image + View All Overlay */}
                {(() => {
                  const filteredImages = propertyImages.filter(
                    (img) => img.image !== propertyDetails.cover_image
                  );

                  if (filteredImages.length === 0) {
                    return (
                      <p className="text-gray-500 text-lg text-center mt-4">
                        No images available for this property.
                      </p>
                    );
                  }

                  return (
                    <div
                      className="relative cursor-pointer"
                      onClick={() => setShowAllImages(true)}
                    >
                      <img
                        src={filteredImages[0].image}
                        alt="Preview"
                        className="rounded-2xl w-full h-48 md:h-[190px] object-cover"
                      />
                      {filteredImages.length > 1 && (
                        <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50 text-white text-xl font-semibold rounded-2xl">
                          +{filteredImages.length} View All
                        </div>
                      )}
                    </div>
                  );
                })()}
              </div>
            </div>

            {/* Add the Overview Component Below */}
            {overviewFields.length > 0 && (
              <div className="bg-white shadow-sm rounded-lg w-full p-4">
                <h3 className="text-3xl font-semibold mb-4">Overview</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-2 text-[18px]">
                  {overviewFields.map(([key, value], index) => (
                    <div
                      key={index}
                      className="flex justify-start p-2 border-gray-200"
                    >
                      <span className="text-gray-500 w-1/2">{key}</span>
                      <span>{value}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* More Details Section */}
            {moreDetailsFields.length > 0 && (
              <div className="bg-white shadow-sm mt-4 rounded-lg p-4 w-full">
                <h3 className="text-3xl font-semibold mb-4 ml-2">
                  More Details
                </h3>
                <table className="min-w-full table-auto text-left text-[16px] text-black ml-2">
                  <tbody>
                    {moreDetailsFields.map(([label, value], index) => (
                      <tr key={index} className="align-top">
                        <td className="py-1 pr-2 sm:pr-6 md:pr-12 lg:pr-20 text-gray-500 whitespace-nowrap">
                          {label}:
                        </td>
                        <td className="py-1 pl-1 break-words">{value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* Amenities Section */}
            <div className="bg-white shadow-sm mt-4 rounded-lg p-3 w-full">
              <h3 className="text-lm font-semibold ml-4">Amenities</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-1 mt-4 ml-4 text-[18px]">
                {visibleAmenities.map((amenity, index) => (
                  <p key={index} className="flex items-center text-lg">
                    {amenity.icon ? (
                      <img
                        src={`${process.env.REACT_APP_API_URL}/media/${amenity.icon}`}
                        alt={amenity.name}
                        className="w-10 h-10 mr-2"
                      />
                    ) : (
                      <PiCricketThin className="text-black text-lg mr-2" />
                    )}
                    {amenity.name}
                  </p>
                ))}
              </div>
              {!showAll && allAmenities.length > 8 && (
                <p
                  className=" font-bold text-purple-500 ml-4 mt-2 cursor-pointer"
                  onClick={() => setShowAll(true)}
                >
                  +{allAmenities.length - 8} More
                </p>
              )}
            </div>

            {/* About Property Section */}
            <div className="bg-white shadow-sm mt-4 rounded-2xl p-3 h-auto md:h-[250px] w-full">
              <h2 className="text-ml font-bold text-gray-700 justify-center ml-4">
                About property
              </h2>
              <p className="mt-3 text-gray-700 justify-center ml-4 text-[18px]">
                {aboutPropertyText}
              </p>
            </div>

            {/* Location Section with Map */}
            <div className="bg-white shadow-sm mt-4 rounded-2xl p-3 h-auto md:h-[600px] w-full">
              <h2 className="text-3xl font-bold text-gray-900 ml-4">
                Location
              </h2>
              <div className="mt-4 overflow-hidden rounded-lg">
                <iframe
                  className="w-full h-48 md:h-[450px] rounded-2xl"
                  src={`https://maps.google.com/maps?q=${latitude},${longitude}&z=15&output=embed`}
                  allowFullScreen
                  loading="lazy"
                ></iframe>
              </div>
            </div>
          </div>
          {/* Right Side Contact Form with Increased Height */}
          <div className="flex flex-col pt-4 sticky top-0 max-h-screen overflow-auto">
            <div className="bg-white shadow-lg rounded-2xl p-4 min-h-[650px] flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-semibold mb-5">Contact Details</h3>
                <div className="flex items-center space-x-6 mb-6 border-b-2 border-black pb-3">
                  <Link
                    to={`/agentdetail/${userDetails?._id}`}
                    onClick={() =>
                      window.scrollTo({ top: 0, behavior: "smooth" })
                    }
                    className="shadow-md rounded-2xl overflow-hidden block no-underline hover:no-underline"
                  >
                    <img
                      src={
                        userDetails?.profile_image
                          ? userDetails?.profile_image
                          : "/image/app.png"
                      }
                      alt="Agent"
                      className="w-16 h-16 rounded-full object-contain"
                    />
                  </Link>
                  <div className="flex flex-col items-center">
                    <span className="text-lg font-semibold">
                      {userDetails.full_name || "N/A"}
                    </span>
                    <span className="text-sm font-semibold">
                      {userDetails.user_type || "N/A"}
                    </span>
                  </div>
                </div>

                <form onSubmit={handleEnquirySubmit} className="flex flex-col">
                  <input
                    type="text"
                    placeholder="Name"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      handleFieldChange();
                    }}
                    className="w-full border focus:ring-2 focus:ring-purple-500 outline-none p-3 rounded-md text-lg mb-4"
                    required
                  />
                  <input
                    type="text"
                    placeholder="Phone Number"
                    value={contactNumber}
                    readOnly
                    className="w-full border focus:ring-2 focus:ring-purple-500 outline-none p-3 rounded-md text-lg mb-4"
                  />
                  <textarea
                    placeholder="Message"
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      handleFieldChange();
                    }}
                    className="w-full border focus:ring-2 focus:ring-purple-500 outline-none p-4 rounded-md text-lg mb-6"
                    required
                  ></textarea>
                  <button
                    type="submit"
                    className="w-full bg-purple-600 text-white py-4 rounded-lg text-lg"
                  >
                    Send an Enquiry
                  </button>
                </form>
              </div>

              {enquiryStatus && (
                <div
                  className={`text-center mt-4 text-lg ${enquiryStatus.type === "success"
                    ? "text-green-600"
                    : "text-red-600"
                    }`}
                >
                  {enquiryStatus.message}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Modal for Viewing All Images */}
        {showAllImages && (
          <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded-lg w-[80%] h-[80%] overflow-auto">
              <button
                className="absolute top-4 right-4 text-white text-3xl"
                onClick={() => setShowAllImages(false)}
              >
                ×
              </button>
              <h2 className="text-2xl font-semibold mb-4">Gallery</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
                {propertyImages.map((img, index) => (
                  <img
                    key={index}
                    src={img.image}
                    alt={`Room ${index + 1}`}
                    className="w-full h-48 object-cover rounded-lg"
                  />
                ))}

                {/* Property images Video at the end */}
                {/* {propertyDetails?.property_video && (
                  <video
                    controls
                    className="w-full h-48 object-cover rounded-lg"
                  >
                    <source
                      src={propertyDetails?.property_video}
                      type="video/mp4"
                    />
                    Your browser does not support the video tag.
                  </video>
                )} */}
              </div>
            </div>
          </div>
        )}

        {/* Exclusive Recommended Section */}
        <div className="w-full sm:px-6 lg:px-4">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pt-3 mb-3 px-4">
            <div className="flex flex-col">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-2 tracking-wide">
                Exclusive Recommended
              </h2>
              <p className="text-gray-500">Go from browsing to buying</p>
            </div>

            <div className="flex items-center space-x-3 sm:space-x-5 mt-4 sm:mt-0">
              <button
                className="bg-white text-purple-700 border-2 border-purple-700 py-2 px-4 sm:px-6 text-sm rounded-lg"
                onClick={handleClick}
              >
                View All Properties
              </button>

              <button
                className="bg-white text-gray-700 rounded-full text-lg sm:text-2xl font-semibold p-2 shadow-md hover:shadow-lg"
                onClick={() => sliderRef.current.slickPrev()}
              >
                <GoArrowLeft className="text-black text-3xl" />
              </button>

              <button
                className="bg-white text-gray-700 rounded-full text-lg sm:text-2xl font-semibold p-2 shadow-md hover:shadow-lg"
                onClick={() => sliderRef.current.slickNext()}
              >
                <GoArrowRight className="text-black text-3xl" />
              </button>
            </div>
          </div>

          <Slider {...settings} className="slider-container" ref={sliderRef}>
            {properties.map((property) => {
              function getValidImageUrl(img) {
                if (typeof img !== "string") return null;
                if (img.trim() === "") return null;
                return img.startsWith("http") ? img : BASE_URL + img;
              }

              const coverImage = getValidImageUrl(property.cover_image);
              const additionalImages = (property.property_images || [])
                .map((imgObj) => getValidImageUrl(imgObj?.image))
                .filter(Boolean);
              const allImages = [...(coverImage ? [coverImage] : []), ...additionalImages];

              return (
                <div key={property._id} className="p-4 box-border">
                  <div className="rounded-2xl bg-slate-100 overflow-hidden shadow h-full">
                    <div className="w-full rounded-xl overflow-hidden">
                      <div className="relative">
                        <Link
                          to={`/propertydetails/${property._id}?property_owner_id=${property.user_id}`}
                          onClick={() => window.scrollTo(0, 0)}
                          className="block"
                        >
                          {allImages.length > 1 ? (
                            <Slider
                              key={`${property._id}-${activeIndexes[property._id] || 0}`}
                              dots
                              infinite
                              speed={500}
                              slidesToShow={1}
                              slidesToScroll={1}
                              arrows
                              autoplay
                              autoplaySpeed={2000}
                              beforeChange={(current, next) =>
                                setActiveIndexes((prev) => ({ ...prev, [property._id]: next }))
                              }
                              initialSlide={activeIndexes[property._id] || 0}
                              customPaging={(i) => {
                                const activeSlide = activeIndexes[property._id] || 0;
                                const isActive = i === activeSlide % allImages.length;
                                return (
                                  <div
                                    style={{
                                      width: "10px",
                                      height: "10px",
                                      borderRadius: "50%",
                                      background: isActive ? "#fff" : "#888",
                                      margin: "0 5px",
                                      cursor: "pointer",
                                    }}
                                  />
                                );
                              }}
                              appendDots={(dots) => (
                                <div
                                  style={{
                                    position: "absolute",
                                    bottom: "10px",
                                    left: "50%",
                                    transform: "translateX(-50%)",
                                    display: "flex",
                                    justifyContent: "center",
                                    width: "100%",
                                  }}
                                >
                                  {dots}
                                </div>
                              )}
                              className="rounded-t-2xl"
                            >
                              {allImages.map((imgUrl, idx) => (
                                <div key={`${property._id}-${idx}`}>
                                  <img
                                    src={imgUrl}
                                    alt="Property"
                                    className="w-full h-48 object-cover rounded-t-2xl"
                                  />
                                </div>
                              ))}
                            </Slider>
                          ) : (
                            <img
                              src={allImages[0]}
                              alt="Property"
                              className="w-full h-48 object-cover rounded-t-2xl"
                            />
                          )}
                        </Link>

                        {/* 10 Days Houza Tag (Top Left) */}
                        <span className="absolute top-2 left-2 bg-gray-800/60 backdrop-blur-sm text-white text-xs font-normal py-1 px-2 rounded-full">
                          {property.days_since_created} days on Houzza
                        </span>

                        {/* Virtual Tour & Heart Icon (Top Right) */}
                        <div className="absolute top-2 right-2 flex items-center space-x-2">
                          {property.virtual_tour_availability === "Yes" && (
                            <span className="bg-gray-800/60 backdrop-blur-sm text-white text-xs font-normal py-1 px-2 rounded-full flex items-center gap-1">
                              <PiCubeFocus className="text-white text-sm" />
                              Virtual Tour
                            </span>
                          )}
                          <button
                            className="bg-gray-800/60 backdrop-blur-sm text-white text-xs font-normal bg-opacity-50 rounded-full p-2"
                            onClick={() => {
                              if (property.is_favorite) {
                                removeFromFavoritesRecommendedProperty(property.favorite_id);
                              } else {
                                addToFavoritesRecommendedProperty(property._id);
                              }
                            }}
                          >
                            <Heart
                              size={18}
                              color={property.is_favorite ? "red" : "white"}
                              fill={property.is_favorite ? "red" : "white"}
                            />
                          </button>
                        </div>

                        {/* FOR BUY & FEATURED Tags (Bottom of the Image) */}
                        <div className="absolute bottom-0 left-0">
                          <span
                            className={`${property.property_category_type === "Rent"
                              ? "bg-blue-500"
                              : property.property_category_type === "Buy"
                                ? "bg-green-500"
                                : "bg-gray-500"
                              } text-white text-xs px-3 py-1 rounded-se-lg`}
                          >
                            {property.property_category_type === "Rent"
                              ? "FOR RENT"
                              : property.property_category_type === "Buy"
                                ? "FOR BUY"
                                : "UNKNOWN"}
                          </span>
                        </div>
                        <div className="absolute bottom-0 right-0">
                          {property.mark_as_featured === "Yes" && (
                            <span className="bg-yellow-500 text-white text-xs px-3 py-1 rounded-ss-lg">
                              FEATURED
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Property Description */}
                      <div className="p-1">
                        {/* Property Name & Share Button */}
                        <div className="flex justify-between items-center">
                          <h3 className="text-xl font-semibold text-gray-800 truncate">
                            {property.property_name}
                          </h3>
                          <PiShareNetworkLight
                            className="text-gray-500 bg-white p-2 rounded shadow cursor-pointer"
                            size={32}
                            onClick={() =>
                              openShareModal(
                                `${window.location.origin}/propertydetails/${property._id}`,
                                property._id
                              )
                            }
                          />
                        </div>

                        <div className="text-sm flex flex-wrap pt-1">
                          <div className="flex flex-wrap items-center space-x-6 w-full">
                            {property.property_category_type === "Rent" ? (
                              property.rent ? (
                                <p className="flex items-center text-base">
                                  <FaRupeeSign className="mr-1 text-blue-600 text-base" />
                                  {formatPrice(property.rent)}
                                  {property.rent_duration && (
                                    <span className="ml-1 text-sm text-gray-500">
                                      / {property.rent_duration}
                                    </span>
                                  )}
                                </p>
                              ) : (
                                <p className="flex items-center opacity-0">&nbsp;</p>
                              )
                            ) : property.property_price ? (
                              <p className="flex items-center text-base">
                                <FaRupeeSign className="mr-1 text-purple-600 text-base" />
                                {formatPrice(property.property_price)}
                              </p>
                            ) : (
                              <p className="flex items-center opacity-0">&nbsp;</p>
                            )}

                            {property.bhk_type ? (
                              <p className="flex items-center text-base">
                                <BsHouseDoorFill className="mr-1 text-purple-600 text-base" />
                                {property.bhk_type}
                              </p>
                            ) : (
                              <p className="flex items-center opacity-0">&nbsp;</p>
                            )}

                            {property.area_sq ? (
                              <p className="flex items-center text-base">
                                <BiShapeSquare className="mr-1 text-purple-600 text-base" />
                                {property.area_sq} sq.ft
                              </p>
                            ) : (
                              <p className="flex items-center opacity-0">&nbsp;</p>
                            )}
                          </div>
                          <div className="flex items-center w-full mt-2">
                            {property.furnished_type ? (
                              <p className="flex items-center text-base">
                                <FontAwesomeIcon
                                  icon={faChair}
                                  className="mr-1 text-purple-600"
                                />
                                {property.furnished_type}
                              </p>
                            ) : (
                              <p className="flex items-center opacity-0">&nbsp;</p>
                            )}
                          </div>
                        </div>

                        <p className="text-base flex items-center truncate mt-2">
                          {property.address}
                        </p>
                        <div className="text-sm flex items-center truncate mt-1 mb-0">
                          <div className="bg-slate-100 rounded-full p-2">
                            <AiOutlineUser className="text-gray-600 text-xl" />
                          </div>
                          <div className="flex flex-col ml-2">
                            <span className="text-sm font-semibold">
                              {property.connect_to_name}
                            </span>
                            <span>{property.property_owner_type}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </Slider>
        </div >
        {isShareModalOpen && (
          <ShareModal
            currentShareUrl={window.location.href}
            closeShareModal={handleCloseShareModal}
            copyLink={() => {
              const url = window.location.href;

              if (navigator.clipboard && window.isSecureContext) {
                navigator.clipboard.writeText(url)
                  .then(() => alert("Link copied!"))
                  .catch((err) => {
                    console.error(err);
                    fallbackCopyTextToClipboard(url);
                  });
              } else {
                fallbackCopyTextToClipboard(url);
              }

              function fallbackCopyTextToClipboard(text) {
                const textArea = document.createElement("textarea");
                textArea.value = text;
                textArea.style.position = "fixed"; 
                textArea.style.left = "-9999px";
                document.body.appendChild(textArea);
                textArea.focus();
                textArea.select();

                try {
                  const successful = document.execCommand('copy');
                  alert(successful ? "Link copied!" : "Copy failed");
                } catch (err) {
                  console.error("Fallback: Could not copy text: ", err);
                  alert("Copy failed");
                }

                document.body.removeChild(textArea);
              }
            }}
          />
        )}

        {isShareModalOpen && (
          <div className="absolute z-50 right-0">
            <ShareModal
              currentShareUrl={currentShareUrl}
              closeShareModal={handleCloseShareModal}
              copyLink={() => {
                navigator.clipboard.writeText(currentShareUrl);
                alert("Link copied!");
              }}
            />
          </div>
        )}

        {/* Modals */}
        {isLoggedIn ? (
          <div>Welcome, {contactNumber}</div> // Display logged-in content
        ) : (
          <>
            <Login1
              isOpen={isLoginModalOpen}
              onClose={() => setIsLoginModalOpen(false)}
              onSwitchToSignUp={() => {
                setIsLoginModalOpen(false);
                setIsSignUpModalOpen(true); // Open sign-up modal
              }}
              onLoginSuccess={handleLoginSuccess} // Pass the callback to Login1 component
            />
            <SignUp1
              isOpen={isSignUpModalOpen}
              onClose={() => setIsSignUpModalOpen(false)}
              onSwitchToLogin={() => {
                setIsSignUpModalOpen(false);
                setIsLoginModalOpen(true); // Open login modal
              }}
            />
          </>
        )}
        {/* Share Modal */}
        {isShareModalOpen && (
          <ShareModal
            currentShareUrl={window.location.href}
            closeShareModal={handleCloseShareModal}
            copyLink={() => {
              navigator.clipboard.writeText(window.location.href);
              alert("Link copied!");
            }}
          />
        )}
      </div>
    </>
  );
};

export default Detail;
