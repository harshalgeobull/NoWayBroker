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




const Home = () => {
     const [cityName, setCityName] = useState("");

    useEffect(() => {
      if ("geolocation" in navigator) {
        navigator.geolocation.getCurrentPosition(
          async (position) => {
            const { latitude, longitude } = position.coords;

            // Save location to sessionStorage
            sessionStorage.setItem(
              "userLocation",
              JSON.stringify({ latitude, longitude })
            );

            try {
              // Reverse Geocoding API request
              const response = await axios.get(
                `https://maps.googleapis.com/maps/api/geocode/json?latlng=${latitude},${longitude}&key=AIzaSyCY4i1-nQFNVTSYetMw7aofzBRwGvCH_Ms`
              );

              if (response.data.status === "OK") {
                // Extract city name from the response
                const addressComponents =
                  response.data.results[0].address_components;
                const city = addressComponents.find((component) =>
                  component.types.includes("locality")
                );

                if (city) {
                  setCityName(city.long_name); // Set only city name
                  sessionStorage.setItem("cityName", city.long_name); // Save city name in session storage
                }
              }
            } catch (error) {
              console.error("Error fetching city name:", error);
            }
          },
          (error) => {
            console.error("Error accessing location:", error);
          }
        );
      } else {
        console.log("Geolocation is not supported by this browser.");
      }
    }, []);

    return (
      <>
        <Helmet>
          <title>Real Estate - Home</title>
          <meta name="description" content="sign up page" />
        </Helmet>

        <section className="">
          <Search />
          <Cities />
          <OffersForYou/>
          <Spotlight />
          <RecommendedProperties />
          <Shots />
          <ManyMore />
          <Adviser />
          <ExploreServices />
          {/* <BHK_MIND /> */}
          {/* <Post_Property /> */}
        </section>
      </>
    );
};

export default Home;


