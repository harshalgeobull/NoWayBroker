import { IoCloseCircleOutline } from "react-icons/io5";
import React, { useEffect, useState } from "react";
import axios from "axios";

const Subscription = () => {
  const [activeTab, setActiveTab] = useState("all");
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [allPlans, setAllPlans] = useState([]);
  const [loading, setLoading] = useState(true);

  const [currentPageAll, setCurrentPageAll] = useState(1); // Current page for 'All Plans'
  const [currentPageMy, setCurrentPageMy] = useState(1); // Current page for 'My Plans'

  const itemsPerPage = 5;
  const BASE_URL = process.env.REACT_APP_BASE_URL;

  useEffect(() => {
    const fetchPlans = async () => {
      try {
        const response = await axios.get(`${process.env.REACT_APP_API_URL}/api/get_plans`);
        if (response.data && response.data.data) {
          setAllPlans(response.data.data);
        }
      } catch (error) {
        console.error("Error fetching plans:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchPlans();
  }, []);

  if (loading) return <div>Loading...</div>;


  const myPlans = [
    { title: "Basic Plan", id: "0000000", price: "Rs. 999", validity: "7 Days", expireDate: "27 March, 2023", image: "https://img.freepik.com/free-vector/flat-design-business-planning-concept_23-2149151729.jpg" },
    { title: "Basic Plan", id: "0000001", price: "Rs. 499", validity: "7 Days", expireDate: "27 March, 2023", image: "https://img.freepik.com/free-vector/flat-design-business-planning-concept_23-2149151729.jpg" },
    { title: "Basic Plan", id: "0000002", price: "Rs. 599", validity: "7 Days", expireDate: "27 March, 2023", image: "https://img.freepik.com/free-vector/flat-design-business-planning-concept_23-2149151729.jpg" },
    { title: "Basic Plan", id: "0000003", price: "Rs. 699", validity: "7 Days", expireDate: "27 March, 2023", image: "https://img.freepik.com/free-vector/flat-design-business-planning-concept_23-2149151729.jpg" },
    { title: "Basic Plan", id: "0000004", price: "Rs. 1999", validity: "7 Days", expireDate: "27 March, 2023", image: "https://img.freepik.com/free-vector/flat-design-business-planning-concept_23-2149151729.jpg" },
  ];

  const totalPagesForAllPlans = Math.ceil(allPlans.length / itemsPerPage);
  const totalPagesForMyPlans = Math.ceil(myPlans.length / itemsPerPage);


  const plansToShow = activeTab === "all" ? allPlans : myPlans;
  const totalPages = activeTab === "all" ? totalPagesForAllPlans : totalPagesForMyPlans;

  const paginatedPlans = activeTab === "all" 
    ? allPlans.slice((currentPageAll - 1) * itemsPerPage, currentPageAll * itemsPerPage) 
    : myPlans.slice((currentPageMy - 1) * itemsPerPage, currentPageMy * itemsPerPage);

  const handleTabClick = (tab) => {
    setActiveTab(tab);
    if (tab === "all") {
      setCurrentPageAll(1); // Reset to page 1 for all plans
    } else {
      setCurrentPageMy(1); // Reset to page 1 for my plans
    }
  };

  return (
    <div className="max-w-6xl mx-auto bg-white rounded-2xl p-3">
      <h2 className="text-2xl font-semibold mb-4">Subscription</h2>

      <div className="flex border-b mb-6">
        <button
          className={`px-4 py-2 font-medium ${activeTab === "all" ? "text-purple-600 border-b-2 border-purple-600" : "text-gray-500"}`}
          onClick={() => handleTabClick("all")}
        >
          All Plans
        </button>
        <button
          className={`px-4 py-2 font-medium ${activeTab === "my" ? "text-purple-600 border-b-2 border-purple-600" : "text-gray-500"}`}
          onClick={() => handleTabClick("my")}
        >
          My Plans
        </button>
      </div>

      {paginatedPlans.length > 0 ? (
        <>
          {paginatedPlans.map((plan) => (
            <div key={plan.id} className="border rounded-2xl shadow-md p-4 flex flex-col md:flex-row items-center md:items-start gap-4 bg-white mb-4">
              <img 
              src={`${BASE_URL}${plan.plan_image}`} 
              alt={plan.plan_name} 
              className="w-full md:w-48 h-48 object-cover rounded-2xl"
              />
              <div className="flex-1">
                <h3 className="text-xl font-semibold">{plan.plan_name}</h3>
                <div className="flex items-center space-x-2 mt-1">
                  <span className="bg-green-200 text-green-700 text-xs font-semibold px-2 py-1 rounded-md">
                    Activated
                  </span>
                  <span className="text-gray-500 text-sm">Plan ID: {plan._id}</span>
                </div>
                <div className="mt-4">
                  <div className="flex justify-between text-base text-gray-500 font-medium">
                    <span>Price</span>
                    <span>Validity</span>
                    <span>Expiry Date</span>
                  </div>
                  <div className="flex justify-between text-base font-semibold text-gray-800 mt-1">
                  <span>₹{plan.final_price}</span>
                    <span>{plan.validity} {plan.validity_unit}</span>
                    <span>{plan.no_of_units}</span>
                  </div>
                </div>
                <div className="mt-4">
                  <button
                    className="bg-green-400 text-white py-2 px-4 sm:px-6 text-sm rounded-lg"
                    onClick={() => {
                      setSelectedPlan(plan);
                    }}
                  >
                    Start now
                  </button>
                </div>
              </div>
            </div>
          ))}

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="flex justify-center items-center space-x-3 mt-4">
              <button
                className={`px-3 py-2 border rounded-full ${activeTab === "all" && currentPageAll === 1 || activeTab === "my" && currentPageMy === 1 ? "text-gray-400 cursor-not-allowed" : "hover:bg-gray-100"}`}
                onClick={() => activeTab === "all" ? setCurrentPageAll(prev => Math.max(prev - 1, 1)) : setCurrentPageMy(prev => Math.max(prev - 1, 1))}
                disabled={activeTab === "all" && currentPageAll === 1 || activeTab === "my" && currentPageMy === 1}
              >
                &lt;
              </button>

              {[...Array(totalPages)].map((_, index) => (
                <button
                  key={index}
                  className={`w-10 h-10 flex items-center justify-center rounded-full text-lg font-medium ${activeTab === "all" && currentPageAll === index + 1 || activeTab === "my" && currentPageMy === index + 1 ? "border-2 border-purple-600 text-purple-600" : "text-gray-500 hover:bg-gray-100"}`}
                  onClick={() => activeTab === "all" ? setCurrentPageAll(index + 1) : setCurrentPageMy(index + 1)}
                >
                  {index + 1}
                </button>
              ))}

              <button
                className={`px-3 py-2 border rounded-full ${activeTab === "all" && currentPageAll === totalPages || activeTab === "my" && currentPageMy === totalPages ? "text-gray-400 cursor-not-allowed" : "hover:bg-gray-100"}`}
                onClick={() => activeTab === "all" ? setCurrentPageAll(prev => Math.min(prev + 1, totalPages)) : setCurrentPageMy(prev => Math.min(prev + 1, totalPages))}
                disabled={activeTab === "all" && currentPageAll === totalPages || activeTab === "my" && currentPageMy === totalPages}
              >
                &gt;
              </button>
            </div>
          )}
        </>
      ) : (
        <div>No Plans Available</div>
      )}
    </div>
  );
};

export default Subscription;