import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import axios from "axios";
import { MdOutlineNavigateBefore, MdOutlineNavigateNext } from "react-icons/md";


const OfferDetail = () => {
  const location = useLocation();
  const offer = location.state?.offer || JSON.parse(localStorage.getItem("lastOffer") || "{}");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);


  return (
    <div className="bg-white py-4 ml-10 mr-10 rounded-2xl">
      <div className="flex items-center justify-between px-2">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-800">Offer Property Details</h2>
      </div>

      {/* Offers Details */}
      <div className="grid grid-cols-1 gap-6 pt-6 px-2">
        {offer && (
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <Link
              to={{ pathname: `/Propertydetails/${offer.property_id}` }}
              key={offer._id}
              className="w-full no-underline hover:no-underline"
            >
              <img
                src={
                  offer.property_data?.cover_image
                    ? `${process.env.REACT_APP_API_URL}${offer.property_data.cover_image}`
                    : "/image/property-search.jpg"
                }
                alt="Offer Property Cover Image"
                className="w-full h-72 object-cover"
              />
            </Link>
            <div className="p-4">
              <h3 className="text-xl font-semibold text-gray-800">
                {offer.property_data?.property_name || "Property Name"}
              </h3>
              <p className="text-gray-600 text-sm">
                {offer.property_data?.property_description || "Property Description"}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default OfferDetail;