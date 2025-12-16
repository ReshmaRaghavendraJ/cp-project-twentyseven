import axios from "axios";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { FaMapMarkerAlt , FaClock } from "react-icons/fa";
import { BiRupee } from "react-icons/bi"; // Import Rupee icon

export default function Applyparttimejobs() 
{
  const [jobslist, setJobslist] = useState([]);
  const usrid=sessionStorage.getItem('usrid');

  useEffect(() => {
    displayalljobs();
  }, []);

  function displayalljobs() {
    axios
      .get("http://localhost:8080/displayalljobs")
      .then((res) => setJobslist(res.data))
      .catch((err) => toast.error(err.response?.data));
  }

  function addjobapplications(jobid)  /* Apply for Job */
  {
    const obj={};
      axios
      .post(`http://localhost:8080/addjobapplications/${jobid}/${usrid}`,obj)
      .then((res)=>{
        toast.success(res.data);
      })
      .catch((err)=>{
        toast.error(err.response.data);
      });
  }


  function canceljobapplications(jobid)  /* Cancel Application */
  {
    const obj={};
        axios
      .put(`http://localhost:8080/canceljobapplications/${jobid}/${usrid}`,obj)
      .then((res)=>{
        toast.success(res.data);
      })
      .catch((err)=>{
        toast.error(err.response.data);
      });
  }

  return (
    <div className="p-6 min-h-screen bg-gradient-to-br from-[#1e1e2f] via-[#232342] to-[#0f0f17]">
      <h1 className="text-5xl font-extrabold mb-12 text-center bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400 bg-clip-text text-transparent drop-shadow-lg">
        View Part-Time Jobs
      </h1>

      {jobslist.length === 0 ? (
        <p className="text-center text-gray-400 text-xl">No jobs found.</p>
      ) : (
        <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {jobslist.map((job) => (
            <div
              key={job.jobid}
              className="backdrop-blur-xl bg-white/10 p-6 rounded-3xl shadow-2xl border border-white/20
                         hover:shadow-[0_15px_40px_rgba(255,215,0,0.4)] hover:-translate-y-3 transform transition-all duration-500"
            >
              {/* Job Title & Type */}
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold text-purple-300 drop-shadow-md text-nowrap">{job.title}</h2>
                <span className="text-sm font-semibold text-white  px-3 py-1 shadow-md">
                  {job.jobtype}
                </span>
              </div>

              {/* Description */}
             <p className="text-gray-200 mb-4 text-justify leading-relaxed">{job.description}</p>


              {/* Job Details */}
              <div className="space-y-2 mb-4 text-gray-300">
                <p className="flex items-center gap-2"><FaMapMarkerAlt className="text-yellow-400"/> {job.location}</p>
                <p className="flex items-center gap-2"><BiRupee  className="text-green-400"/> {job.salary}</p>
                <p className="flex items-center gap-2"><FaClock className="text-purple-400"/> {job.shifts} Shift</p>
              </div>

              {/* Skills */}
              <div className="flex flex-wrap gap-2 mb-4">
                {job.requiredskills ? (
                  job.requiredskills.split(",").map((skill, index) => (
                    <span
                      key={index}
                      className="bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400 text-white px-3 py-1 rounded-full text-sm font-medium shadow-sm"
                    >
                      {skill}
                    </span>
                  ))
                ) : (
                  <span className="text-gray-500">No skills listed</span>
                )}
              </div>
                     <div className="flex gap-4 mt-6">
                 
             <button className="flex-1 bg-green-500/80 hover:bg-green-500 text-white py-2 rounded-xl shadow-lg 
                                 backdrop-blur-md active:scale-95 transition duration-300"
                          onClick={()=>addjobapplications(job.jobid)}
                                 >
                Apply for Job
              </button>

                 <button className="flex-1 bg-red-500/80 hover:bg-red-500 text-white py-2 rounded-xl shadow-lg 
                                 backdrop-blur-md active:scale-95 transition duration-300"
                          onClick={()=>canceljobapplications(job.jobid)}
                                 >
                Cancel Job
              </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
