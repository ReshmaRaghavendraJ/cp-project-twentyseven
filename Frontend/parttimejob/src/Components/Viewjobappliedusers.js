import axios from "axios";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

export default function Viewjobappliedusers() {
  const [appliedjoblist, setAppliedjoblist] = useState([]);
  const emplyid = sessionStorage.getItem("emplyid");

  useEffect(() => {
    if (emplyid) getAppliedUsers(emplyid);
    else toast.error("Employer not logged in");
  }, [emplyid]);

  const getAppliedUsers = (empid) => {
    axios.get(`http://localhost:8080/getemployer/${empid}`)
      .then(res => setAppliedjoblist(res.data))
      .catch(() => toast.error("Failed to load applied users"));
  };

  return (
    <div className="p-4 min-h-screen bg-gradient-to-br from-[#1e1e2f] via-[#232342] to-[#0f0f17]">
      <h1 className="text-4xl font-extrabold mb-12 text-center 
                     bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400 
                     bg-clip-text text-transparent drop-shadow-lg">
        Job Applied Users
      </h1>

      {appliedjoblist.length === 0 && (
        <p className="text-center text-gray-300 text-lg">No users have applied yet.</p>
      )}

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {appliedjoblist.map((app) => (
          <div key={app.applicationid} className="backdrop-blur-xl bg-white/10 p-6 rounded-3xl shadow-2xl border border-white/20 hover:-translate-y-2 transition-all duration-500">
            
            {/* User Image */}
            <div className="flex justify-center mb-5">
              <img 
                src={app.pic}
                alt="User" 
                className="w-28 h-28 rounded-full object-cover border-4 border-purple-400 shadow-lg" 
              />
            </div>

            {/* User Name */}
            <h2 className="text-center text-2xl font-bold text-white mb-4">{app.username}</h2>

            {/* User Details */}
            <div className="space-y-3 text-gray-200 text-sm">
              <p><b>Job Title:</b> {app.title}</p>
              <p><b>Age:</b> {app.age}</p>
              <p><b>Job Location:</b> {app.location}</p>
                 <p><b>Physical Capability:</b> {app.physicalcapability}</p>
              <p><b>Email:</b> {app.email}</p>
              <p><b>Mobile:</b> {app.phoneno}</p>
              <p><b>Applied Date:</b> {new Date(app.applieddate).toLocaleString()}</p>
              <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold
                ${app.status === "Applied" ? "bg-yellow-400/30 text-yellow-300" 
                : app.status === "Approved" ? "bg-green-400/30 text-green-300" 
                : "bg-red-400/30 text-red-300"}`}>
                {app.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
