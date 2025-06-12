import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import axios from "axios";


const Privacy = () => {
  const [privacyContent, setPrivacyContent] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchPrivacyPolicy = async () => {
      try {
        const response = await axios.get(`http://13.127.244.70:4444/cust_api/get-privacy-policy`);
        console.log("API response:", response.data);

        if (response.status === 200 && response.data.status === 1) {
          const content = response.data.data?.[0]?.content;
          console.log("Extracted content:", content);
          setPrivacyContent(content);
        } else {
          setError("Privacy policy content is not available.");
        }
      } catch (err) {
        console.error("Error fetching privacy policy:", err);
        setError("Failed to load privacy policy.");
      }
    };

    fetchPrivacyPolicy();
  }, []);

   useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Navbar */}
      <nav className="hidden md:flex w-full bg-gray-100 text-black p-4 justify-between items-center px-20">
        <h1 className="text-xl">Privacy Policy</h1>
        <div className="flex items-center gap-4">
          <div className="text-gray-500 text-sm">
            <Link to="/" className="text-gray-500 no-underline hover:no-underline hover:text-gray-700">Home</Link> 
            <span className="mx-1">›</span>
            <span className="text-purple-600 font-medium">Dashboard</span>
          </div>
        </div>
      </nav>

       {/* Content */}
       {error ? (
          <p className="text-red-500">{error}</p>
        ) : privacyContent ? (
          <div
            className="text-gray-800 leading-relaxed"
            dangerouslySetInnerHTML={{ __html: privacyContent }}
          />
        ) : (
          <p className="text-gray-500">Loading Privacy and Policies...</p>
        )}
    </div>
  );
};

export default Privacy;
