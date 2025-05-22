// import React, { useState, useEffect } from "react";
// import { Helmet } from "react-helmet";
// import RecommendedProperties from "../containers/RecommendedProperties";
// import OffersForYou from "../containers/OffersForYou";
// import Spotlight from "../containers/Spotlight";
// import Adviser from "./Adviser";
// import Cities from "./Cities";
// import ManyMore from "./ManyMore";
// import Search from "../containers/Search";
// import ExploreServices from "../containers/ExploreServices";
// import Shots from "../containers/Shots";
// import axios from "axios";
// import ShareModal from "../containers/ShareModal";

// const Home = () => {
//   const [cityName, setCityName] = useState("");
//   const [showShareModal, setShowShareModal] = useState(false);
//   const [currentShareUrl, setCurrentShareUrl] = useState("");

//   useEffect(() => {
//     if ("geolocation" in navigator) {
//       navigator.geolocation.getCurrentPosition(
//         async (position) => {
//           const { latitude, longitude } = position.coords;

//           // Save location to sessionStorage
//           sessionStorage.setItem(
//             "userLocation",
//             JSON.stringify({ latitude, longitude })
//           );

//           try {
//             // Reverse Geocoding API request
//             const response = await axios.get(
//               `https://maps.googleapis.com/maps/api/geocode/json?latlng=${latitude},${longitude}&key=AIzaSyCY4i1-nQFNVTSYetMw7aofzBRwGvCH_Ms`
//             );

//             if (response.data.status === "OK") {
//               // Extract city name from the response
//               const addressComponents =
//                 response.data.results[0].address_components;
//               const city = addressComponents.find((component) =>
//                 component.types.includes("locality")
//               );

//               if (city) {
//                 setCityName(city.long_name); // Set only city name
//                 sessionStorage.setItem("cityName", city.long_name); // Save city name in session storage
//               }
//             }
//           } catch (error) {
//             console.error("Error fetching city name:", error);
//           }
//         },
//         (error) => {
//           console.error("Error accessing location:", error);
//         }
//       );
//     } else {
//       console.log("Geolocation is not supported by this browser.");
//     }
//   }, []);

//   //   const [currentShareUrl, setCurrentShareUrl] = useState("");
//   // const [showShareModal, setShowShareModal] = useState(false);

//   const openRecommendedShareModal = (propertyId) => {
//     const baseUrl = window.location.origin;
//     const fullUrl = `${baseUrl}/propertydetails/${propertyId}`;
//     setCurrentShareUrl(fullUrl);
//     setShowShareModal(true);
//   };

//   const closeShareModal = () => {
//     setShowShareModal(false);
//   };

//   const copyLink = () => {
//     navigator.clipboard.writeText(currentShareUrl);
//     alert("Link copied: " + currentShareUrl);
//   };

//   return (
//     <>
//       <Helmet>
//         <title>Real Estate - Home</title>
//         <meta name="description" content="sign up page" />
//       </Helmet>

//       <section className="">
//         <Search />

//         <div className="w-full mx-auto px-2 space-y-6 md:max-w-[97%]">
//           <Cities />
//           <OffersForYou />
//           <Spotlight />
//           <RecommendedProperties  openRecommendedShareModal={openRecommendedShareModal} closeShareModal={closeShareModal} copyLink={copyLink} currentShareUrl={currentShareUrl} />
//           <Shots />
//           <ManyMore openRecommendedShareModal={openRecommendedShareModal} closeShareModal={closeShareModal} copyLink={copyLink} currentShareUrl={currentShareUrl}/>
//           <Adviser />
//           <ExploreServices />
//           {/* <BHK_MIND /> */}
//           {/* <Post_Property /> */}
//         </div>
//           {showShareModal && (
//             <ShareModal
//               currentShareUrl={currentShareUrl}
//               closeShareModal={closeShareModal}
//               copyLink={copyLink}
//             />
//           )}


//       </section>
//     </>
//   );
// };

// export default Home;


import React, { useState, useEffect } from "react";
import { Helmet } from "react-helmet";
import RecommendedProperties from "../containers/RecommendedProperties";
import OffersForYou from "../containers/OffersForYou";
import Spotlight from "../containers/Spotlight";
import Adviser from "./Adviser";
import Cities from "./Cities";
import ManyMore from "./ManyMore";
import Search from "../containers/Search";
import ExploreServices from "../containers/ExploreServices";
import Shots from "../containers/Shots";
import axios from "axios";
import ShareModal from "../containers/ShareModal";

