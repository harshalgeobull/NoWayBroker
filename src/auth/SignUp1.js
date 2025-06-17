import React, { useState, useEffect } from "react";
import { IoCloseCircleOutline, IoArrowBackCircleOutline } from "react-icons/io5";
import OtpVerification from "./OtpVerification";
import axios from "axios";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useHistory } from "react-router-dom";
import Login1 from "../auth/Login1";

const SignUp1 = ({ onClose, isOpen, defaultMobile }) => {
  const [userType, setUserType] = useState("Owner");
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState(defaultMobile || "");
  const [countryCode, setCountryCode] = useState("+91");
  const [agreed, setAgreed] = useState(false);
  const [showOtpModal, setShowOtpModal] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const history = useHistory();
  // Inside your component
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Prevent background scrolling when modal is open
  useEffect(() => {
    if (showOtpModal || showLoginModal) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    // Cleanup when component unmounts
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [showOtpModal, showLoginModal]);


  if (!isOpen) return null;

  const handleSignUp = async () => {
    if (userType === "") {
      toast.error("User Type required");
      return;
    }

    if (!name.trim()) {
      toast.error("User Name required");
      return;
    }

    if (!mobile.trim()) {
      toast.error("Mobile Number required");
      return;
    }

    if (!agreed) {
      toast.error("You must agree to terms & conditions");
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await axios.post(
        `${process.env.REACT_APP_API_URL}/cust_api/generate-otp`,
        {
          mobile_number: mobile,
          country_code: countryCode,
        }
      );

      if (response.status === 200) {
        toast.success("OTP sent successfully!");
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

  const goToTermsAndConditions = () => {
    history.push("/terms-conditions");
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
          onSwitchToSignUp={() => setShowOtpModal(false)}
        />
      ) : showLoginModal ? (
        <Login1
          onClose={onClose}
          isOpen={true}
          defaultMobile={mobile}
        />
      ) : (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 px-4 z-50">
          <div className="bg-white rounded-2xl shadow-lg p-4 md:p-8 w-full max-w-sm">
            <div className="flex justify-between items-center">
              {/* Back Arrow */}
              <button onClick={() => setShowLoginModal(true)} className="text-black hover:text-black">
                <IoArrowBackCircleOutline size={20} />
              </button>

              {/* Close Icon */}
              <button onClick={onClose} className="text-black hover:text-black">
                <IoCloseCircleOutline size={20} />
              </button>
            </div>

            <h2 className="text-center text-2xl font-semibold text-gray-900 mb-4">Sign Up</h2>

            <label className="text-gray-700 mb-2 block text-sm font-medium">
              I am <span className="text-red-500 text-xl font-bold">*</span>
            </label>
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

            <label className="block text-sm font-medium text-gray-700 mb-1">
              Name <span className="text-red-500 text-xl font-bold">*</span>
            </label>
            <input
              type="text"
              placeholder="Name"
              value={name}
              onChange={(e) => {
                const input = e.target.value;
                const alphabetOnly = input.replace(/[^a-zA-Z\s]/g, '');
                setName(alphabetOnly);
              }}
              className="w-full p-3 mb-4 border border-gray-300 rounded-lg text-gray-700 bg-white focus:outline-none"
            />

            <label className="block text-sm font-medium text-gray-700 mb-1">
              Mobile Number <span className="text-red-500 text-xl font-bold">*</span>
            </label>
            <div className="flex gap-2 mb-4">
              <select
                className="w-1/3 p-3 border border-gray-300 rounded-lg text-gray-700 bg-white focus:outline-none"
                value={countryCode}
                onChange={(e) => setCountryCode(e.target.value)}
              >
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
                onChange={(e) => {
                  const value = e.target.value;
                  if (/^\d{0,10}$/.test(value)) {
                    setMobile(value);
                  }
                }}
                className="w-2/3 p-3 border border-gray-300 rounded-lg text-gray-700 bg-white focus:outline-none"
              />
            </div>

            <label className="flex items-center space-x-2 text-gray-600 text-sm mb-4 cursor-pointer">
              <input
                type="checkbox"
                checked={agreed}
                onChange={() => setAgreed(!agreed)}
                className="accent-purple-600"
              />
              <span>
                <span className="text-red-500 text-xl font-bold mr-1">*</span>
                I agree to  Houzza {" "}
                <span
                  onClick={goToTermsAndConditions}
                  className="text-purple-600 font-medium cursor-pointer hover:underline mr-2"
                >
                  T&C
                </span>
                <span
                  onClick={goToPrivacyPolicy}
                  className="text-purple-600 font-medium cursor-pointer hover:underline"
                >
                  Privacy Policy
                </span>
              </span>
            </label>

            <button
              onClick={handleSignUp}
              className={`w-full py-3 rounded-lg text-lg font-medium transition ${!agreed
                ? "bg-gray-400 text-white cursor-not-allowed"
                : "bg-purple-600 text-white hover:bg-purple-700"
                }`}
              disabled={!agreed}
            >
              {isSubmitting ? "Sending OTP..." : "Sign Up"}
            </button>

            <p className="text-center text-gray-500 text-sm mt-4">
              Already have an account?{" "}
              <button
                onClick={() => setShowLoginModal(true)}
                className="text-purple-600 font-semibold hover:underline"
              >
                Login
              </button>
            </p>
          </div>
        </div>
      )}
    </>
  );
};

export default SignUp1;