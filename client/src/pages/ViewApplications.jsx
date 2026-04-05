import React, { useContext, useEffect, useState } from "react";
import { assets } from "../assets/assets";
import { AppContext } from "../context/AppContext";
import axios from 'axios';
import { toast } from 'react-toastify';

const ViewApplications = () => {
  const { backendUrl, companyToken } = useContext(AppContext);
  const [applicants, setApplicants] = useState([]);

  const fetchApplicants = async () => {
      try {
          const { data } = await axios.get(`${backendUrl}/api/company/applicants`, {
              headers: { token: companyToken }
          });
          if (data.success) {
              setApplicants(data.applications.reverse());
          } else {
              toast.error(data.message);
          }
      } catch (error) {
          toast.error(error.message);
      }
  }

  const changeJobApplicationStatus = async (id, status) => {
      try {
          const { data } = await axios.post(`${backendUrl}/api/company/change-status`, { id, status }, {
              headers: { token: companyToken }
          });
          if (data.success) {
              fetchApplicants();
              toast.success(data.message);
          } else {
              toast.error(data.message);
          }
      } catch (error) {
          toast.error(error.message);
      }
  }

  useEffect(() => {
      if (companyToken) {
          fetchApplicants();
      }
  }, [companyToken]);

  return (
    <div className="container mx:auto px-4">
      <div>
        <table className="w-full max-w-4xl bg-white border border-gray-200 max-sm:text-sm">
          <thead>
            <tr className="border-b">
              <th className="py-2 px-4 text-left">#</th>
              <th className="py-2 px-4 text-left">Job Title</th>
              <th className="py-2 px-4 text-left">Status</th>
              <th className="py-2 px-4 text-left">Resume</th>
              <th className="py-2 px-4 text-left">Action</th>
            </tr>
          </thead>
          <tbody>
            {applicants.map((applicant, index) => (
              <tr key={index} className="text-gray-700">
                <td className="py-2 px-4 border-b text-center">{index + 1}</td>
                <td className="py-2 px-4 border-b text-left">
                  {applicant.jobId.title}
                </td>
                <td className="py-2 px-4 border-b max-sm:hidden">
                  <span className={`${applicant.status === 'Accepted' ? 'text-green-500' : applicant.status === 'Rejected' ? 'text-red-500' : 'text-blue-500'}`}>{applicant.status}</span>
                </td>
                <td className="py-2 px-4 border-b">
                  <a
                    href=""
                    target="_blank"
                    className="bg-blue-50 text-blue-400 px-3 py-1 rounded inline-flex gap-2 items-center"
                  >
                    Resume <img src={assets.resume_download_icon} alt="" />
                  </a>
                </td>
                <td className="py-2 px-4 border-b relative">
                  <div className="relative inline-block text-left group">
                    <button className="text-gray-500 action-button">...</button>
                    <div className="z-10 hidden absolute right-0 md:left-0 top-0 mt-2 w-32 bg-white border border-gray-200 rounded shadow group-hover:block">
                      <button onClick={() => changeJobApplicationStatus(applicant._id, 'Accepted')} className="block w-full text-left px-4 py-2 text-blue-500 hover:bg-gray-100">
                        Accept
                      </button>
                      <button onClick={() => changeJobApplicationStatus(applicant._id, 'Rejected')} className="block w-full text-left px-4 py-2 text-red-500 hover:bg-gray-100">
                        Reject
                      </button>
                    </div>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ViewApplications;
