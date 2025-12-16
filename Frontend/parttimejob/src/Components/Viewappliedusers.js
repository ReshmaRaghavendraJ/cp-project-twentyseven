import axios from "axios";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

export default function Viewappliedusers() {
  const [appliedjoblist, setAppliedjoblist] = useState([]);

  useEffect(() => {
    displayalljobapp();
  }, []);

  function displayalljobapp() {
    axios
      .get("http://localhost:8080/displayalljobapp")
      .then((res) => {
        setAppliedjoblist(res.data);
      })
      .catch((err) => {
        toast.error(err.response?.data);
      });
  }

  return (
    <>
      <div className="p-4 min-h-screen bg-gradient-to-br from-[#1e1e2f] via-[#232342] to-[#0f0f17]">

        {/* Heading */}
        <h1 className="text-4xl font-extrabold mb-12 text-center 
                       bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400 
                       bg-clip-text text-transparent drop-shadow-lg">
          Job Applied Users
        </h1>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {appliedjoblist.map((app) => (
            <div
              key={app.applicationid}
              className="backdrop-blur-xl bg-white/10 p-6 rounded-3xl shadow-2xl 
                         border border-white/20 hover:shadow-[0_8px_30px_rgba(0,0,0,0.5)] 
                         hover:-translate-y-2 transition-all duration-500"
            >
              {/* User Image */}
              <div className="flex justify-center mb-5">
                <img
                  src={app.pic }
                  alt="User"
                  className="w-28 h-28 rounded-full object-cover 
                             border-4 border-purple-400 shadow-lg"
                />
              </div>

              {/* User Name */}
              <h2 className="text-center text-2xl font-bold text-white mb-4">
                {app.username}
              </h2>

              {/* Details */}
              <div className="space-y-3 text-gray-200 text-sm">
                <p>
                  <span className="font-semibold text-purple-300">
                    Application ID:
                  </span>{" "}
                  {app.applicationid}
                </p>

                <p>
                  <span className="font-semibold text-purple-300">
                    Job Title:
                  </span>{" "}
                  {app.title}
                </p>

                <p>
                  <span className="font-semibold text-purple-300">
                    Email:
                  </span>{" "}
                  <span className="bg-purple-200/30 text-purple-200 px-2 py-1 rounded-md">
                    {app.email}
                  </span>
                </p>

                <p>
                  <span className="font-semibold text-purple-300">
                    Mobile:
                  </span>{" "}
                  <span className="bg-green-200/30 text-green-200 px-2 py-1 rounded-md">
                    {app.phoneno}
                  </span>
                </p>

                <p>
                  <span className="font-semibold text-purple-300">
                    Age:
                  </span>{" "}
                  <span className="bg-green-200/30 text-green-200 px-2 py-1 rounded-md">
                    {app.age}
                  </span>
                </p>

                <p>
                  <span className="font-semibold text-purple-300">
                    Location:
                  </span>{" "}
                  <span className="bg-green-200/30 text-green-200 px-2 py-1 rounded-md">
                    {app.location}
                  </span>
                </p>

                   <p>
                  <span className="font-semibold text-purple-300">
                    Physical Capability:
                  </span>{" "}
                  <span className="bg-green-200/30 text-green-200 px-2 py-1 rounded-md">
                    {app.physicalcapability} 
                  </span>
                </p>

                <p>
                  <span className="font-semibold text-purple-300">
                    Applied Date:
                  </span>{" "}
                  {app.applieddate}
                </p>

                <p>
                  <span className="font-semibold text-purple-300">
                    Status:
                  </span>{" "}
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold
                      ${
                        app.status === "Applied"
                          ? "bg-yellow-400/30 text-yellow-300"
                          : app.status === "Approved"
                          ? "bg-green-400/30 text-green-300"
                          : "bg-red-400/30 text-red-300"
                      }`}
                  >
                    {app.status}
                  </span>
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
