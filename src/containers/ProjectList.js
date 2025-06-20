import { useState, useEffect, useRef } from "react";
import { useHistory } from "react-router-dom";
import axios from "axios";
import { MdOutlineNavigateBefore, MdOutlineNavigateNext } from "react-icons/md";

const ProjectList = () => {
  const sliderRef = useRef(null);
  const history = useHistory();

  const [projects, setProjects] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const response = await axios.post(`${process.env.REACT_APP_API_URL}/cust_api/get_project_list`);
        setProjects(response.data.data); // Assuming the response data is inside 'data'
      } catch (error) {
        console.error("Error fetching projects:", error);
      }
    };

    fetchProjects();
  }, []);

  // Pagination logic
  const totalPages = Math.ceil(projects.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const visibleProjects = projects.slice(startIndex, startIndex + itemsPerPage);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  return (
    <>
      <div className="min-h-screen">
        <div className="bg-white rounded-2xl shadow-lg">
          <div className="bg-white py-4 ml-10 mr-10 rounded-2xl">
            <div className="ml-4">
              <p className="text-2xl font-bold text-black">All Projects</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 px-6">
              {visibleProjects.map((project) => (
                <div
                  key={project._id}
                  className="bg-white rounded-3xl shadow-md cursor-pointer"
                  onClick={() => history.push(`/projectdetail/${project._id}`)}
                >
                  {/* Image Section */}
                  <div className="relative">
                    <img
                      src={project.cover_image}
                      alt={project.project_name}
                      className="w-full h-[450px] object-cover rounded-3xl"
                    />
                    <div className="absolute left-1/2 transform -translate-x-1/2 bottom-0 w-[80%] sm:w-80 h-[100px] bg-gray-800/60 backdrop-blur-md flex flex-col justify-end p-4 rounded-t-3xl">
                      <div className="absolute -top-7 left-1/2 transform -translate-x-1/2 bg-white border-2 border-gray-200 w-[55px] h-[55px] rounded-full flex justify-center items-center shadow-lg overflow-hidden">
                        <img
                          src={project.cover_image}
                          alt={project.project_name}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      <h3 className="text-center text-white text-lg font-semibold">
                        {project.project_name || "Not Project Name Available"}
                      </h3>
                    </div>
                  </div>

                  {/* Project Details */}
                  <div className="px-6 py-4 text-center">
                    <p className="text-[17px] text-gray-500 line-clamp-2">{project.project_description || "No Project Description Available"}</p>
                    <h4 className="text-lg sm:text-md font-bold text-gray-800 mt-2">
                      ₹ {
                        Number(project.average_project_price) >= 10000000
                          ? (Number(project.average_project_price) / 10000000).toFixed(1).replace(/\.0$/, "") + " Cr"
                          : Number(project.average_project_price) >= 100000
                            ? (Number(project.average_project_price) / 100000).toFixed(1).replace(/\.0$/, "") + " L"
                            : Number(project.average_project_price) >= 1000
                              ? (Number(project.average_project_price) / 1000).toFixed(1).replace(/\.0$/, "") + " K"
                              : project.average_project_price
                      }
                    </h4>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="flex justify-center items-center mt-6 gap-2">
              <button
                onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
                className={`w-8 h-8 flex items-center justify-center rounded-full border-2 border-gray-300 
                ${currentPage === 1 ? "opacity-50 cursor-not-allowed" : ""}`}
              >
                <MdOutlineNavigateBefore className="text-xl text-gray-700" />
              </button>

              {Array.from({ length: totalPages }, (_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentPage(i + 1)}
                  className={`w-8 h-8 flex items-center justify-center rounded-full text-sm transition-colors 
                  ${currentPage === i + 1 ? "border-2 border-purple-500 text-black font-normal" : "text-gray-700"}`}
                >
                  {i + 1}
                </button>
              ))}

              <button
                onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                disabled={currentPage === totalPages}
                className={`w-8 h-8 flex items-center justify-center rounded-full border-2 border-gray-300 
                ${currentPage === totalPages ? "opacity-50 cursor-not-allowed" : ""}`}
              >
                <MdOutlineNavigateNext className="text-xl text-gray-700" />
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default ProjectList;
