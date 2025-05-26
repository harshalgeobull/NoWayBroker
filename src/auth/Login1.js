import React, { useState } from "react";
import { FaTimes } from "react-icons/fa";
import { IoCloseCircleOutline } from "react-icons/io5";
import { Link, useLocation } from "react-router-dom";
import { useHistory } from "react-router-dom";
import OtpVerification_Login from "./OtpVerification_Login";
import axios from "axios";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";



const Login1 = ({ onClose, isOpen, onSwitchToSignUp, onLoginSuccess }) => {
  const [mobile, setMobile] = useState("");
  const [countryCode, setCountryCode] = useState("+91");
  const history = useHistory();
  const [showOtpModal, setShowOtpModal] = useState(false); 

  if (!isOpen) return null;

  const handleLogin = async () => {
    if (!mobile || mobile.trim() === "") {
      toast.error("Please enter your mobile number");
      return;
    }

    
    try {
      const response = await axios.post(`${process.env.REACT_APP_API_URL}/cust_api/generate-login-otp`, {
        mobile_number: mobile,
        country_code: countryCode,
      });
  
      const data = response.data;
  
      if (response.status === 200 && data.status === 1) {
        toast.success("OTP sent successfully!");
        setShowOtpModal(true);
      } else {
        toast.error(data.message || "Failed to send OTP");
      }
    } catch (error) {
      toast.error("Something went wrong. Please try again.");
      console.error("Login OTP Error:", error);
    }
  };


  return (
  <>
    {showOtpModal ? (
      <OtpVerification_Login
        mobileNumber={mobile}
        countryCode={countryCode}
        fullName={""}
        userType={"customer"}
        onClose={() => {
          setShowOtpModal(false);
          onClose();
        }}
        
        onSwitchToLogIn={() => {
          setShowOtpModal(false);
        }}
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

        {/* Login Title */}
        <h2 className="text-center text-2xl font-semibold text-gray-900 mb-4">Login</h2>

        {/* Input Fields - Dropdown & Input Separated */}
        <div className="flex gap-2 mb-4">
          {/* Country Code Dropdown */}
          <div className="w-1/3">
            <select className="w-full p-3 border border-gray-300 rounded-lg text-gray-700 bg-white focus:outline-none"
             value={countryCode}
             onChange={(e) => setCountryCode(e.target.value)}
            >
              <option>IN +91</option>
              <option>US +1</option>
              <option>UK +44</option>
            </select>
          </div>

          {/* Mobile Number Input */}
          <input
            type="text"
            placeholder="Mobile Number"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            className="w-2/3 p-3 border border-gray-300 rounded-lg text-gray-700 bg-white focus:outline-none"
          />
        </div>

        {/* Login Button */}
        <button
          onClick={handleLogin} // Call function on click
          className="w-full bg-purple-600 text-white py-3 rounded-lg text-lg font-medium hover:bg-purple-700 transition"
        >
          Login
        </button>

        {/* Signup Link */}
        {/* <Link to="/signup1" className="no-underline"> */}
        <p className="text-center text-gray-500 text-sm mt-4">
          Don't have an account?{" "}
          <button onClick={onSwitchToSignUp} className="text-purple-600 font-semibold hover:underline">
            Sign Up
          </button>
        </p>
        {/* </Link> */}
      </div>
    </div>
     )}
  </> 
  );
};

export default Login1;
