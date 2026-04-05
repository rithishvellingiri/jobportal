import React, { useContext, useEffect, useState } from "react";
import moment from "moment";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import axios from "axios";
import { toast } from "react-toastify";

const ManageJobs = () => {
  const navigate = useNavigate();
  const [jobs, setJobs] = useState([]);
  const { backendUrl, companyToken } = useContext(AppContext);

  const fetchCompanyJobs = async () => {
      try {
          const { data } = await axios.get(`${backendUrl}/api/jobs/list-company-jobs`, {
              headers: { token: companyToken }
          });
          if (data.success) {
              setJobs(data.jobsData);
          } else {
              toast.error(data.message);
          }
      } catch (error) {
          toast.error(error.message);
      }
  };

  useEffect(() => {
      if (companyToken) {
          fetchCompanyJobs();
      }
  }, [companyToken]);

  return (
    <div className="container p-4 max-w-5xl">
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white border border-gray-200 max-sm:text-sm">
          <thead>
            <tr>
              <th className="py-2 border-b text-left">#</th>
              <th className="py-2 border-b text-left">Job Title</th>
              <th className="py-2 border-b text-left">Date</th>
              <th className="py-2 border-b text-left">Locaiton</th>
              <th className="py-2 border-b text-center">Applicants</th>
              <th className="py-2 border-b text-left">visible</th>
            </tr>
          </thead>
          <tbody>
            {jobs.map((job, index) => (
              <tr key={index} className="text-gray-700">
                <td className="py-2 px-4 border-b">{index + 1}</td>
                <td className="py-2 px-4 border-b">{job.title}</td>
                <td className="py-2 px-4 border-b">
                  {moment(job.date).format("ll")}
                </td>
                <td className="py-2 px-4 border-b">{job.location}</td>
                <td className="py-2 px-4 border-b text-center">
                  {job.applicants}
                </td>
                <td className="py-2 px-4 border-b">
                  <input className="scale-125 ml-4" type="checkbox" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-4 justify-end">
        <button
          onClick={() => navigate("/dashboard/add-job")}
          className="bg-black text-white py-2 px-4 rounded"
        >
          Add New Job
        </button>
      </div>
    </div>
  );
};

export default ManageJobs;
