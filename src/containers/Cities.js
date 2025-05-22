// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import { useHistory } from "react-router-dom";
// import Slider from "react-slick"; // Import Slider component

// const Cities = () => {
//   const [citiesData, setCitiesData] = useState([]);
//   const user_id = sessionStorage.getItem("AccessToken");
//   const history = useHistory();

//   useEffect(() => {
//     const fetchCitywisePropertyCount = async () => {
//       try {
//         const res = await axios.get(
//           `${process.env.REACT_APP_API_URL}/cust_api/get_citywise_property_count`
//         );

//         // Check if response data is a valid array
//         const data = Array.isArray(res.data?.data) ? res.data.data : [];

//         // If empty, set default city data with count = 0
//         if (data.length === 0) {
//           setCitiesData([
//             { city: "Default City", count: 0 }  // Replace with your fallback city name
//           ]);
//         } else {
//           setCitiesData(data);
//         }

//       } catch (error) {
//         console.error("Error fetching city-wise property count:", error);

//         // On error, also optionally set default fallback data
//         setCitiesData([
//           { city: "Default City", count: 0 }
//         ]);
//       }
//     };

//     fetchCitywisePropertyCount();
//   }, []);

//   const handleCityClick = async (cityName) => {
//     try {
//       const res = await axios.post(
//         `${process.env.REACT_APP_API_URL}/cust_api/search_location`,
//         {
//           user_id: user_id,
//           city_name: cityName,
//         }
//       );

//       const properties = res.data.data;

//       history.push({
//         pathname: "/citywiseproperties",
//         search: `?city_name=${encodeURIComponent(cityName)}`,
//         state: { properties },
//       });
//     } catch (error) {
//       console.error("Error searching city location:", error);
//     }
//   };

//   const cities = [
//     { name: "Mumbai", imageUrl: "/image/mumbai.jpg", properties: "" },
//     { name: "Delhi", imageUrl: "/image/delhi.jpg", properties: "" },
//     { name: "Bangalore", imageUrl: "/image/banglore.jpg", properties: "" },
//     { name: "Chennai", imageUrl: "/image/chennai.jpg", properties: "" },
//     { name: "Hyderabad", imageUrl: "/image/hyderabad.jpg", properties: ""},
//     { name: "Kolkata", imageUrl: "/image/kolkatta.jpg", properties: "" },
//     { name: "Pune", imageUrl: "/image/pune.jpg", properties: "" },
//     { name: "Ahmedabad", imageUrl: "/image/ahemdabad.jpg", properties: ""},
//   ];

// const updatedCities = cities.map((city) => {
//   const cityData = citiesData.find(
//     (apiCity) => apiCity.city_name === city.name
//   );
//   return {
//     ...city,
//     properties: cityData ? `${cityData.property_count}+` : city.properties,
//   };
// });

//   // Slick slider settings
//   const sliderSettings = {
//     dots: true,
//     infinite: true,
//     speed: 500,
//     slidesToShow: 1,
//     slidesToScroll: 1,
//     responsive: [
//       {
//         breakpoint: 1024,
//         settings: {
//           slidesToShow: 1,
//           slidesToScroll: 1,
//         },
//       },
//       {
//         breakpoint: 600,
//         settings: {
//           slidesToShow: 1,
//           slidesToScroll: 1,
//           arrows: false,
//         },
//       },
//     ],
//   };

//   return (
//     <section className="py-8 px-10 lg:max-w-full mx-auto px-10 bg-white pt-20 ">
//       <div className="rounded-2xl bg-slate-100 p-6 ">
//         <h1 className="text-2xl lg:text-3xl  text-gray-800  font-bold">
//           Explore Real Estate in Popular Indian Cities
//         </h1>
//         <p className="text-gray-500 pb-3">Go from browsing to buying</p>

//         {/* Slider for mobile view */}
//         <div className="block lg:hidden">
//           <Slider {...sliderSettings}>
//             {updatedCities.map((city, index) => (
//               <div
//                 key={index}
//                 className="flex flex-col items-center bg-white  rounded-lg p-4 cursor-pointer hover:shadow-lg transition-shadow"
//                 onClick={() => handleCityClick(city.name)}
//               >
//                 {/* Image taking full width and height at the top */}
//                 <div className="w-full h-40 overflow-hidden mb-4">
//                   <img
//                     src={city.imageUrl}
//                     alt={city.name}
//                     className="w-full h-full object-cover rounded-t-lg"
//                   />
//                 </div>
//                 <div className="text-center">
//                   <h3 className="text-lg font-semibold text-gray-800">
//                     {city.name}
//                   </h3>
//                   <p className="text-gray-600 text-sm">
//                     {city.properties} properties
//                   </p>
//                 </div>
//               </div>
//             ))}
//           </Slider>
//         </div>