const Home = () => {
  const [cityName, setCityName] = useState("");
  const [showShareModal, setShowShareModal] = useState(false);
  const [currentShareUrl, setCurrentShareUrl] = useState("");
  const userId = sessionStorage.getItem('accessToken')

  // State to hold API response data
  const [homeData, setHomeData] = useState({
    recommendedProperties: [],
    offersForYou: [],
    spotlight: [],
    manyMore: [],
    cities: [],
    adviser: {},
  });

  // Get city from geolocation on mount
  useEffect(() => {
    const fetchCityName = async (latitude, longitude) => {
      try {
        const response = await axios.get(
          `https://maps.googleapis.com/maps/api/geocode/json?latlng=${latitude},${longitude}&key=AIzaSyCY4i1-nQFNVTSYetMw7aofzBRwGvCH_Ms`
        );

        if (response.data.status === "OK") {
          const addressComponents = response.data.results[0].address_components;

          // Try to find city from multiple possible fields
          const cityComponent = addressComponents.find((component) =>
            component.types.includes("locality") ||
            component.types.includes("postal_town") ||
            component.types.includes("administrative_area_level_2")
          );

          if (cityComponent) {
            const cityName = cityComponent.long_name;
            setCityName(cityName);
            sessionStorage.setItem("cityName", cityName);
          } else {
            console.warn("City not found, using default.");
            setCityName("Mumbai"); // Fallback city
            sessionStorage.setItem("cityName", "Mumbai");
          }
        } else {
          console.warn("Reverse geocoding failed, using default.");
          setCityName("Mumbai");
          sessionStorage.setItem("cityName", "Mumbai");
        }
      } catch (error) {
        console.error("Geocoding error, using default:", error);
        setCityName("Mumbai");
        sessionStorage.setItem("cityName", "Mumbai");
      }
    };

    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          sessionStorage.setItem("userLocation", JSON.stringify({ latitude, longitude }));
          fetchCityName(latitude, longitude);
        },
        (error) => {
          console.error("Location access denied, using default city:", error.message);
          setCityName("Mumbai");
          sessionStorage.setItem("cityName", "Mumbai");
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 0,
        }
      );
    } else {
      console.log("Geolocation not supported, using default city.");
      setCityName("Mumbai");
      sessionStorage.setItem("cityName", "Mumbai");
    }
  }, []);

  // Fetch home data when cityName is set
  useEffect(() => {
    if (!cityName) return;

    const fetchHomeData = async () => {
      try {
        const formData = new FormData();
        formData.append("user_id", userId);
        formData.append("city_name", cityName);

        const response = await axios.post(
          `${process.env.REACT_APP_API_URL}/cust_api/get_home_data`,
          formData,
          {
            headers: {
              "Content-Type": "multipart/form-data",
            },
          }
        );

        if (response.data) {
          setHomeData({
            recommendedProperties: response.data.featured_properties || [],
            offersForYou: response.data.offers || [],
            spotlight: response.data.projects || [],
            manyMore: response.data.recommended_properties || [],
            cities: response.data.city_property_count || [],
            adviser: response.data.user_type_property_count || {},
          });
        }
      } catch (error) {
        console.error("Error fetching home data:", error);
      }
    };

    fetchHomeData();
  }, [cityName]);

  const openRecommendedShareModal = (propertyId) => {
    const baseUrl = window.location.origin;
    const fullUrl = `${baseUrl}/propertydetails/${propertyId}`;
    setCurrentShareUrl(fullUrl);
    setShowShareModal(true);
  };

  const closeShareModal = () => {
    setShowShareModal(false);
  };

  const copyLink = () => {
    navigator.clipboard.writeText(currentShareUrl);
    alert("Link copied: " + currentShareUrl);
  };

  return (
    <>
      <Helmet>
        <title>Real Estate - Home</title>
        <meta name="description" content="sign up page" />
      </Helmet>

      <section className="">
        <Search />

        <div className="w-full mx-auto px-2 space-y-6 md:max-w-[97%]">
          <Cities data={homeData?.cities || []} />
          <OffersForYou data={homeData.offersForYou} />
          <Spotlight data={homeData.spotlight} />
          <RecommendedProperties
            data={homeData.recommendedProperties}
            openRecommendedShareModal={openRecommendedShareModal}
            closeShareModal={closeShareModal}
            copyLink={copyLink}
            currentShareUrl={currentShareUrl}
          />
          <Shots />
          <ManyMore
            data={homeData.manyMore}
            openRecommendedShareModal={openRecommendedShareModal}
            closeShareModal={closeShareModal}
            copyLink={copyLink}
            currentShareUrl={currentShareUrl}
          />
          <Adviser data={homeData.adviser} />
          <ExploreServices />
        </div>

        {showShareModal && (
          <ShareModal
            currentShareUrl={currentShareUrl}
            closeShareModal={closeShareModal}
            copyLink={copyLink}
          />
        )}
      </section>
    </>
  );
};

export default Home;
