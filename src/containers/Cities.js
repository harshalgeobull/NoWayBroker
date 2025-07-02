import React, { useState, useEffect, useMemo, useCallback } from "react";
import { useHistory } from "react-router-dom";
import Slider from "react-slick";

const Cities = React.memo(({ data }) => {
  const [citiesData, setCitiesData] = useState([]);
  const history = useHistory();

  useEffect(() => {
    if (Array.isArray(data.data) && data.data.length > 0) {
      setCitiesData(data.data);
    } else {
      setCitiesData([{ city_name: "Default City", property_count: 0 }]);
    }
  }, [data]);

  const cities = useMemo(() => [
    { name: "Mumbai", imageUrl: "/image/mumbai.jpg", properties: "0" },
    { name: "Delhi", imageUrl: "/image/delhi.jpg", properties: "0" },
    { name: "Bangalore", imageUrl: "/image/banglore.jpg", properties: "0" },
    { name: "Chennai", imageUrl: "/image/chennai.jpg", properties: "0" },
    { name: "Hyderabad", imageUrl: "/image/hyderabad.jpg", properties: "0" },
    { name: "Kolkata", imageUrl: "/image/kolkatta.jpg", properties: "0" },
    { name: "Pune", imageUrl: "/image/pune.jpg", properties: "0" },
    { name: "Ahmedabad", imageUrl: "/image/ahemdabad.jpg", properties: "0" },
  ], []);

  const updatedCities = useMemo(() => {
    return cities.map((city) => {
      const cityData = citiesData.find(
        (apiCity) => apiCity.city_name === city.name
      );
      return {
        ...city,
        properties: cityData ? `${cityData.property_count}+` : city.properties,
      };
    });
  }, [cities, citiesData]);

  const handleCityClick = useCallback((cityName) => {
    history.push({
      pathname: `/citywiseproperties/${encodeURIComponent(cityName)}`
    });
  }, [history]);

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

        {/* Desktop Grid */}
        <div className="lg:grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {updatedCities.map((city) => (
            <div
              key={city.name}
              className="flex items-center bg-white rounded-2xl p-3 cursor-pointer hover:shadow-lg transition-shadow"
              onClick={() => handleCityClick(city.name)}
            >
              <div className="w-36 h-28 flex-shrink-0">
                <img
                  src={city.imageUrl}
                  alt={city.name}
                  className="w-full h-full object-cover rounded-xl"
                  loading="lazy"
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

        {/* Mobile Slider */}
        {/* <div className="block lg:hidden">
          <Slider {...sliderSettings}>
            {updatedCities.map((city) => (
              <div
                key={city.name}
                className="flex flex-col items-center bg-white rounded-lg p-4 cursor-pointer hover:shadow-lg transition-shadow"
                onClick={() => handleCityClick(city.name)}
              >
                <div className="w-full h-40 overflow-hidden mb-4">
                  <img
                    src={city.imageUrl}
                    alt={city.name}
                    className="w-full h-full object-cover rounded-t-lg"
                    loading="lazy"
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
        </div> */}
      </div>
    </section>
  );
});

export default Cities;
