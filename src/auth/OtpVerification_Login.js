import React, { useState, useEffect, useRef } from "react";
import { IoCloseCircleOutline } from "react-icons/io5";
import axios from "axios";
import { useHistory } from "react-router-dom";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { HistoryOutlined } from "@material-ui/icons";
import Login1 from "./Login1";

const OtpVerification_Login = ({ mobileNumber, countryCode, onClose, onSwitchToLogIn }) => {
  const [otp, setOtp] = useState(["", "", "", ""]);
  const [timer, setTimer] = useState(30);
  const [isError, setIsError] = useState(false);
  const inputRefs = useRef([]);
  const history = useHistory();
  const [showLoginModal, setShowLoginModal] = useState(false);
  // Inside your component
  const [isSubmitting, setIsSubmitting] = useState(false);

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
      const response = await fetch(`${process.env.REACT_APP_API_URL}/cust_api/generate-login-otp`, {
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

    setIsSubmitting(true);
    try {
      const enteredOtp = otp.join("");

      const loginResponse = await axios.post(`${process.env.REACT_APP_API_URL}/cust_api/user_login`, {
        country_code: countryCode,
        mobile_number: mobileNumber,
        otp: enteredOtp,
      });

      if (loginResponse.status === 200 && loginResponse.data.status === 1) {
        const userData = loginResponse.data;
        const user = userData.user;
        const userId = user?._id;

        // Store user session info
        sessionStorage.setItem("accessToken", userId || "N/A");
        sessionStorage.setItem("Country_code", user.country_code || "N/A");
        sessionStorage.setItem("Mobile_Number", user.mobile_number || "N/A");
        sessionStorage.setItem("user_type", user.user_type || "N/A");
        sessionStorage.setItem("user_name", user.full_name || "N/A");
        sessionStorage.setItem("user_email", user.email || "N/A");

        /* ---------- 1 Fetch Global Settings ---------- */
        let freeViewCount = '0';
        let freePostCount = '0';

        try {
          const { data: settingsData } = await axios.get(
            `${process.env.REACT_APP_API_URL}/cust_api/get_setting`
          );

          if (
            settingsData?.status === 1 &&
            Array.isArray(settingsData.data) &&
            settingsData.data.length
          ) {
            const setting = settingsData.data[0];
            freeViewCount = setting?.free_view_count ?? '0';
            freePostCount = setting?.free_post_count ?? '0';
          } else {
            toast.warning('Invalid settings received.');
          }
        } catch (settingsErr) {
          console.error('Failed to fetch settings:', settingsErr);
          toast.warning('Could not fetch free-view / free-post limits.');
        }

        /* ----------  Done ---------- */
        onClose();
        history.push("");
        toast.success("Login successful!");
        // fetchHomeData();
      }

    } catch (error) {
      const errorMsg = error.response?.data?.message;

      if (errorMsg === "Mobile number is not verified. Please verify OTP first.") {
        onClose();
        toast.error("You need to verify OTP first. Verify now...");
        history.push("/signup1");
      } else {
        toast.error(errorMsg || "Something went wrong during login.");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  // Prevent background scrolling when modal is open
  useEffect(() => {
    if (showLoginModal || onSwitchToLogIn) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    // Cleanup when component unmounts
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [showLoginModal, onSwitchToLogIn]);

  return (
    <>
      {showLoginModal &&
        <Login1
          isOpen={showLoginModal}
          onClose={() => setShowLoginModal(false)}
        />
      }
      <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 px-4 z-50">
        <div className="bg-white rounded-2xl shadow-lg p-4 md:p-8 w-full max-w-md">
          <div className="flex justify-end">
            <button
              onClick={onClose} className="text-black hover:text-black">
              <IoCloseCircleOutline size={20} />
            </button>
          </div>

          <h2 className="text-center text-2xl font-semibold text-gray-900 mb-2">
            Verify your mobile number
          </h2>

          <p className="text-center text-gray-700 mb-4 text-xs whitespace-nowrap">
            We have sent OTP to your mobile number <span className="font-semibold">{mobileNumber}</span>{" "}
            <span
              className="text-purple-600 font-normal cursor-pointer hover:underline"
              onClick={onSwitchToLogIn}
            >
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
            className={`w-full py-3 rounded-lg text-lg font-medium transition ${isSubmitting
              ? "bg-gray-400 text-white cursor-not-allowed"
              : "bg-purple-600 text-white hover:bg-purple-700"
              }`}
            disabled={isSubmitting}
          >
            {isSubmitting ? "Loggin..." : "Verify"}
          </button>
        </div>
      </div>
    </>
  );
};

export default OtpVerification_Login;