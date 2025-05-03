import axios from "axios";
import { useEffect, useState, useRef } from "react";
import { IoIosSearch } from "react-icons/io";
import { Link } from "react-router-dom";
import { Trash } from "@phosphor-icons/react";
import { IoCloseCircleOutline } from "react-icons/io5";
import DeleteModal from "./DeleteModal";
import { useHistory } from "react-router-dom";
import { toast } from 'react-toastify';

const MyProperties = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [properties, setProperties] = useState([]);
  const userId = sessionStorage.getItem('accessToken');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [searchKeyword, setSearchKeyword] = useState("");
  const itemsPerPage = 5;
  const history = useHistory();
  const [category, setCategory] = useState("");
  const [city, setCity] = useState("");
  const [locality, setLocality] = useState("");
  const [propertyType, setPropertyType] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [selectedProperty, setSelectedProperty] = useState(null);


  useEffect(() => {
    const fetchProperties = async () => {
      const formData = new FormData();
      formData.append("page", currentPage);
      formData.append("page_size", itemsPerPage);
      formData.append("user_id", userId);

      try {
        const response = await axios.post(
          `${process.env.REACT_APP_API_URL}/cust_api/get-listing-properties`,
          formData
        );

        if (response.data.status === 1) {
          const transformed = response.data.data.map((item) => {
            let badgeColor = "bg-gray-400";
            let type = "UNKNOWN";

            if (item.property_category_type === "Buy") {
              badgeColor = "bg-green-600";
              type = "FOR BUY";
            } else if (item.property_category_type === "Rent") {
              badgeColor = "bg-blue-600";
              type = "FOR RENT";
            } else if (item.property_category_type === "PG") {
              badgeColor = "bg-yellow-500";
              type = "PG";
            }

            return {
              id: item._id,
              type,
              title: item.property_name,
              location: item.address,
              price: `₹ ${item.property_price}`,
              date: item.created_at
                ? new Date(item.created_at).toLocaleDateString("en-GB", {
                  day: "2-digit",
                  month: "long",
                  year: "numeric",
                })
                : "N/A",
              badgeColor,
              status: "Sold Property",
              soldOut: false,
              image: item.cover_image,
              published: item.admin_approval,
            };
          });

          setProperties(transformed);
          setTotalCount(response.data.total_count);
          const totalPages = Math.ceil(totalCount / itemsPerPage);
          const currentItems = properties;

        }
      } catch (err) {
        console.error("Failed to fetch property enquiries", err);
      }
    };

    fetchProperties();
  }, [userId, currentPage]);


  const handleDeleteClick = (property) => {
    setSelectedProperty(property);
    setIsModalOpen(true);
  };


  const handleConfirmDelete = async (property_id) => {
    setIsModalOpen(false);

    if (!userId) {
      toast.error("You must be logged in to delete a property.");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("property_id", property_id);

      const res = await axios.delete(
        `${process.env.REACT_APP_API_URL}/cust_api/delete_listing_property`,
        {
          data: formData,
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      if (res.data.status === 1) {
        toast.success("Property deleted successfully.");
        setProperties((prev) =>
          prev.filter((item) => item.id !== property_id)
        );
      } else {
        toast.error(res.data.message || "Failed to delete property.");
        console.error("Failed to delete property:", res.data.message);
      }
    } catch (error) {
      toast.error("An error occurred while deleting the property.");
      console.error("Error deleting property:", error);
    }
  };

  const handleStatusClick = (property) => {
    if (property.status === "Sold Property") {
      setSelectedProperty(property);
      setShowModal(true);
    }
  };

  const handleSearch = async () => {
    const formData = new FormData();
    formData.append("user_id", userId);
    formData.append("search_keyword", searchKeyword);

    try {
      const response = await axios.post(
        `${process.env.REACT_APP_API_URL}/cust_api/my_properties_search`,
        formData
      );
      console.log("Search API Response:", response.data);

      if (response.data.status === 1) {
        const transformed = response.data.data.map((item) => {
          let badgeColor = "bg-gray-400";
          let type = "UNKNOWN";

          if (item.property_category_type === "Buy") {
            badgeColor = "bg-green-600";
            type = "FOR BUY";
          } else if (item.property_category_type === "Rent") {
            badgeColor = "bg-blue-600";
            type = "FOR RENT";
          } else if (item.property_category_type === "PG") {
            badgeColor = "bg-yellow-500";
            type = "PG";
          }

          return {
            id: item._id,
            type,
            title: item.property_name,
            location: item.address,
            city: item.city_name,
            price: `₹ ${item.property_price}`,
            date: item.created_at
              ? new Date(item.created_at).toLocaleDateString("en-GB", {
                day: "2-digit",
                month: "long",
                year: "numeric",
              })
              : "N/A",
            badgeColor,
            status: "Sold Property",
            soldOut: false,
            image: `${process.env.REACT_APP_API_URL}${item.cover_image}` || "https://via.placeholder.com/300x200?text=No+Image",
            published: item.admin_approval,
          };
        });

        setProperties(transformed);
        setTotalCount(response.data.total_count);
        const totalPages = Math.ceil(totalCount / itemsPerPage);
        const currentItems = properties;
      }
    } catch (error) {
      console.error("Error calling search API:", error);
    }
  };

  const handleCreateOffer = () => {
    history.push("/addoffer");
  };

  const firstLoad = useRef(true);
  useEffect(() => {
    const fetchFilteredProperties = async () => {
      if (!userId) {
        console.warn("No userId found in session storage.");
        setProperties([]);
        return;
      }

      try {
        const formData = new FormData();
        formData.append("user_id", userId);
        if (category) formData.append("property_category_type", category);
        if (city) formData.append("city_name", city);
        if (locality) formData.append("address", locality);
        if (propertyType) formData.append("property_type", propertyType);
        if (minPrice) formData.append("min_price", minPrice);
        if (maxPrice) formData.append("max_price", maxPrice);

        const response = await axios.post(
          `${process.env.REACT_APP_API_URL}/cust_api/my_properties_filter`,
          formData
        );

        console.log("Search API Response:", response.data);

        if (response.data.status === 1) {
          const transformed = response.data.data.map((item) => {
            let badgeColor = "bg-gray-400";
            let type = "UNKNOWN";

            if (item.property_category_type === "Buy") {
              badgeColor = "bg-green-600";
              type = "FOR BUY";
            } else if (item.property_category_type === "Rent") {
              badgeColor = "bg-blue-600";
              type = "FOR RENT";
            } else if (item.property_category_type === "PG") {
              badgeColor = "bg-yellow-500";
              type = "PG";
            }

            return {
              id: item._id,
              type,
              title: item.property_name,
              location: item.address,
              city: item.city_name,
              price: `₹ ${item.property_price}`,
              date: item.created_at
                ? new Date(item.created_at).toLocaleDateString("en-GB", {
                  day: "2-digit",
                  month: "long",
                  year: "numeric",
                })
                : "N/A",
              badgeColor,
              status: "Sold Property",
              soldOut: false,
              image: item.cover_image || "https://via.placeholder.com/300x200?text=No+Image",
              published: item.admin_approval,
            };
          });

          setProperties(transformed);
          setTotalCount(response.data.total_count || 0);

        } else {
          setProperties([]);
        }
      } catch (error) {
        console.error("Error fetching filtered properties:", error);
      }
    };

    if (firstLoad.current) {
      firstLoad.current = false;
    } else if (userId) {
      fetchFilteredProperties();
    }
  }, [category, city, locality, propertyType, minPrice, maxPrice, userId]);


  // Pagination - 
  const totalPages = Math.ceil(totalCount / itemsPerPage);
  const currentItems = properties;

  return (
    <>
      <div className="p-6 max-w-6xl mx-auto">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between">
          <h2 className="text-2xl font-semibold">My Properties</h2>
          <div className="relative md:mt-0">
            <IoIosSearch
              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500"
              onClick={handleSearch}
            />
            <input
              type="text"
              placeholder="Search"
              value={searchKeyword}
              onChange={(e) => setSearchKeyword(e.target.value)}
              className="border rounded-lg px-10 py-2 w-72 outline-none focus:ring-2 focus:ring-purple-400"
            />
          </div>
          <Link to="/add_new_property" className="no-underline">
            <button className="bg-purple-600 text-white px-4 py-2 rounded-lg flex items-center">
              Add New Property{" "}
              <span className="bg-green-500 text-xs text-black px-2 py-0.5 ml-2 rounded-full">
                FREE
              </span>
            </button>
          </Link>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-9 mt-6 justify-center">
          <select
            className="border px-4 py-2 rounded-lg outline-none w-28"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {/* <option>Category</option> */}
            <option value="">Category</option>
            <option value="Buy">Buy</option>
            <option value="Rent">Rent</option>
          </select>
          <select
            className="border px-4 py-2 rounded-lg outline-none w-28"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          >
            <option value="">City</option>
            <option value="Mumbai">Mumbai</option>
            <option value="Pune">Pune</option>
            <option value="Delhi">Delhi</option>
            <option value="Bangalore">Bangalore</option>
            <option value="Chennai">Chennai</option>
            <option value="Hyderabad">Hyderabad</option>
            <option value="Kolkata">Kolkata</option>
            <option value="Ahmedabad">Ahmedabad</option>
          </select>
          <input
            type="text"
            placeholder="Enter locality or projects"
            value={locality}
            onChange={(e) => setLocality(e.target.value)}
            className="border px-4 py-2 rounded-lg w-64 outline-none"
          />
          <select className="border px-4 py-2 rounded-lg outline-none w-36 "
            value={propertyType}
            onChange={(e) => setPropertyType(e.target.value)}
          >

            <option value="">Property Type</option>
            <option value="Apartment">Apartment</option>
            <option value="Plot">Plot</option>
            <option value="Villa">Villa</option>
            <option value="Independent House">Independent House</option>
            <option value="Builder Floor">Builder Floor</option>
            <option value="Penthouse">Penthouse</option>
            <option value="Office Space">Office Space</option>
            <option value="Shop">Shop</option>
            <option value="Land">Land</option>
            <option value="Office Space IT/SEZ">Office Space IT/SEZ</option>
            <option value="Showroom">Showroom</option>
            <option value="Warehouse">Warehouse</option>
            <option value="Industrial Plot">Industrial Plot</option>
            <option value="Working Space">Co-Working Space</option>
            <option value="PG">PG</option>
          </select>
          <input
            type="number"
            placeholder="₹ Min"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
            className="border px-4 py-2 rounded-lg w-28 outline-none"
          />
          <input
            type="number"
            placeholder="₹ Max"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            className="border px-4 py-2 rounded-lg w-28 outline-none"
          />
        </div>

        {/* Property Listings */}
        <div className="mt-6 space-y-4">
          {currentItems.map((property) => (
            <div
              key={property.id}
              className={`bg-white shadow-sm rounded-lg p-4 flex flex-col md:flex-row items-start md:items-center justify-between relative
                  ${property.published === "Approved"
                  ? "border-2 border-green-500"
                  : property.published === "Rejected"
                    ? "border-2 border-red-500"
                    : property.published === "Pending"
                      ? "border-2 border-yellow-500"
                      : "border border-gray-300"
                }`}
            >
              {/* Published Badge (Top Left Corner) */}
              <div
                className={`absolute top-2 left-6 text-xs font-medium px-3 py-1 rounded-md 
                    ${property.published === "Approved"
                    ? "bg-green-200 text-green-700 border border-green-700"
                    : property.published === "Rejected"
                      ? "bg-red-200 text-red-700 border border-red-700"
                      : property.published === "Pending"
                        ? "bg-yellow-200 text-yellow-700 border border-yellow-700"
                        : "bg-gray-300 text-gray-600 border border-gray-600"
                  }`}
              >
                {property.published === "Approved"
                  ? "Approved"
                  : property.published === "Rejected"
                    ? "Rejected"
                    : property.published === "Pending"
                      ? "Pending"
                      : "Not Published"}
              </div>
              <hr className="border-t border-red-800 my-4" />


              {/* Left Section (Image + Badge) */}
              <div className="relative w-40 h-28">
                {/* Property Image */}
                <Link
                  to={`/propertydetails/${property.id}`}
                  key={property.id}
                  className="block"
                >
                  <img
                    src={property.image}
                    alt={property.title}
                    className="w-full h-full object-cover rounded-md"
                  />
                </Link>
                {/* Type Badge (Absolute Positioned) */}
                <div
                  className={`absolute top-1 left-1 text-white ${property.badgeColor} text-xs px-2 py-1 rounded-md`}
                >
                  {property.type}
                </div>
              </div>

              {/* Middle Section (Details) */}
              <div className="ml-4 flex-1 mt-3">
                <h3 className="text-lg font-semibold mb-0">{property.title}</h3>
                <p className="text-gray-500 text-sm mb-0">
                  {property.location}
                </p>
                <p className="text-black font-bold mt-1">{property.price}</p>
                <p className="text-gray-400 text-sm mt-1">
                  Posted on: {property.date}
                </p>
              </div>

              {/* Right Section (Stats & Actions) */}
              <div className="flex flex-col items-center gap-4 mt-4 md:mt-0">
                {/* Views and Leads - Now stacked */}
                <div className="flex gap-20 mt-3">
                  <div className="text-center">
                    <p className="text-gray-500 text-sm">Views</p>
                    <p className="text-black font-semibold">0</p>
                  </div>
                  <div className="text-center">
                    <p className="text-gray-500 text-sm">Leads</p>
                    <p className="text-black font-semibold">0</p>
                  </div>
                </div>

                {/* Buttons - Now positioned below Views & Leads */}
                <div className="flex gap-4">
                  <button
                    className="bg-purple-500 text-white px-4 py-1 rounded-lg"
                    onClick={() => handleCreateOffer(property.id)}
                  >
                    Create Offer
                  </button>

                  <button
                    className="border-1 border-purple-500 text-purple-500 px-4 py-1 rounded-lg"
                    onClick={(e) => {
                      e.preventDefault();
                      history.push(`/editproperty/${property.id}`);
                    }}
                  >
                    Edit Property
                  </button>
                  <button className="text-red-500 p-2 rounded-lg hover:bg-red-100 transition border-1 border-red-500"
                    onClick={() => handleDeleteClick(property)}>
                    <Trash />
                  </button>
                </div>
              </div>

              {/* Status Badge */}
              <div
                className={`absolute top-2 right-2 px-3 py-2 text-sm rounded-lg cursor-pointer ${property.soldOut
                  ? "bg-gray-300 text-gray-600"
                  : "border border-black"
                  }`}
                onClick={() => handleStatusClick(property)}
              >
                {property.status}
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        <div className="flex justify-center items-center space-x-3 mt-6">
          <button
            className={`px-3 py-2 border rounded-full ${currentPage === 1
              ? "text-gray-400 cursor-not-allowed"
              : "hover:bg-gray-100"
              }`}
            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
          >
            &lt;
          </button>

          {[...Array(totalPages)].map((_, index) => (
            <button
              key={index}
              className={`w-10 h-10 flex items-center justify-center rounded-full text-lg font-medium ${currentPage === index + 1
                ? "border-2 border-purple-600 text-purple-600"
                : "text-gray-500 hover:bg-gray-100"
                }`}
              onClick={() => setCurrentPage(index + 1)}
            >
              {index + 1}
            </button>
          ))}

          <button
            className={`px-3 py-2 border rounded-full ${currentPage === totalPages
              ? "text-gray-400 cursor-not-allowed"
              : "hover:bg-gray-100"
              }`}
            onClick={() =>
              setCurrentPage((prev) => Math.min(prev + 1, totalPages))
            }
            disabled={currentPage === totalPages}
          >
            &gt;
          </button>
        </div>
      </div>

      {/* MODAL */}
      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-white rounded-2xl p-6 w-96 text-center shadow-lg relative">
            {/* Close (X) Icon */}
            <button
              className="absolute top-2 right-2 text-black hover:text-black text-2xl"
              onClick={() => setShowModal(false)}
            >
              <IoCloseCircleOutline />
            </button>

            <h2 className="text-2xl font-semibold"> Sold Property</h2>
            <p className="text-gray-500 mt-2">
              Are you sure your property is Sold?
            </p>

            <div className="flex justify-center gap-8 mt-4">
              <button
                className="bg-purple-600 text-white px-16 py-2 rounded-md"
                onClick={() => setShowModal(false)}
              >
                Yes
              </button>
              <button
                className="bg-white text-black border-1 border-black px-16 py-2 rounded-md"
                onClick={() => setShowModal(false)}
              >
                No
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Render the modal */}
      <DeleteModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onConfirm={() => handleConfirmDelete(selectedProperty?.id)}
      />
    </>
  );
};
export default MyProperties;
