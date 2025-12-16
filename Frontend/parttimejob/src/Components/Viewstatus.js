import axios from "axios";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

export default function Viewstatus() {
  const [emplist, setEmplist] = useState({});
  const emplyid = sessionStorage.getItem("emplyid");

  useEffect(() => {
    getemployer1();
  }, []);

  function getemployer1() {
    axios
      .get(`http://localhost:8080/getemployer1/${emplyid}`)
      .then((res) => {
        setEmplist(res.data);
      })
      .catch((err) => {
        toast.error(err.response?.data || "Something went wrong");
      });
  }

  return (
    <>
      <div className="min-h-screen flex items-center bg-gradient-to-br from-[#101021] via-[#1b1b32] to-[#000000] p-1">

        {/* Glass Card */}
        <div className="max-w-lg backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-3 shadow-2xl 
                        hover:shadow-[0_10px_50px_rgba(0,0,0,0.6)] transition-all duration-500">

          {/* Profile Image */}
          <div className="flex justify-center">
            <img
              src={emplist.pic}
              className="w-32 h-32 rounded-full border-4 border-cyan-400 shadow-lg object-cover"
              alt="Employer"
            />
          </div>

          {/* Name */}
          <h1 className="text-center text-3xl font-extrabold text-transparent bg-gradient-to-r from-pink-400 to-cyan-400 bg-clip-text mt-4 tracking-wide drop-shadow-md">
            {emplist.empname}
          </h1>

          {/* Status Badge */}
          <div className="mt-6 flex justify-center">
            <span
              className={`px-5 py-2 rounded-full text-lg font-semibold shadow-lg 
              ${
                emplist.status === "Approved"
                  ? "bg-green-500/80 text-white"
                  : emplist.status === "Rejected"
                  ? "bg-red-500/80 text-white"
                  : "bg-yellow-500/80 text-white"
              }`}
            >
              {emplist.status || "Loading..."}
            </span>
          </div>

          {/* Details */}
          <div className="mt-8 space-y-4 text-gray-200 text-lg">

            <p>
              <span className="font-bold text-cyan-300">Employer ID:</span>{" "}
              {emplist.empid}
            </p>

            <p>
              <span className="font-bold text-cyan-300">Email:</span>{" "}
              <span className="bg-white/10 px-2 py-1 rounded-md">{emplist.emailid}</span>
            </p>

            <p>
              <span className="font-bold text-cyan-300">Phone:</span>{" "}
              <span className="bg-white/10 px-2 py-1 rounded-md">{emplist.phoneno}</span>
            </p>

            <p>
              <span className="font-bold text-cyan-300">Location:</span>{" "}
              {emplist.address}
            </p>
          </div>

          {/* Footer */}
            {emplist.status==="Approved" ? (
              <div className="mt-10 text-center">
            <p className="text-sm font-bold text-green-400 italic">
              Thanks for registering with us. Stay connected!
            </p>
          </div>
            ):(
              <div className="mt-10 text-center">
            <p className="text-sm font-bold text-red-400 italic">
              Sorry for the Rejection.Better luck next time !
            </p>
          </div>
            )}
        </div>
      </div>
    </>
  );
}
