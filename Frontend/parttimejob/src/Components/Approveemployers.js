import axios from "axios";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

export default function Approveemployers() {
  const [employerlist, setEmployerlist] = useState([]);

  useEffect(() => {
    displayallemployer();
  }, []);

  function displayallemployer() {
    axios
      .get("http://localhost:8080/displayallemployer")
      .then((res) => {
        setEmployerlist(res.data);
      })
      .catch((err) => {
        toast.error(err.response?.data || "Something went wrong");
      });
  }

  function approveemployer(id)  /* Approve Employer */
  {
        axios
      .put(`http://localhost:8080/approveemployer/${id}`)
      .then((res) => {
        toast.success(res.data);
      })
      .catch((err) => {
        toast.error(err.response?.data);
      });
  }


  function rejectemployer(id)  /* Reject Employer */
  {
        axios
      .put(`http://localhost:8080/rejectemployer/${id}`)
      .then((res) => {
        toast.success(res.data);
      })
      .catch((err) => {
        toast.error(err.response?.data);
      });
  }

  return (
  <>
    <div className="p-4 min-h-screen bg-gradient-to-br from-[#1e1e2f] via-[#232342] to-[#0f0f17]">

      <h1 className="text-4xl font-extrabold mb-12 text-center bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400 bg-clip-text text-transparent drop-shadow-lg">
        Employer Verification
      </h1>

      {/* Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {employerlist.map((emp) => (
          <div
            key={emp.empid}
            className="backdrop-blur-xl bg-white/10 p-6 rounded-3xl shadow-2xl border border-white/20 
                       hover:shadow-[0_8px_30px_rgba(0,0,0,0.5)] hover:-translate-y-2 
                       transition-all duration-500"
          >
            {/* Image */}
            <div className="flex justify-center mb-5">
              <img
                src={emp.pic}
                alt="Employer"
                className="w-28 h-28 rounded-full object-cover border-4 border-purple-400 shadow-lg"
              />
            </div>

            {/* Company Name */}
            <h2 className="text-center text-2xl font-bold text-white tracking-wide mb-4 drop-shadow-md">
              {emp.empname}
            </h2>

            {/* Info */}
            <div className="space-y-3 text-gray-200">

              <p>
                <span className="font-semibold text-purple-300">Employer Id:</span> {emp.empid}
              </p>

              <p>
                <span className="font-semibold text-purple-300">Email: </span>
                <span className="bg-purple-200/30 text-purple-200 px-2 py-1 rounded-md text-sm">
                  {emp.emailid}
                </span>
              </p>

              <p>
                <span className="font-semibold text-purple-300">Mobile: </span>
                <span className="bg-green-200/30 text-green-200 px-2 py-1 rounded-md text-sm">
                  {emp.phoneno}
                </span>
              </p>

              <p>
                <span className="font-semibold text-purple-300">Location: </span>
                {emp.address}
              </p>
               <p>
                <span className="font-semibold text-purple-300">Status: </span>
                {emp.status}
              </p>
            </div>

            {/* Buttons */}
            <div className="flex gap-4 mt-6">
             
              { emp.status==="Applied" && (
                 <>
              <button className="flex-1 bg-green-500/80 hover:bg-green-500 text-white py-2 rounded-xl shadow-lg 
                                 backdrop-blur-md active:scale-95 transition duration-300"
                                 onClick={()=>approveemployer(emp.empid)}
                                 >
                Approve
              </button>

              <button className="flex-1 bg-red-500/80 hover:bg-red-500 text-white py-2 rounded-xl shadow-lg 
                                 backdrop-blur-md active:scale-95 transition duration-300"
                                 onClick={()=>rejectemployer(emp.empid)}
                                 >
                Reject
              </button>
                 </>
                 )}

                 {emp.status==="Approved" &&(
                    <button className="flex-1 bg-red-500/80 hover:bg-red-500 text-white py-2 rounded-xl shadow-lg 
                                 backdrop-blur-md active:scale-95 transition duration-300"
                                 onClick={()=>rejectemployer(emp.empid)}
                                 >
                Reject
              </button>
                 )}

                 {emp.status==="Rejected" &&(
                  <button className="flex-1 bg-green-500/80 hover:bg-green-500 text-white py-2 rounded-xl shadow-lg 
                                 backdrop-blur-md active:scale-95 transition duration-300"
                                 onClick={()=>approveemployer(emp.empid)}
                                 >
                Approve
              </button>
                 )}
            </div>
          </div>
        ))}
      </div>
    </div>
  </>
)
}
