import axios from "axios";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

export default function Addjobtypes() {
  const [jobtype, setJobtype] = useState("");
  const [jobtypeslist, setJobtypeslist] = useState([]);
  const [hideform, setHideform] = useState(false);

  useEffect(() => {
    displayalljobtypes();
  }, []);

  function addjobtypes(e) {
    e.preventDefault();

    if (jobtype.trim() === "") {
      toast.warning("Jobtype cannot be empty!");
      return;
    }

    const obj = { jobtype };

    axios
      .post("http://localhost:8080/addjobtypes", obj)
      .then((res) => {
        toast.success(res.data);
        setJobtype("");
        setHideform(true);
        displayalljobtypes();
      })
      .catch((err) => {
        toast.error(err.response?.data);
      });
  }

  function displayalljobtypes() {
    axios
      .get("http://localhost:8080/displayalljobtypes")
      .then((res) => {
        setJobtypeslist(res.data);
        setHideform(true);
      })
      .catch((err) => {
        toast.error(err.response?.data);
      });
  }

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-[#1e1e2f] via-[#2c2c54] to-[#1e1e2f] flex items-center justify-center p-6">

        <div className="w-full max-w-5xl bg-white/10 backdrop-blur-2xl border border-white/20 rounded-3xl shadow-2xl p-10 animate-[fadeIn_0.7s_ease]">

          <h1 className="text-center text-3xl font-extrabold text-purple-400 drop-shadow-lg tracking-wider">
            Add Job Types
          </h1>

          <p className="text-center mt-3 text-white/80 text-md">
            Add and view all available job categories in the system
          </p>

          {/* Layout */}
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-10">

            {/* Add Job Type Form */}
            <div className="bg-white/10 p-6 rounded-2xl border border-white/20 shadow-xl">

              <h2 className="text-2xl font-bold text-purple-400 drop-shadow mb-3">
                ➕ Add New Job Type
              </h2>

              <form onSubmit={addjobtypes}>
                <label className="font-semibold text-white text-sm">
                  Job Type Name
                </label>

                <input
                  type="text"
                  value={jobtype}
                  onChange={(e) => setJobtype(e.target.value)}
                  placeholder="Enter job type"
                  className="w-full mt-2 px-4 py-3 rounded-xl bg-white/20 border border-white/40 outline-none text-black placeholder-gray-700 
                  shadow-lg focus:ring-4 focus:ring-yellow-400 focus:bg-white transition mb-4"
                />

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-yellow-400 to-orange-500 text-black font-bold text-lg
                  shadow-xl hover:scale-105 hover:shadow-yellow-500/50 transition-all duration-300"
                >
                  Add Job Type +
                </button>
              </form>

        

            </div>

            {/* Job Types Table */}
            {hideform && (
              <div className="bg-white/10 p-6 rounded-2xl border border-white/20 shadow-xl">

                <h2 className="text-2xl font-bold text-purple-400 drop-shadow mb-3">
                  📋 Job Types List
                </h2>

                <div className="overflow-x-auto border border-white/20 rounded-xl">
                  <table className="min-w-full text-sm text-white">
                    <thead className="bg-purple-400 text-black">
                      <tr>
                        <th className="px-4 py-3 text-left">Job Type ID</th>
                        <th className="px-4 py-3 text-left">Job Type Name</th>
                      </tr>
                    </thead>

                    <tbody>
                      {jobtypeslist.length > 0 ? (
                        jobtypeslist.map((item, index) => (
                          <tr key={index} className="border-b border-white/20 hover:bg-white/10 transition">
                            <td className="px-4 py-3">{item.jobtypeid}</td>
                            <td className="px-4 py-3 font-semibold">{item.jobtype}</td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan="2" className="text-center py-4 text-white/70">
                            No job types added yet.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>

              </div>
            )}

          </div>

        </div>
      </div>
    </>
  );
}