//         {/* Grid layout for larger screens */}
//         <div className="hidden lg:grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 ">
//           {updatedCities.map((city, index) => (
//             <div
//               key={index}
//               className="flex items-center bg-white  rounded-2xl p-3 cursor-pointer hover:shadow-lg transition-shadow"
//               onClick={() => handleCityClick(city.name)}
//             >
//               <div className="w-36 h-28 flex-shrink-0">
//                 <img
//                   src={city.imageUrl}
//                   alt={city.name}
//                   className="w-full h-full object-cover rounded-xl"
//                 />
//               </div>
//               <div className="ml-4 justify-center items-center">
//                 <h3 className="text-xl text-gray-800 mb-0">{city.name}</h3>
//                 <p className="text-gray-600 text-sm">
//                   {city.properties} properties
//                 </p>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Cities;


import React, { useState, useEffect } from "react";
import { useHistory } from "react-router-dom";
import Slider from "react-slick";
import axios from "axios";

const Cities = ({ data }) => {
  const [citiesData, setCitiesData] = useState([]);
  const user_id = sessionStorage.getItem("AccessToken");
  const history = useHistory();

  useEffect(() => {
    console.log("Received city data from API:", data);
    if (Array.isArray(data.data) && data.data.length > 0) {
      setCitiesData(data.data);
    } else {
      setCitiesData([{ city_name: "Default City", property_count: 0 }]);
    }
  }, [data]);

  // Helper: normalize city names for case-insensitive matching
  const normalizeName = (name) => name?.toString().trim().toLowerCase();

  // Map your hardcoded cities and merge property counts from API data
  const cities = [
    { name: "Mumbai", imageUrl: "/image/mumbai.jpg", properties: "0" },
    { name: "Delhi", imageUrl: "/image/delhi.jpg", properties: "0" },
    { name: "Bangalore", imageUrl: "/image/banglore.jpg", properties: "0" },
    { name: "Chennai", imageUrl: "/image/chennai.jpg", properties: "0" },
    { name: "Hyderabad", imageUrl: "/image/hyderabad.jpg", properties: "0" },
    { name: "Kolkata", imageUrl: "/image/kolkatta.jpg", properties: "0" },
    { name: "Pune", imageUrl: "/image/pune.jpg", properties: "0" },
    { name: "Ahmedabad", imageUrl: "/image/ahemdabad.jpg", properties: "0" },
  ];

  const updatedCities = cities.map((city) => {
    const cityData = citiesData.find(
      (apiCity) => apiCity.city_name === city.name
    );
    return {
      ...city,
      properties: cityData ? `${cityData.property_count}+` : city.properties,
    };
  });

  const handleCityClick = async (cityName) => {
    try {
      const res = await axios.post(
        `${process.env.REACT_APP_API_URL}/cust_api/search_location`,
        {
          user_id: user_id,
          city_name: cityName,
        }
      );

      const properties = res.data.data;

      history.push({
        pathname: "/citywiseproperties",
        search: `?city_name=${encodeURIComponent(cityName)}`,
        state: { properties },
      });
    } catch (error) {
      console.error("Error searching city location:", error);
    }
  };

  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 1024,
        settings: { slidesToShow: 1, slidesToScroll: 1 },
      },
      {
        breakpoint: 600,
        settings: { slidesToShow: 1, slidesToScroll: 1, arrows: false },
      },
    ],
  };

  return (
    <section className="py-8 lg:max-w-full mx-auto px-10 bg-white pt-20">
      <div className="rounded-2xl bg-slate-100 p-6">
        <h1 className="text-2xl lg:text-3xl text-gray-800 font-bold">
          Explore Real Estate in Popular Indian Cities
        </h1>
        <p className="text-gray-500 pb-3">Go from browsing to buying</p>

        {/* Mobile Slider */}
        <div className="block lg:hidden">
          <Slider {...sliderSettings}>
            {updatedCities.map((city, index) => (
              <div
                key={index}
                className="flex flex-col items-center bg-white rounded-lg p-4 cursor-pointer hover:shadow-lg transition-shadow"
                onClick={() => handleCityClick(city.name)}
              >
                <div className="w-full h-40 overflow-hidden mb-4">
                  <img
                    src={city.imageUrl}
                    alt={city.name}
                    className="w-full h-full object-cover rounded-t-lg"
                  />
                </div>
                <div className="text-center">
                  <h3 className="text-lg font-semibold text-gray-800">
                    {city.name}
                  </h3>
                  <p className="text-gray-600 text-sm">
                    {city.properties} properties
                  </p>
                </div>
              </div>
            ))}
          </Slider>
        </div>

        {/* Desktop Grid */}
        <div className="hidden lg:grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {updatedCities.map((city, index) => (
            <div
              key={index}
              className="flex items-center bg-white rounded-2xl p-3 cursor-pointer hover:shadow-lg transition-shadow"
              onClick={() => handleCityClick(city.name)}
            >
              <div className="w-36 h-28 flex-shrink-0">
                <img
                  src={city.imageUrl}
                  alt={city.name}
                  className="w-full h-full object-cover rounded-xl"
                />
              </div>
              <div className="ml-4">
                <h3 className="text-xl text-gray-800 mb-0">{city.name}</h3>
                <p className="text-gray-600 text-sm">
                  {city.properties} properties
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Cities;
