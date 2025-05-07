import React, { useState, useEffect, useRef } from "react";
import { IoCloseCircleOutline } from "react-icons/io5";
import axios from "axios";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const OtpVerification = ({ mobileNumber, countryCode, fullName, userType, onClose }) => {
  const [otp, setOtp] = useState(["", "", "", ""]);
  const [timer, setTimer] = useState(30);
  const [isError, setIsError] = useState(false);
  const inputRefs = useRef([]);

  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => setTimer((prev) => prev - 1), 1000);
      return () => clearInterval(interval);
    }
  }, [timer]);

  const handleChange = (index, value) => {
    if (/^\d?$/.test(value)) {
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);

      if (value && index < otp.length - 1) {
        inputRefs.current[index + 1]?.focus();
      }
    }
  };

  const handleResendOtp = async () => {
    setTimer(30);
    setOtp(["", "", "", ""]);
    setIsError(false);
  
    try {
        const response = await fetch(`${process.env.REACT_APP_API_URL}/cust_api/generate-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mobile_number: mobileNumber,
          country_code: countryCode,
        }),
      });
  
      const data = await response.json();
  
      if (response.ok && data.status === 1) {
        toast.success("New OTP sent successfully!");
      } else {
        toast.error(data.message || "Failed to resend OTP.");
      }
    } catch (err) {
      toast.error("Something went wrong while resending OTP.");
    }
  };

  const handleVerify = async () => {
    try {
      const enteredOtp = otp.join("");
      const verifyResponse = await axios.post(`${process.env.REACT_APP_API_URL}/cust_api/verify-otp`, {
        country_code: countryCode,
        mobile_number: mobileNumber,
        otp: enteredOtp
      });

      if (verifyResponse.status === 200 && verifyResponse.data.status === 1)  {
        const registerResponse = await axios.post(`${process.env.REACT_APP_API_URL}/cust_api/register_user`, {
          full_name: fullName,
          country_code: countryCode,
          mobile_number: mobileNumber, 
          user_type: userType

        });

        if (registerResponse.data.status === 1) {
          const userData = registerResponse.data.data; 
          
          console.log("User Data from API:", userData);
        
          sessionStorage.setItem("accessToken", userData._id || "N/A");
          sessionStorage.setItem("User_Type", userData.user_type || "N/A");
          sessionStorage.setItem("Country_code", userData.country_code || "N/A");
          sessionStorage.setItem("Mobile_Number", userData.mobile_number || "N/A");
          sessionStorage.setItem("user_name", userData.user.full_name || "N/A"); 
          sessionStorage.setItem("user_email", userData.user.email || "N/A"); 
        
          onClose()
          toast.success("Registration successful!");
        }
        else 
        {
          toast.error(registerResponse.data.message || "Registration failed.");
        }  
      }
    } 
    catch (error) {
      onClose()
      toast.error(error.response?.data?.message || "Something went wrong. Please try again.");
    }
  };
  

    return (
      <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 px-4 z-50">
        <div className="bg-white rounded-2xl shadow-lg p-4 md:p-8 w-full max-w-md">
          <div className="flex justify-end">
            <button onClick={onClose} className="text-black hover:text-black">
              <IoCloseCircleOutline size={20} />
            </button>
          </div>
  
          <h2 className="text-center text-2xl font-semibold text-gray-900 mb-2">
            Verify your mobile number
          </h2>
  
          <p className="text-center text-gray-700 mb-4 text-xs whitespace-nowrap">
            We have sent OTP to your mobile number <span className="font-semibold">{mobileNumber}</span>{" "}
            <span className="text-purple-600 font-normal cursor-pointer hover:underline">
              Edit Mobile No.
            </span>
          </p>
  
          <div className="flex justify-center space-x-3 mb-2">
            {otp.map((digit, index) => (
              <input
                key={index}
                ref={(el) => (inputRefs.current[index] = el)}
                type="text"
                value={digit}
                maxLength={1}
                onChange={(e) => handleChange(index, e.target.value)}
                className={`w-12 h-12 text-center text-lg font-semibold border ${isError ? "border-red-500" : "border-gray-300"
                  } rounded-lg focus:outline-none focus:border-purple-600`}
              />
            ))}
          </div>
  
          {isError && (
            <p className="text-center text-red-500 text-sm mb-4">
              Oops! Seems Like You've Entered a Wrong OTP.
            </p>
          )}
  
          <div className="flex justify-between text-sm text-gray-600 mb-4">
            <button
              onClick={handleResendOtp}
              className={`${timer > 0 ? "text-gray-400 cursor-not-allowed" : "text-purple-600 hover:underline"
                }`}
              disabled={timer > 0}
            >
              Resend OTP
            </button>
            <span>{timer} Sec</span>
          </div>
  
          <button
            onClick={handleVerify}
            className="w-full bg-purple-600 text-white py-3 rounded-lg text-lg font-medium hover:bg-purple-700 transition"
          >
            Verify
          </button>
        </div>
      </div>
    );
  };
  
export default OtpVerification;