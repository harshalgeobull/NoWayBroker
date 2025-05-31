import React from "react";
import {
  FaWhatsapp,
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaEnvelope,
} from "react-icons/fa";
// import EmailIcon from '/icons/email-svgrepo-com (1).svg'; // Adjust the path as necessary
// import WhatsAppIcon from '../icons/WhatsApp.svg.png'; // Adjust the path as necessary     

const ShareModal = ({ currentShareUrl, closeShareModal, copyLink }) => {
  return (
    <div className="fixed inset-0 flex items-end md:items-center justify-center bg-black bg-opacity-50 z-50 p-4">
      <div className="bg-white rounded-lg shadow-lg p-4 w-full max-w-lg">
        {/* Header */}
        <div className="flex justify-between items-center mb-4 border-b pb-2">
          <h5 className="text-lg font-bold">Share this link</h5>
          <button onClick={closeShareModal} className="text-2xl">
            &times;
          </button>
        </div>

        {/* URL + Copy */}
        <div className="flex items-center mb-4">
          <input
            type="text"
            className="border p-2 rounded flex-grow"
            value={currentShareUrl}
            readOnly
          />
          <button className="ml-2 p-2 bg-gray-200 rounded" onClick={copyLink}>
            Copy Link
          </button>
        </div>

        {/* Social Links */}
        <div className="flex justify-around text-white">
          <a
            href={`https://wa.me/?text=${encodeURIComponent(currentShareUrl)}`}
            className="p-3 rounded-full"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img src={`${process.env.PUBLIC_URL}/icons/WhatsApp.svg.png`} alt="WhatsApp" className="w-11 h-11" />
          </a>

          <a
            href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
              currentShareUrl
            )}`}
            className="p-3 rounded-full"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img src={`${process.env.PUBLIC_URL}/icons/Facebook.svg.png`} alt="Facebook" className="w-9 h-9" />
          </a>

          <a
            href={`https://www.instagram.com`}
            className="p-3 rounded-full"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              src={`${process.env.PUBLIC_URL}/icons/Instagram.svg.png`}
              alt="Instagram"
              className="w-8 h-8"
            />
          </a>

          <a
            href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(
              currentShareUrl
            )}`}
            className="p-3 rounded-full"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img src={`${process.env.PUBLIC_URL}/icons/Twitter.svg.png`} alt="Twitter" className="w-8 h-8" />
          </a>

          <a
            href={`mailto:?subject=Check out this page&body=${encodeURIComponent(
              currentShareUrl
            )}`}
            className="p-3 rounded-full"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img src="/icons/email-svgrepo-com (1).svg" alt="Email" className="w-10 h-10" />
          </a>
        </div>
      </div>
    </div>
  );
};

export default ShareModal;
