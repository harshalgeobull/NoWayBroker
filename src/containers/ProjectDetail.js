import React, { useState, useRef, useEffect } from "react";
import axios from "axios";
import { FaRupeeSign } from "react-icons/fa";
import { FiShare2, FiHeart } from "react-icons/fi";
import { AiOutlineGlobal, AiFillHome } from "react-icons/ai";
import { MdDateRange } from "react-icons/md";
import { BiShapeSquare } from "react-icons/bi";
import { PiCubeFocus, PiCricketThin } from "react-icons/pi";
import Slider from "react-slick";
import { GoArrowLeft, GoArrowRight } from "react-icons/go";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { IoCloseCircleOutline } from "react-icons/io5";
import { useHistory } from "react-router-dom";
import { useParams } from "react-router-dom";
import Login1 from "../auth/Login1";
import SignUp1 from "../auth/SignUp1";
import { toast } from "react-toastify";
import GetScheduleModal from "../containers/GetScheduleModal";
import { HiOutlineArrowRight } from "react-icons/hi"; // thinner arrow
import ShareModal from "../containers/ShareModal";
import ContactDetails from "../containers/ContactDetails";
import { Link } from "react-router-dom";
import { Heart } from "lucide-react";


const ProjectDetail = () => {
  // const [showAllImages, setShowAllImages] = useState(false);
  const sliderRef = useRef(null);
  const history = useHistory();

  const handleViewAll = () => {
    history.push("/projectlist");
  };
  const { projectId } = useParams();

  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [amenitiesList, setAmenitiesList] = useState([]);
  const [showAllAmenities, setShowAllAmenities] = useState(false);
  const [displayedAmenities, setDisplayedAmenities] = useState([]);

  const [selectedBHK, setSelectedBHK] = useState("2");
  const [filteredProperties, setFilteredProperties] = useState([]);
  const [selectedFloorPlan, setSelectedFloorPlan] = useState(null);
  const [isOpen, setIsOpen] = useState(false); // For image popup (if needed)
  const [longitude, setLongitude] = useState(0);
  const [latitude, setLatitude] = useState(0);
  const [projectDetails, setProjectDetails] = useState({});
  const [userDetails, setuserDetails] = useState([]);

  //for schedule virtula tour
  const [scheduledDateLabel, setScheduledDateLabel] = useState("Virtual Tour");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [images, setImages] = useState([]);
  const [showAllImages, setShowAllImages] = useState(false);
  const userId = sessionStorage.getItem("accessToken");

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
    window.scrollTo(0, 0);
  }, [projectId]);

  // Fetch Project Data
  const fetchProjectDetails = async () => {
    try {
      const response = await axios.post(
        `${process.env.REACT_APP_API_URL}/cust_api/get_project_details`,
        { project_id: projectId, user_id: userId },
        { headers: { "Content-Type": "application/json" } }
      );

      const result = response.data;

      const formatDate = (dateString) => {
        if (!dateString) return "N/A";
        const date = new Date(dateString);
        return date.toLocaleDateString("en-GB", {
          month: "short",
          year: "numeric",
        });
      };

      if (result && result.data) {
        const overviewData = {
          project_size:
            result.data?.project_details?.total_project_size || "N/A",
          launch_date: formatDate(result.data?.project_details?.launch_date),
          avg_price:
            result.data?.project_details?.average_project_price || "N/A",
          possession_starts: formatDate(
            result.data?.project_details?.possession_start
          ),
          construction_status:
            result.data?.project_details?.construction_status || "N/A",
          rera_id: result.data?.project_details?.rera_id || "N/A",
        };

        if (result.data.project_details) {
          setProjectDetails(result.data.project_details);
        }

        if (result.data.project_images) {
          setImages(result.data.project_images);
        } else {
          setImages([]);
        }

        const pd = result.data.project_details;
        setLatitude(pd.latitude);
        setLongitude(pd.longitude);

        const finishingData = {
          Floors: [
            ["Living/Dining", pd.floor_living_dining],
            ["Kitchen and Toilets", pd.floor_kitchen_toilet],
            ["Bedroom", pd.floor_bedroom],
            ["Balcony", pd.floor_balcony],
          ],
          Walls: [
            ["Living/Dining", pd.walls_living_dining],
            ["Kitchen and Toilets", pd.walls_kitchen_toilet],
            ["Servant Room", pd.walls_servant_room],
          ],
          Ceilings: [
            ["General", pd.ceiling],
            ["Servant Room", pd.ceilings_servant_room],
          ],
          Counters: [["Kitchen and Toilets", pd.counters_kitchen_toilet]],
          "Fittings/Fixtures": [
            ["Kitchen and Toilets", pd.fittings_fixtures_kitchen_toilet],
            ["Servant Room Toilet", pd.fittings_fixtures_servant_room_toilet],
          ],
          "Door and Window": [
            ["Internal Door", pd.door_window_internal_door],
            ["External Glazing", pd.door_window_external_glazing],
          ],
          Electrical: [
            ["Main", pd.electrical],
            ["Backup", pd.backup],
          ],
          "Security System": [["Available", pd.security_system]],
        };

        const amenities = result.data.amenities;
        setAmenitiesList(amenities);
        setDisplayedAmenities(amenities.slice(0, 8));

        result.data.overview = overviewData;
        result.data.finishingData = finishingData;

        if (result.data?.tour_schedule?.length > 0) {
          const dateParts =
            result.data.tour_schedule[0].schedule_date.split("-");
          const year = dateParts[0].slice(-2);
          const month = parseInt(dateParts[1], 10) - 1;
          const day = parseInt(dateParts[2], 10);

          const monthName = new Date(0, month).toLocaleString("default", {
            month: "short",
          });

          const scheduledLabel = `Scheduled ${day} ${monthName} ${year}`;
          setScheduledDateLabel(scheduledLabel);
        } else {
          setScheduledDateLabel("Virtual Tour");
        }

        // console.log("userOwner details",result.data.user_details)
        if (result.data.user_details) {
          setuserDetails(result.data.user_details[0]);
        }
        console.log("userdetails", userDetails);

        setProjects([result.data]);
      }
    } catch (error) {
      console.error("Failed to fetch project details:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjectDetails();
  }, [projectId]);


  const user_id = sessionStorage.getItem("accessToken");
  useEffect(() => {
    const customer_id = user_id;

    if (projectDetails?._id && projectDetails?.user_id && customer_id) {
      const formData = new FormData();
      formData.append("project_id", projectDetails?._id);
      formData.append("user_id", projectDetails?.user_id);
      formData.append("customer_id", customer_id);

      axios
        .post(`${process.env.REACT_APP_API_URL}/cust_api/add_view_project`, formData)
        .then((res) => {
          if (res.data?.status === 1) {
            console.log("View property recorded");
          }
        })
        .catch((err) => {
          console.error("Failed to record property view:", err);
        });
    }
  }, [projectDetails?._id, user_id]);

  // Update Filtered Properties when selectedBHK or selectedFloorPlan changes
  useEffect(() => {
    if (projects.length > 0) {
      const allProperties = projects[0].project_properties || [];
      const bhkFiltered = allProperties.filter(
        (item) => item.bhk === selectedBHK
      );
      setFilteredProperties(bhkFiltered);
      setSelectedFloorPlan(bhkFiltered[0]?.area || null); // Default first plan
    }
  }, [projects, selectedBHK]);

  // Toggle Amenities Show/Hide
  const toggleAmenities = () => {
    setShowAllAmenities(!showAllAmenities);
    if (!showAllAmenities) {
      setDisplayedAmenities(amenitiesList);
    } else {
      setDisplayedAmenities(amenitiesList.slice(0, 8));
    }
  };

  // for the get_project_list api integration

  const [projectList, setProjectList] = useState([]);

  const fetchProjects = async () => {
    try {
      const response = await axios.post(`${process.env.REACT_APP_API_URL}/cust_api/get_project_list`);
      setProjectList(response.data.data);
    } catch (error) {
      console.error("API Error:", error);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, [projectId]);


  const settings = {
    dots: false,
    infinite: true,
    speed: 800,
    slidesToShow: 3,
    slidesToScroll: 1,
    arrows: false,
    autoplay: true,
    autoplaySpeed: 3000,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 2 } },
      { breakpoint: 768, settings: { slidesToShow: 1 } },
    ],
  };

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
      project_id: projectDetails?._id,
      user_id: projectDetails?.user_id,
      customer_id: accessToken,
      name,
      contact_number: contactNumber,
      message,
      user_type: userType,
    };

    try {
      const response = await axios.post(
        `${process.env.REACT_APP_API_URL}/cust_api/add_project_enquiry`,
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
      setEnquiryStatus({ type: "error", message: "Something went wrong!!" });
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

  // related GetScheduleModal to redirect virtual
  const [openVirtualTourAfterLogin, setOpenVirtualTourAfterLogin] =
    useState(false);
  useEffect(() => {
    const token = sessionStorage.getItem("accessToken");
    if (token && openVirtualTourAfterLogin) {
      setIsModalOpen(true); // Open Virtual Tour
      setOpenVirtualTourAfterLogin(false); // Reset flag
    }
  }, [isLoggedIn]);

  //for sharemodel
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

  const formatPrice = (price) => {
    if (!price) return "";
    price = parseInt(price);
    if (price >= 10000000) {
      return (price / 10000000).toFixed(1) + " Cr";
    } else if (price >= 100000) {
      return (price / 100000).toFixed(1) + " L";
    } else if (price >= 1000) {
      return (price / 1000).toFixed(1) + " K";
    } else {
      return price.toString();
    }
  };

  //  Add to favorites
  const addToFavoritesRecommendedProperty = async (PrjectId) => {
    if (!userId) {
      setIsLoginModalOpen(true);
      return;
    }

    try {
      const formData = new FormData();
      formData.append("user_id", userId);
      formData.append("project_id", PrjectId);

      const response = await axios.post(
        `${process.env.REACT_APP_API_URL}/cust_api/add_favorite_project`,
        formData
      );
      toast.success("Project has been saved to your favorites!");
      fetchProjectDetails();
    } catch (error) {
      toast.error("Failed to save the Project. Please try again.");
      fetchProjectDetails();
    }
  };

  // Remove from favorites
  const removeFromFavoritesRecommendedProperty = async (FavoriteId) => {
    try {
      const formData = new FormData();
      formData.append("favorite_id", FavoriteId);

      await axios.delete(`${process.env.REACT_APP_API_URL}/cust_api/remove_favorite_project`, {
        data: formData,
      });
      toast.success("Project removed from your favorites.");
      fetchProjectDetails();
    } catch (error) {
      toast.error("Failed to remove the Project. Please try again.");
      fetchProjectDetails();
    }
  };

  useEffect(() => {
    if (isModalOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    // Cleanup when component unmounts
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isModalOpen]);


  return (
    <div className="max-w-full px-4 md:px-16 mx-auto">
      {/* Property Details Section */}
      <div className="bg-purple-50 shadow-sm rounded-lg p-4 mb-4 relative">
        {/* Price Section - Moved to top on mobile */}
        <div className="flex flex-col sm:absolute sm:top-4 sm:right-4 items-start sm:items-end space-y-1 mb-4 sm:mb-0">
          {loading ? (
            <p className="text-xl sm:text-2xl font-bold text-purple-600">
              Loading...
            </p>
          ) : (
            <>
              {projects[0]?.project_properties?.length > 0 && (() => {
                const prices = projects[0].project_properties.map(p => Number(p.price));
                const minPrice = Math.min(...prices);
                const maxPrice = Math.max(...prices);

                return (
                  <p className="text-xl sm:text-2xl font-bold text-purple-600 flex items-center">
                    <FaRupeeSign className="mr-2" />
                    {formatPrice(minPrice)} - {formatPrice(maxPrice)}
                  </p>
                );
              })()}

              {projects[0]?.project_details?.average_project_price &&
                projects[0]?.project_details?.total_project_size && (
                  <p className="text-base sm:text-lg font-bold text-black flex items-center sm:-mt-2">
                    ₹
                    {formatPrice(
                      Math.round(
                        parseInt(
                          projects[0].project_details.average_project_price
                        ) /
                        parseInt(
                          projects[0].project_details.total_project_size
                        )
                      )
                    )}{" "}
                    per sqft
                  </p>
                )}
            </>
          )}
        </div>

        {/* Property Title and Info */}
        <div className="ml-0 sm:ml-2 mt-0 sm:mt-2">
          <div className="flex items-center gap-2">
            <h2 className="text-2xl sm:text-3xl font-normal">
              {projects[0]?.project_details?.project_name || "Project Name"}
            </h2>

            {/* RERA badge  */}
            <div className="flex items-center gap-1 px-2 py-1 bg-white  shadow-sm">
              <div className="w-6 h-6 rounded-full bg-green-400 flex items-center justify-center">
                <svg
                  className="w-4 h-4 text-white"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2.5}
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
              <span className="text-sm text-gray-700 font-medium">RERA</span>
            </div>
          </div>

          {(projects[0]?.project_details?.address ||
            projects[0]?.project_details?.city_name ||
            projects[0]?.project_details?.state) && (
              <>
                <p className="text-xl sm:text-xl text-gray-700 font-bold">
                  By <span className="text-purple-500">{projects[0]?.project_details?.connect_to_name}</span>
                </p>

                <p className="text-gray-600 text-base sm:text-lg mt-1">
                  {projects[0]?.project_details?.address && (
                    <>
                      {projects[0].project_details.address}
                      <br className="hidden sm:block" />
                    </>
                  )}

                  {(projects[0]?.project_details?.city_name ||
                    projects[0]?.project_details?.state) && (
                      <>
                        {projects[0]?.project_details?.city_name || ""}
                        {projects[0]?.project_details?.city_name &&
                          projects[0]?.project_details?.state
                          ? ", "
                          : ""}
                        {projects[0]?.project_details?.state || ""}
                      </>
                    )}
                </p>
              </>
            )}
        </div>

        {/* Property Features */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between w-full mt-4">
          <div className="flex flex-wrap gap-2 sm:gap-4 w-full sm:w-auto justify-between sm:justify-start">
            <div className="pr-2 sm:pr-4 border-r-2 border-purple-100 flex flex-col items-start sm:items-center">
              <p className="flex items-centertext-base sm:text-lg">
                <AiFillHome className="text-lg sm:text-xl text-purple-700" />
                {projects[0]?.project_details?.congfigurations || "2, 3, 4 BHK"}
              </p>
              <span className="text-base sm:text-lg text-gray-600 leading-none">
                {projects[0]?.project_details?.project_type} Conf
              </span>
            </div>

            <div className="px-2 sm:px-4 border-r-2 border-purple-100 flex flex-col items-start sm:items-center">
              <p className="flex items-center text-base sm:text-lg">
                <BiShapeSquare className="text-lg sm:text-xl text-purple-700" />
                <span className="ml-1">
                  {projects[0]?.project_details?.total_project_size
                    ? `${projects[0].project_details.total_project_size} sq.ft`
                    : "635 - 1835 sq.ft"}
                </span>
              </p>
              <span className="text-base sm:text-lg text-gray-600 leading-none">
                Carpet Area
              </span>
            </div>

            <div className="pl-2 sm:pl-3 flex flex-col items-start sm:items-center">
              <p className="flex items-center text-base sm:text-lg">
                <MdDateRange className="text-lg sm:text-xl text-purple-700" />
                <span className="ml-1">
                  {projects[0]?.project_details?.possession_start
                    ? new Date(
                      projects[0].project_details.possession_start
                    ).toLocaleString("default", {
                      month: "short",
                      year: "numeric",
                    })
                    : "Jun, 2030"}
                </span>
              </p>
              <span className="text-base sm:text-lg text-gray-600 leading-none">
                Possession Starts
              </span>
            </div>
          </div>

          {/* Action Buttons - Stacked on mobile 'virtual tour */}
          <div className="flex flex-wrap gap-2 sm:gap-4 mt-4 md:mt-0 w-full sm:w-auto">
            <button
              className={`px-6 py-2 text-lg flex items-center gap-2 w-full sm:w-auto justify-center 
    ${scheduledDateLabel === "Virtual Tour"
                  ? "bg-white border text-purple-600 rounded-lg"
                  : "bg-[#FFD700] text-black rounded-full"
                }`}
              onClick={() => {
                const token = sessionStorage.getItem("accessToken");

                if (scheduledDateLabel !== "Virtual Tour") {
                  // Already scheduled → redirect to Dashboard → MyVirtualTour
                  history.push({
                    pathname: "/dashboard",
                    state: { page: "myVirtualtour" },
                  });
                } else {
                  // Not scheduled → show modal if logged in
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

            {isModalOpen && (
              <GetScheduleModal
                onClose={() => setIsModalOpen(false)}
                projectDetails={projectDetails}
                setScheduledDateLabel={setScheduledDateLabel}
                setIsModalOpen={setIsModalOpen}
              />
            )}

            {/* 👇 Login Modal */}
            <Login1
              isOpen={isLoginModalOpen}
              onClose={() => setIsLoginModalOpen(false)}
              onSwitchToSignUp={() => {
                setIsLoginModalOpen(false);
                setIsSignUpModalOpen(true);
              }}
              onLoginSuccess={handleLoginSuccess}
            />

            {/* 👇 Signup Modal */}
            <SignUp1
              isOpen={isSignUpModalOpen}
              onClose={() => setIsSignUpModalOpen(false)}
              onSwitchToLogin={() => {
                setIsSignUpModalOpen(false);
                setIsLoginModalOpen(true);
              }}
            />

            <button
              className="bg-white text-black px-3 py-1 sm:px-4 sm:py-2 border rounded-lg text-sm sm:text-lg w-full sm:w-auto"
              onClick={() => {
                const filePath = projects[0]?.project_details?.brochure_doc;

                if (filePath) {
                  // If brochure_doc already includes full URL, use it directly
                  const isFullUrl = filePath.startsWith("http");
                  const fileUrl = isFullUrl
                    ? filePath
                    : `${process.env.REACT_APP_API_URL}/media/${filePath}`;

                  const link = document.createElement("a");
                  link.href = fileUrl;
                  link.target = "_blank";
                  link.rel = "noopener noreferrer";
                  link.download = filePath.split("/").pop();
                  document.body.appendChild(link);
                  link.click();
                  document.body.removeChild(link);
                } else {
                  alert("No brochure found.");
                }
              }}
            >
              Download Brochure
            </button>
            <div
              className="bg-purple-600 text-white px-3 py-1 sm:px-4 sm:py-2 rounded-lg text-sm sm:text-lg w-full sm:w-auto cursor-pointer"
              onClick={() => {
                const token = sessionStorage.getItem("accessToken");

                if (token) {
                  if (freeViewCount > 0) {
                    const updatedCount = -1;
                    setFreeViewCount(updatedCount);
                    handleAddCount(updatedCount);
                  }
                  else if (paidViewCount > 0) {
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
                    ? `****${userDetails.full_name.slice(-1)}`
                    : userDetails.full_name
                }
                mobile={
                  freeViewCount <= 0 && paidViewCount <= 0
                    ? `********${userDetails.mobile_number.slice(-3)}`
                    : userDetails.mobile_number
                }
                userEmail={
                  freeViewCount <= 0 && paidViewCount <= 0
                    ? userDetails?.email
                      ? `*******${userDetails.email.slice(-3)}`
                      : ""
                    : userDetails?.email || ""
                }
                showUpgradePrompt={freeViewCount <= 0 && paidViewCount <= 0}
              />
            )}
            <div className="flex gap-2 sm:gap-4 w-full sm:w-auto justify-between sm:justify-start">
              {/* Favorite Button */}
              <button
                type="button"
                className=" bg-white backdrop-blur-sm text-white text-xs font-normal bg-opacity-50 p-2"
                onClick={() => {
                  if (projects[0]?.project_details?.is_favorite) {
                    removeFromFavoritesRecommendedProperty(projects[0]?.project_details?.favorite_id);
                  } else {
                    addToFavoritesRecommendedProperty(projects[0]?.project_details?._id);
                  }
                }}
              >
                <Heart
                  size={22}
                  color={projects[0]?.project_details?.is_favorite ? "red" : "gray"}
                  fill={projects[0]?.project_details?.is_favorite ? "red" : "transparent"}
                  stroke={projects[0]?.project_details?.is_favorite ? "red" : "gray"}
                />
              </button>
              {/* Share Button */}
              <button
                type="button"
                className="w-8 h-8 sm:w-10 sm:h-10 bg-white flex items-center justify-center rounded-md cursor-pointer"
                onClick={() => setIsShareModalOpen(true)}
              >
                <FiShare2 className="text-gray-600 text-xl sm:text-2xl" />
              </button>
              {/* Share Modal */}
              {isShareModalOpen && (
                <ShareModal
                  currentShareUrl={window.location.href}
                  closeShareModal={handleCloseShareModal}
                  copyLink={() => {
                    const url = window.location.href;

                    if (navigator.clipboard && window.isSecureContext) {
                      navigator.clipboard.writeText(url)
                        .then(() => {
                          alert("Link copied!");
                        })
                        .catch((err) => {
                          console.error("Clipboard API failed:", err);
                          fallbackCopyTextToClipboard(url);
                        });
                    } else {
                      fallbackCopyTextToClipboard(url);
                    }

                    function fallbackCopyTextToClipboard(text) {
                      const textArea = document.createElement("textarea");
                      textArea.value = text;
                      textArea.style.position = "fixed"; // prevent scroll jump
                      textArea.style.left = "-9999px";
                      document.body.appendChild(textArea);
                      textArea.focus();
                      textArea.select();

                      try {
                        const successful = document.execCommand("copy");
                        alert(successful ? "Link copied!" : "Copy failed");
                      } catch (err) {
                        console.error("Fallback copy failed:", err);
                        alert("Copy failed");
                      }

                      document.body.removeChild(textArea);
                    }
                  }}
                />
              )}

            </div>
          </div>
        </div>
      </div>

      {/* Image Section & Contact Form */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-2 h-auto md:h-[550px]">
        <div className="col-span-2 grid grid-cols-1 md:grid-cols-1 gap-1">
          <div className="flex flex-col md:flex-row gap-2 mt-6">
            {/* Left Side - Main Image (Always shown) */}
            <div className="md:basis-[60%]">
              <img
                src={projects[0]?.project_details?.cover_image}
                alt="Main"
                className="rounded-2xl w-full h-64 md:h-[400px] object-cover"
              />
            </div>

            {/* Right Side - Video and Other Images */}
            <div className="md:basis-[40%] flex flex-col justify-start gap-2 px-2">
              {/* Property Video Section (if available) */}
              {projects[0]?.project_details?.property_video ? (
                <div className="relative cursor-pointer">
                  <video
                    src={projects[0]?.project_details?.property_video}
                    controls
                    className="rounded-2xl w-full h-48 md:h-[195px] object-cover"
                  />
                </div>
              ) : (
                <p className="text-gray-500 text-lg text-center mt-2">
                  No video available for this project.
                </p>
              )}

              {/* Property Images Section */}
              <div className="grid grid-cols-1 gap-2 mt-2">
                {(() => {
                  const filteredImages = images.filter(
                    (img) =>
                      img.image !== projects[0]?.project_details?.cover_image
                  );

                  if (filteredImages.length === 0) {
                    return (
                      <p className="text-gray-500 text-lg text-center mt-4">
                        No images available for this project.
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
                          +{filteredImages.length - 1} View All
                        </div>
                      )}
                    </div>
                  );
                })()}
              </div>
            </div>
          </div>

          {showAllImages && (
            <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50">
              <div className="bg-white p-6 rounded-lg w-11/12 h-5/6 overflow-auto relative">
                <button
                  className="absolute top-4 right-4 text-black text-3xl"
                  onClick={() => setShowAllImages(false)}
                >
                  ×
                </button>
                <h2 className="text-2xl font-semibold mb-4">Gallery</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                  {/* All Images */}
                  {images.map((img, index) => (
                    <img
                      key={img._id || index}
                      src={img.image}
                      alt={`Gallery ${index}`}
                      className="w-full h-48 object-cover rounded-lg"
                    />
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* About Property Section */}
          <div className="bg-white shadow-md mt-4 rounded-2xl p-4">
            <h3 className="text-xl font-bold text-gray-700">
              About{" "}
              {projects[0]?.project_details?.project_name || "the Property"}
            </h3>
            <p className="text-lg text-gray-600 mt-2">
              {projects[0]?.project_details?.project_description ||
                "No description available."}
            </p>
          </div>

          {/* Property Location Section */}
          {projects[0]?.project_details?.address && (
            <div className="bg-white shadow-sm mt-6 rounded-lg p-3">
              <h3 className="text-xl font-bold">Property Location</h3>
              <p className="text-lg text-black mt-1">
                {projects[0].project_details.address}
              </p>
            </div>
          )}

          {/* Overview Section */}
          <div className="bg-white shadow-sm rounded-lg mt-4 p-4">
            <h3 className="text-xl font-bold mb-3">Overview</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-y-2 text-gray-700 text-lg">
              {[
                ["Project Area", projects[0]?.overview?.project_area],
                ["Sizes", projects[0]?.overview?.sizes],
                ["Project Size", projects[0]?.overview?.project_size],
                ["Launch Date", projects[0]?.overview?.launch_date],
                ["Avg Price", projects[0]?.overview?.avg_price],
                [
                  "Possessions Starts",
                  projects[0]?.overview?.possession_starts,
                ],
                ["Construction Status", projects[0]?.overview?.construction_status],
                ["RERA ID", projects[0]?.overview?.rera_id],
              ]
                .filter(([_, value]) => value && value !== "N/A")
                .map(([key, value], index) => (
                  <div
                    key={index}
                    className="flex justify-start p-2 border-gray-200"
                  >
                    <span className="text-gray-500 w-1/2">{key}</span>
                    <span
                      className={
                        key === "RERA ID"
                          ? "font-semibold text-purple-600"
                          : "font-semibold"
                      }
                    >
                      {value}
                    </span>
                  </div>
                ))}
            </div>
          </div>

          {/* Price & Floor Plan Section */}
          <div className="bg-white shadow-sm mt-4 rounded-lg p-4">
            <h2 className="text-xl font-bold">Price & Floor Plan</h2>

            {/* BHK Buttons */}
            <div className="flex flex-wrap gap-4 text-lg mt-4">
              {[
                ...new Set(
                  projects[0]?.project_properties?.map((item) => item.bhk)
                ),
              ].map((bhk) => (
                <button
                  key={bhk}
                  onClick={() => {
                    setSelectedBHK(bhk);
                    setSelectedFloorPlan(null); // Reset on BHK change
                  }}
                  className={`${selectedBHK === bhk
                    ? "bg-purple-50 text-purple-600"
                    : "bg-gray-100"
                    } border px-4 py-2 rounded-lg`}
                >
                  {bhk} BHK
                  <br />₹{" "}
                  {projects[0]?.project_properties
                    ?.filter((item) => item.bhk === bhk)
                    .map((item) => parseFloat(item.price))
                    .sort((a, b) => a - b)
                    .slice(0, 2)
                    .join(" - ₹")}
                </button>
              ))}
            </div>

            {/* Floor Plan Details */}
            <div className="flex flex-col lg:flex-row mt-4 gap-0">
              {filteredProperties.length > 0 ? (
                <>
                  {/* Area list */}
                  <div className="w-fit lg:w-1/5 pr-1 mr-[1px] space-y-1">
                    {filteredProperties.map((item, idx) => (
                      <p
                        key={idx}
                        onClick={() => setSelectedFloorPlan(item.area)}
                        className={`cursor-pointer ${item.area === selectedFloorPlan
                          ? "text-purple-600 underline"
                          : "text-gray-400"
                          }`}
                      >
                        {item.area} {item.area_in}
                      </p>
                    ))}
                  </div>

                  {/* Image + Price block */}
                  <div className="flex flex-col sm:flex-row gap-6 sm:gap-11 w-full">
                    {/* Image */}
                    <img
                      src={
                        filteredProperties.find(
                          (item) => item.area === selectedFloorPlan
                        )?.image || filteredProperties[0].image
                      }
                      alt="Floor Plan"
                      className="w-full sm:w-1/2 lg:w-96 object-cover rounded-xl cursor-pointer"
                      onClick={() => setIsOpen(true)}
                    />

                    {/* Price and Carpet Area */}
                    <div className="w-full sm:w-1/2 lg:w-96 sm:text-right text-left">
                      <p className="text-gray-400">Price</p>
                      <p className="text-xl font-bold">
                        ₹{" "}
                        {filteredProperties.find(
                          (item) => item.area === selectedFloorPlan
                        )?.price || filteredProperties[0].price}
                      </p>
                      <p className="text-gray-400 mt-4">Carpet Area</p>
                      <p className="font-semibold">
                        {filteredProperties
                          .map((item) => `${item.area} ${item.area_in}`)
                          .join(" / ")}
                      </p>
                    </div>
                  </div>
                </>
              ) : (
                <p className="text-gray-500">
                  No data available for {selectedBHK} BHK
                </p>
              )}
            </div>
          </div>

          {/* Amenities Section */}
          <div className="bg-white shadow-sm mt-4 rounded-lg p-4">
            <h3 className="text-xl font-bold">Amenities</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-lg mt-4">
              {displayedAmenities.map((amenity, index) => (
                // <p key={index} className="flex items-center text-lg">
                //   <PiCricketThin className="text-black text-lg mr-2" />{" "}
                //   {amenity.name}
                // </p>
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
            {amenitiesList.length > 8 && !showAllAmenities && (
              <p
                className="font-bold text-lg text-purple-500 ml-4 mt-2 cursor-pointer"
                onClick={toggleAmenities}
              >
                +{amenitiesList.length - 8} More
              </p>
            )}
          </div>

          {/* Floors, Walls, Ceilings, Counters, Fittings/Fixtures, Door and Window, Electrical, Security System Sections */}
          {[
            "Floors",
            "Walls",
            "Ceilings",
            "Counters",
            "Fittings/Fixtures",
            "Door and Window",
            "Electrical",
            "Security System",
          ].map((section, index) => {
            const validItems = (
              projects[0]?.finishingData[section] || []
            ).filter(([_, value]) => value && value !== "N/A");

            // If no valid items, skip rendering the whole section
            if (validItems.length === 0) return null;

            return (
              <div
                key={index}
                className="bg-white text-lg shadow-sm mt-4 rounded-lg p-4"
              >
                <h3 className="text-xl font-bold">{section}</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-y-2 text-gray-700 mt-4">
                  {validItems.map(([key, value], i) => (
                    <div
                      key={i}
                      className="flex justify-start p-2 border-gray-200"
                    >
                      <span className="text-gray-500 w-1/2">{key}</span>
                      <span className="font-semibold">{value}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}

          {/* Location Section with Map */}
          <div className="bg-white shadow-sm mt-4 rounded-2xl p-4">
            <h2 className="text-xl font-bold text-gray-900">Location</h2>
            <div className="mt-4 overflow-hidden rounded-lg">
              <iframe
                className="w-full h-96 rounded-2xl"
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
                  to={`/projectbuilder/${userDetails?._id}`}
                  onClick={() =>
                    window.scrollTo({ top: 0, behavior: "smooth" })
                  }
                  className="shadow-md rounded-2xl overflow-hidden block no-underline hover:no-underline"
                >
                  <img
                    src={
                      userDetails.profile_image
                        ? userDetails.profile_image
                        : "/image/app.png"
                    }
                    alt="Agent"
                    className="w-16 h-16 rounded-full object-contain"
                  />
                </Link>
                <div className="flex flex-col items-center">
                  <span className="text-lg font-semibold">
                    {userDetails.full_name}
                  </span>
                  <span className="text-sm font-semibold">
                    {userDetails.user_type}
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
        </div>
      </div>

      {/* Other Projects Section Start */}
      <div className="bg-white py-4 rounded-2xl mt-8">
        <div className="flex flex-col md:flex-row items-center justify-between px-4">
          <div className="flex flex-col">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-800">
              View other Projects
            </h2>
            <p className="text-gray-500 text-base">
              Go from browsing to buying
            </p>
          </div>

          <div className="flex items-center gap-3 mt-4 md:mt-0">
            <button
              className="bg-white text-purple-700 border-2 border-purple-700 py-2 px-4 sm:px-6 text-sm rounded-lg"
              onClick={handleViewAll}
            >
              View All Projects
            </button>

            <button
              className="bg-white text-gray-700 rounded-full text-lg sm:text-2xl font-semibold p-2 shadow-md hover:shadow-lg"
              onClick={() => sliderRef.current.slickPrev()}
            >
              <GoArrowLeft className="text-black text-3xl" />
            </button>

            <button
              className="bg-white text-gray-700 rounded-full text-lg sm:text-2xl font-semibold p-2 shadow-md hover:shadow-lg "
              onClick={() => sliderRef.current.slickNext()}
            >
              <GoArrowRight className="text-black text-3xl" />
            </button>
          </div>
        </div>

        <Slider ref={sliderRef} {...settings} className="mx-auto mt-4">
          {projectList
            .filter(
              (project) =>
                project?.cover_image &&
                project?.project_name &&
                project?.average_project_price
            )
            .map((project, index) => (
              <div
                key={index}
                className="px-4 cursor-pointer"
                onClick={() => history.push(`/projectdetail/${project._id}`)}
              >
                <div className="max-w-[500px] w-full bg-white rounded-3xl">
                  <div className="relative">
                    <img
                      src={project.cover_image}
                      alt={project.project_name}
                      className="w-full h-64 md:h-96 object-cover rounded-3xl"
                    />

                    <div className="absolute left-1/2 transform -translate-x-1/2 bottom-0 w-80 h-24 bg-gray-800/60 backdrop-blur-md flex flex-col justify-end p-4 rounded-t-3xl">
                      <div className="absolute -top-7 left-1/2 transform -translate-x-1/2 bg-white border-2 border-gray-200 w-14 h-14 rounded-full flex justify-center items-center shadow-lg overflow-hidden">
                        <img
                          src={project.logo}
                          alt="Project Logo"
                          className="w-full h-full object-cover"
                        />
                      </div>

                      <h3 className="text-center text-white text-xl font-semibold">
                        {project.project_name}
                      </h3>
                    </div>
                  </div>

                  <div className="px-4">
                    <div className="bg-white shadow-sm p-3 text-center rounded-b-3xl">
                      <p className="text-lg sm:text-base text-gray-500">
                        {project.project_description || "No description"}
                      </p>
                      <h4 className="text-lg sm:text-md font-bold text-gray-800 mt-2">
                        {project.average_project_price}
                      </h4>
                    </div>
                  </div>
                </div>
              </div>
            ))}
        </Slider>
      </div>
      {/* Other Projects Section End */}
    </div>
  );
};

export default ProjectDetail;
