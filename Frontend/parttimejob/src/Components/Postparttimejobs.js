import axios from "axios";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

export default function Postparttimejobs() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("");
  const [requiredskills, setRequiredskills] = useState([]);
  const[jobtypelist,setJobtypelist]=useState([]);
  const [salary, setSalary] = useState("");
  const [shifts, setShifts] = useState("");
  const emplyid = sessionStorage.getItem("emplyid");
  const[selectedjobtype,setSelectedjobtype]=useState('');
  const[physicalcapability,setPhysicalcapability]=useState('');

  useEffect(()=>{
    displayalljobtypes();
  },[])

  function displayalljobtypes()  /* Display All Jobtypes */
  {
      axios
      .get("http://localhost:8080/displayalljobtypes")
      .then((res) => {
        setJobtypelist(res.data);
      })
      .catch((err) => {
        toast.error(err.response?.data);
      });
  }

  // Post Job Function
  function postjobs() {
    if (!title || !description || !location || !requiredskills.length || !salary || !shifts||!physicalcapability) {
      toast.warning("Please fill all required fields!");
      return;
    }

   const obj = { 
  title, 
  description, 
  physicalcapability,
  location, 
  requiredskills: requiredskills.join(","),   // ← convert array to string
  salary, 
  shifts,
  jobtype: { jobtypeid: selectedjobtype }
};


    axios
      .post(`http://localhost:8080/postjobs/${emplyid}/${selectedjobtype}`, obj)
      .then((res) => {
        toast.success(res.data);
        clearAll();
      })
      .catch((err) => {
        toast.error(err.response?.data);
      });
  }

  function clearAll() {
    setTitle("");
    setDescription("");
    setLocation("");
    setRequiredskills([]);
    setSalary("");
    setShifts("");
    setSelectedjobtype("");
    setPhysicalcapability("");
  }

  const skillsList = [
    "Communication Skills",
    "Technical Skills",
    "Customer Handling",
    "MS Office",
    "Typing Skills",
    "Sales Skills",
    "Problem Solving",
    "Team Work",
    "Basic Computer Knowledge",
  ];

  const shiftsList = ["Morning", "Evening", "Night"];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1e1e2f] via-[#2c2c54] to-[#1e1e2f] flex items-center justify-center p-6">
      <div className="w-full max-w-4xl bg-white/10 backdrop-blur-2xl border border-white/20 rounded-3xl shadow-2xl p-10 animate-[fadeIn_0.7s_ease]">
        <h1 className="text-center text-5xl font-extrabold text-yellow-300 drop-shadow-lg tracking-wider">
          Post Part-Time Jobs
        </h1>
        <p className="text-center mt-3 text-white/80 text-md">
          Create job listings and hire skilled part-time workers instantly
        </p>

        <form className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-7">

           {/* Jobtypes */}
          <div className="col-span-2">
            <label className="font-semibold text-white">Job Types</label>
            <select
              value={selectedjobtype}
              onChange={(e) => setSelectedjobtype(e.target.value)}
              className="w-full mt-2 px-4 py-3 rounded-xl bg-white/20 border border-white/40 outline-none text-black placeholder-gray-700 
              shadow-lg focus:ring-4 focus:ring-yellow-400 focus:bg-white transition"
            >
              <option value={0}>--Choose Options--</option>
              {
                jobtypelist.map((item)=>(
                  <option value={item.jobtypeid}>{item.jobtypeid}-{item.jobtype}</option>
                ))
              }
              </select>
          </div>


          {/* Job Title */}
          <div className="col-span-2">
            <label className="font-semibold text-white">Job Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter job title"
              className="w-full mt-2 px-4 py-3 rounded-xl bg-white/20 border border-white/40 outline-none text-black placeholder-gray-700 
              shadow-lg focus:ring-4 focus:ring-yellow-400 focus:bg-white transition"
            />
          </div>

          {/* Description */}
          <div className="col-span-2">
            <label className="font-semibold text-white">Description</label>
            <textarea
              rows={5}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Job description"
              className="w-full mt-2 px-4 py-3 rounded-xl bg-white/20 border border-white/40 outline-none text-black placeholder-gray-700 
              shadow-lg focus:ring-4 focus:ring-yellow-400 focus:bg-white transition"
            />
          </div>

          {/* Location */}
          <div>
            <label className="font-semibold text-white">Location</label>
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Job location"
              className="w-full mt-2 px-4 py-3 rounded-xl bg-white/20 border border-white/40 outline-none text-black placeholder-gray-700 
              shadow-lg focus:ring-4 focus:ring-yellow-400 focus:bg-white transition"
            />
          </div>

          {/* Salary */}
          <div>
            <label className="font-semibold text-white">Salary</label>
            <input
              type="text"
              value={salary}
              onChange={(e) => setSalary(e.target.value)}
              placeholder="Salary (per hour / month)"
              className="w-full mt-2 px-4 py-3 rounded-xl bg-white/20 border border-white/40 outline-none text-black placeholder-gray-700 
              shadow-lg focus:ring-4 focus:ring-yellow-400 focus:bg-white transition"
            />
          </div>

          {/* Required Skills */}
          <div className="col-span-2">
            <label className="font-semibold text-white">Required Skills</label>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-3">
              {skillsList.map((skill, index) => (
                <label
                  key={index}
                  className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-xl border border-white/30 text-white cursor-pointer hover:bg-white/20 transition"
                >
                  <input
                    type="checkbox"
                    value={skill}
                    checked={requiredskills.includes(skill)}
                    onChange={(e) => {
                      if (e.target.checked) {
                        setRequiredskills([...requiredskills, skill]);
                      } else {
                        setRequiredskills(requiredskills.filter((s) => s !== skill));
                      }
                    }}
                  />
                  {skill}
                </label>
              ))}
            </div>
          </div>

          {/* Shifts */}
          <div className="col-span-2">
            <label className="font-semibold text-white">Shifts</label>
            <div className="mt-3 flex gap-4">
              {shiftsList.map((shift, index) => (
                <label
                  key={index}
                  className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-xl border border-white/30 text-white cursor-pointer hover:bg-white/20 transition"
                >
                  <input
                    type="radio"
                    name="shifts"
                    value={shift}
                    checked={shifts === shift}
                    onChange={(e) => setShifts(e.target.value)}
                  />
                  {shift} Shift
                </label>
              ))}
            </div>
          </div>


           {/* Physical Capability */}
            <div>
              <label className="font-semibold block mb-2">Physically Capable?</label>
              <div className="flex gap-6">
                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="physicalcapability"
                    value="Yes"
                    checked={physicalcapability === "Yes"}
                    onChange={(e) => setPhysicalcapability(e.target.value)}
                  />
                  Yes
                </label>

                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="physicalcapability"
                    value="No"
                    checked={physicalcapability === "No"}
                    onChange={(e) => setPhysicalcapability(e.target.value)}
                  />
                  No
                </label>
              </div>
            </div>

          {/* Submit Button */}
          <div className="col-span-2 mt-5">
            <button
              type="button"
              onClick={postjobs}
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-yellow-400 to-orange-500 text-black font-extrabold text-xl
              shadow-2xl hover:scale-[1.05] hover:shadow-yellow-500/50 transition-all duration-300"
            >
              Submit Job
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}
