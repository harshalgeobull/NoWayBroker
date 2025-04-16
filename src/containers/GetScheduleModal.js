import React, { useState } from "react";
import { IoMdClose } from "react-icons/io";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { toast } from "react-toastify";

const GetScheduleModal = ({ appointment, onClose, activeTab  }) => {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedHour, setSelectedHour] = useState(7);
  const [isAM, setIsAM] = useState(true);
  

  // Generate dates for the calendar
  const getMonthDays = () => {
    const firstDay = new Date(
      selectedDate.getFullYear(),
      selectedDate.getMonth(),
      1
    ).getDay();
    const daysInMonth = new Date(
      selectedDate.getFullYear(),
      selectedDate.getMonth() + 1,
      0
    ).getDate();
    return { firstDay, daysInMonth };
  };

  const { firstDay, daysInMonth } = getMonthDays();

  const handleDateClick = (day) => {
    setSelectedDate(
      new Date(selectedDate.getFullYear(), selectedDate.getMonth(), day)
    );
  };

  const handleHourClick = (hour) => {
    setSelectedHour(hour);
  };

  const handleSchedule = async () => {
    // Verify values in appointment object
    console.log("appointment", appointment);
    console.log("activeTab", activeTab);
  
    const formData = new FormData();
    formData.append("user_id", appointment?.user_id || ""); 
    formData.append("property_owner_id", appointment?.property_owner_id || "");
    formData.append("property_id", appointment?.property_id || "");
    formData.append("channel_name","property_1234_virtual_tour");

  
    const formattedDate = selectedDate.toISOString().split("T")[0];
    formData.append("schedule_date", formattedDate);
    formData.append("timeslot", selectedHour);
    formData.append("time_unit", isAM ? "AM" : "PM");
  
    try {
      const response = await fetch("http://127.0.0.1:8000/cust_api/add_virtual_tour_schedule", {
        method: "POST",
        body: formData,
      });
  
      const data = await response.json();
  
      if (response.ok) {
        toast.success("Scheduled successfully!");
        onClose(); 
      } else {
        toast.error(data?.msg || "Failed to schedule.");
        onClose()
      }
    } catch (error) {
      console.error("Schedule Error:", error);
      onClose()
      toast.error("An error occurred while scheduling.");
    }
  };
  
  

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50 p-4">
      <div className="bg-white rounded-lg shadow-lg w-full max-w-md md:max-w-2xl">
        {/* Header */}
        <div className="flex justify-between items-center p-4 border-b">
          <h2 className="text-lg font-semibold">Get Schedule</h2>
          <button
            aria-label="Close"
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 transition-colors"
          >
            <IoMdClose size={20} />
          </button>
        </div>

        {/* Main Content */}
        <div className="p-4">
          <div className="flex flex-col md:flex-row gap-6">
            {/* Calendar Section */}
            <div className="w-full md:w-1/2">
              <div className="flex justify-between items-center mb-4">
                <button
                  aria-label="Previous Month"
                  onClick={() =>
                    setSelectedDate(
                      new Date(
                        selectedDate.getFullYear(),
                        selectedDate.getMonth() - 1
                      )
                    )
                  }
                  className="text-gray-500 hover:text-black transition-colors"
                >
                  <FaChevronLeft />
                </button>
                <span className="font-semibold">
                  {selectedDate.toLocaleString("default", { month: "long" })}{" "}
                  {selectedDate.getFullYear()}
                </span>
                <button
                  aria-label="Next Month"
                  onClick={() =>
                    setSelectedDate(
                      new Date(
                        selectedDate.getFullYear(),
                        selectedDate.getMonth() + 1
                      )
                    )
                  }
                  className="text-gray-500 hover:text-black transition-colors"
                >
                  <FaChevronRight />
                </button>
              </div>

              <div className="grid grid-cols-7 gap-2 text-sm text-gray-600">
                {["M", "T", "W", "T", "F", "S", "S"].map((day) => (
                  <span key={day} className="text-center font-medium">
                    {day}
                  </span>
                ))}
                {[...Array(firstDay)].map((_, i) => (
                  <div key={`empty-${i}`} className="h-8"></div>
                ))}
                {[...Array(daysInMonth)].map((_, day) => {
                  const isSelected = selectedDate.getDate() === day + 1;
                  return (
                    <button
                      key={day}
                      className={`h-8 w-8 flex items-center justify-center text-sm rounded-full transition-colors ${
                        isSelected
                          ? "bg-purple-600 text-white"
                          : "hover:bg-gray-200"
                      }`}
                      onClick={() => handleDateClick(day + 1)}
                    >
                      {day + 1}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Time Picker */}
            <div className="w-full md:w-1/2 flex flex-col items-center">
              <span className="text-gray-600 text-xs mb-2">SELECT TIME</span>

              <div className="flex items-center space-x-4">
                {/* Hour Selector */}
                <div className="flex items-center">
                  <div className="px-4 py-2 rounded-md bg-purple-100 text-purple-600 text-lg font-semibold">
                    {selectedHour}
                  </div>
                  <span className="text-lg font-semibold mx-2">:</span>
                  <div className="px-4 py-2 rounded-md bg-gray-200 text-lg font-semibold">
                    00
                  </div>
                </div>

                {/* AM/PM Toggle */}
                <div className="flex flex-col rounded-md overflow-hidden">
                  <button
                    onClick={() => setIsAM(true)}
                    className={`px-4 py-1 text-sm transition-colors ${
                      isAM
                        ? "bg-purple-100 text-purple-600"
                        : "text-gray-600 bg-white"
                    }`}
                  >
                    AM
                  </button>
                  <button
                    onClick={() => setIsAM(false)}
                    className={`px-4 py-1 text-sm transition-colors ${
                      !isAM
                        ? "bg-purple-100 text-purple-600"
                        : "text-gray-600 bg-white"
                    }`}
                  >
                    PM
                  </button>
                </div>
              </div>

              {/* Clock Layout */}
              <div className="relative w-40 h-40 flex items-center justify-center rounded-full border border-gray-300 mt-6">
                {/* Clock Center */}
                <div
                  id="center-point"
                  className="w-3 h-3 bg-black rounded-full absolute"
                ></div>

                {/* Clock Hours */}
                {[...Array(12)].map((_, i) => {
                  const angle = (i + 1) * 30; // 30° per hour
                  const radius = 60; // Positioning radius
                  const x = radius * Math.sin((angle * Math.PI) / 180);
                  const y = -radius * Math.cos((angle * Math.PI) / 180);

                  return (
                    <button
                      key={i + 1}
                      className={`absolute w-10 h-10 flex items-center justify-center rounded-full text-sm transition-colors ${
                        selectedHour === i + 1
                          ? "bg-purple-600 text-white"
                          : "hover:bg-gray-200"
                      }`}
                      style={{ transform: `translate(${x}px, ${y}px)` }}
                      onClick={() => handleHourClick(i + 1)}
                    >
                      {i + 1}
                    </button>
                  );
                })}

                {/* Clock Hand */}
                <div
                  className="absolute w-[2px] h-[50px] bg-purple-600 transition-transform -translate-y-20 top-7"
                  style={{
                    transform: `rotate(${(selectedHour % 12) * 30}deg)`,
                    transformOrigin: "bottom center",
                  }}
                ></div>
              </div>
            </div>
          </div>

          {/* Schedule Button */}
          <div className="flex justify-center mt-6">
            <button 
              onClick={handleSchedule}
              className="bg-purple-600 text-white py-2 px-6 rounded-md hover:bg-purple-700 transition-colors max-w-xs"
            >
              Get Schedule
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GetScheduleModal;
