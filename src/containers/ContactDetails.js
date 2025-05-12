import React from "react";
import { IoCloseCircleOutline } from "react-icons/io5";

const ContactDetails = ({ fullName, mobile, onClose, onContinue }) => {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 px-4 z-50">
      <div className="bg-white rounded-2xl shadow-lg p-4 md:p-8 w-full max-w-sm">
        {/* Close Button */}
        <div className="flex justify-end">
          <button onClick={onClose} className="text-black hover:text-black">
            <IoCloseCircleOutline size={20} />
          </button>
        </div>

        {/* Title */}
        <h2 className="text-center text-2xl font-semibold text-gray-900 mb-4">
          Contact Details
        </h2>

        {/* Input Fields */}
        <div className="flex flex-col gap-4 mb-4">
          {/* Full Name (Read-only) */}
          <input
            type="text"
            value={fullName}
            readOnly
            className="w-full p-3 border border-gray-300 rounded-lg text-gray-700 bg-gray-100 focus:outline-none"
          />

          {/* Mobile Number (Read-only) */}
          <input
            type="text"
            value={mobile}
            readOnly
            className="w-full p-3 border border-gray-300 rounded-lg text-gray-700 bg-gray-100 focus:outline-none"
          />
        </div>

        {/* Continue Button */}
        {/* <button
          onClick={onContinue}
          className="w-full bg-purple-600 text-white py-3 rounded-lg text-lg font-medium hover:bg-purple-700 transition"
        >
          Continue
        </button> */}
      </div>
    </div>
  );
};

export default ContactDetails;
