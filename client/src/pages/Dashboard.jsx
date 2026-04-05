import React, { useContext, useEffect } from "react";
import { Outlet, NavLink, useNavigate } from "react-router-dom";
import { assets } from "../assets/assets";
import { AppContext } from "../context/AppContext";
import axios from "axios";
import { toast } from "react-toastify";

const Dashboard = () => {
  const navigate = useNavigate();
  const { companyToken, setCompanyToken, setCompanyData, companyData, backendUrl } = useContext(AppContext);

  // Auth guard — redirect to home if not logged in
  useEffect(() => {
    if (!companyToken) {
      navigate("/");
    }
  }, [companyToken]);

  // Fetch company data on mount if we have a token but no data
  useEffect(() => {
    const fetchCompanyData = async () => {
      try {
        const { data } = await axios.get(`${backendUrl}/api/company/company`, {
          headers: { token: companyToken }
        });
        if (data.success) {
          setCompanyData(data.company);
        }
      } catch (err) {
        console.error(err.message);
      }
    };

    if (companyToken && !companyData) {
      fetchCompanyData();
    }
  }, [companyToken]);

  const handleLogout = () => {
    setCompanyToken(null);
    setCompanyData(null);
    localStorage.removeItem('companyToken');
    toast.success("Logged out successfully");
    navigate("/");
  };

  return (
    <div className="min-h-screen">
      {/* Navigation bar */}
      <div className="shadow py-4">
        <div className="px-5 flex justify-between items-center">
          <img
            onClick={() => navigate("/")}
            className="max-sm:w-32 cursor-pointer"
            src={assets.logo}
            alt=""
          />
          <div className="flex items-center gap-3">
            <p className="max-sm:hidden text-sm text-gray-600">
              Welcome, <span className="font-semibold text-gray-800">{companyData?.name || "Recruiter"}</span>
            </p>
            <div className="relative group">
              <img
                className="w-9 h-9 border rounded-full object-cover cursor-pointer"
                src={companyData?.image || assets.company_icon}
                alt="Company"
              />
              <div className="absolute hidden group-hover:block top-0 right-0 z-10 text-black rounded pt-12">
                <ul className="list-none m-0 p-2 bg-white rounded-md border text-sm shadow-lg">
                  <li
                    onClick={handleLogout}
                    className="py-1 px-4 cursor-pointer hover:bg-red-50 text-red-500 rounded whitespace-nowrap"
                  >
                    Logout
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sidebar + Content */}
      <div className="flex items-start">
        {/* Sidebar */}
        <div className="min-h-screen border-r">
          <ul className="flex flex-col items-start pt-5 text-gray-800">
            <NavLink
              className={({ isActive }) =>
                `flex items-center p-3 sm:px-6 gap-2 w-full hover:bg-gray-100 ${isActive && "bg-blue-100 border-r-4 border-blue-500"}`
              }
              to="/dashboard/add-job"
            >
              <img src={assets.add_icon} alt="" />
              <p className="max-sm:hidden">Add Job</p>
            </NavLink>

            <NavLink
              className={({ isActive }) =>
                `flex items-center p-3 sm:px-6 gap-2 w-full hover:bg-gray-100 ${isActive && "bg-blue-100 border-r-4 border-blue-500"}`
              }
              to="/dashboard/manage-jobs"
            >
              <img src={assets.home_icon} alt="" />
              <p className="max-sm:hidden">Manage Jobs</p>
            </NavLink>

            <NavLink
              className={({ isActive }) =>
                `flex items-center p-3 sm:px-6 gap-2 w-full hover:bg-gray-100 ${isActive && "bg-blue-100 border-r-4 border-blue-500"}`
              }
              to="/dashboard/view-applications"
            >
              <img src={assets.person_tick_icon} alt="" />
              <p className="max-sm:hidden">View Applications</p>
            </NavLink>
          </ul>
        </div>

        {/* Main content */}
        <div className="flex-1 p-4">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
