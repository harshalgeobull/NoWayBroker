import React, { useState } from "react";
import { FaTimes } from "react-icons/fa";
import { IoCloseCircleOutline } from "react-icons/io5";
import OtpVerification from "./OtpVerification";
import axios from "axios";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useHistory } from "react-router-dom";

const SignUp1 = ({ onClose, isOpen }) => {
  const [userType, setUserType] = useState("buyer");
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [countryCode, setCountryCode] = useState("+91");
  const [agreed, setAgreed] = useState(false);
  const [showOtpModal, setShowOtpModal] = useState(false);
  const history = useHistory();

  if (!isOpen) return null;

  const handleSignUp = async () => {

    if (userType === "") {
      toast.error("User Type required");
      return;
    }

    // Validate name
    if (!name || name.trim() === "") {
      toast.error("User Name required");
      return;
    }

    // Validate mobile number
    if (!mobile || mobile.trim() === "") {
      toast.error("Mobile Numbers required");
      return;
    }

    try {
      const response = await axios.post(`${process.env.REACT_APP_API_URL}/cust_api/generate-otp`, {
        mobile_number: mobile,
        country_code: countryCode,
      });

      if (response.status === 200) {
        toast.success("Generate Otp Successful...");
        setShowOtpModal(true);
      }
    } catch (error) {
      toast.error("Error generating OTP. Please try again.");
    }
  };

  const goToPrivacyPolicy = () => {
    history.push("/privacy-policy");
    onClose();
  };


  return (
    <>
      {showOtpModal ? (
        <OtpVerification
          mobileNumber={mobile}
          countryCode={countryCode}
          fullName={name}
          userType={userType}
          onClose={onClose}
        />
      ) : (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 px-4 z-50">
          <div className="bg-white rounded-2xl shadow-lg p-4 md:p-8 w-full max-w-sm">
            {/* Close Button */}
            <div className="flex justify-end">
              <button onClick={onClose} className="text-black hover:text-black">
                <IoCloseCircleOutline size={20} />
              </button>
            </div>

            {/* Sign Up Title */}
            <h2 className="text-center text-2xl font-semibold text-gray-900 mb-4">Sign Up</h2>

            {/* User Type Selection */}
            <p className="text-gray-700 mb-2">I am</p>
            <div className="flex space-x-4 mb-4">
              {["Buyer/Owner", "Agent", "Builder"].map((type, index) => (
                <label key={index} className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="radio"
                    name="userType"
                    value={type === "Buyer/Owner" ? "Owner" : type}
                    checked={userType === (type === "Buyer/Owner" ? "Owner" : type)}
                    onChange={() => setUserType(type === "Buyer/Owner" ? "Owner" : type)}
                    className="accent-purple-600"
                  />
                  <span className="text-gray-700">{type}</span>
                </label>
              ))}
            </div>

            {/* Name Input */}
            <input
              type="text"
              placeholder="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full p-3 mb-4 border border-gray-300 rounded-lg text-gray-700 bg-white focus:outline-none"
            />

            {/* Phone Input - Dropdown & Input */}
            <div className="flex gap-2 mb-4">
              <select className="w-1/3 p-3 border border-gray-300 rounded-lg text-gray-700 bg-white focus:outline-none"
                value={countryCode}
                onChange={(e) => setCountryCode(e.target.value)}>
                <option value="+91">IN +91</option>
                <option value="+1">US +1</option>
                <option value="+44">UK +44</option>
                <option value="+61">AU +61</option>       
                <option value="+81">JP +81</option>       
                <option value="+49">DE +49</option>       
                <option value="+971">AE +971</option>  
                <option value="+7">RU +7</option>         
                <option value="+27">ZA +27</option>     

              </select>
              <input
                type="text"
                placeholder="Mobile Number"
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
                className="w-2/3 p-3 border border-gray-300 rounded-lg text-gray-700 bg-white focus:outline-none"
              />
            </div>

            {/* Terms & Conditions Checkbox */}
            <label className="flex items-center space-x-2 text-gray-600 text-sm mb-4 cursor-pointer">
              <input
                type="checkbox"
                checked={agreed}
                onChange={() => setAgreed(!agreed)}
                className="accent-purple-600"
              />
              <span>
                I agree to{" "}
                <span
                  onClick={goToPrivacyPolicy}
                  className="text-purple-600 font-medium cursor-pointer hover:underline">
                  Houzza T&C Privacy Policy
                </span>
              </span>
            </label>

            {/* Sign-Up Button */}
            <button
              className="w-full bg-purple-600 text-white py-3 rounded-lg text-lg font-medium hover:bg-purple-700 transition"
              disabled={!agreed}
              onClick={handleSignUp}
            >
              Sign Up
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default SignUp1;
