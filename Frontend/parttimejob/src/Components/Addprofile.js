import { useState } from "react";
import { toast } from "react-toastify";
import axios from "axios";

export default function Addprofile() {
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [location, setLocation] = useState("");
  const [physicalcapability, setPhysicalcapability] = useState("");
  const [phoenno, setPhoenno] = useState("");
  const [pic, setPic] = useState("");
  const usrid=sessionStorage.getItem('usrid');

  const Image = (e) => {
    const file = e.target.files[0];
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => setPic(reader.result);
  };

  function adduserprofile() {
    const obj = { age, location, gender, physicalcapability, pic, phoenno };

    axios
      .post(`http://localhost:8080/adduserprofile/${usrid}`, obj)
      .then((res) => {
        toast.success(res.data);
        clearAll();
      })
      .catch((err) => {
        toast.error(err.response?.data || "Error occurred");
      });
  }

  function clearAll() {
    setAge("");
    setGender("");
    setLocation("");
    setPhoenno("");
    setPhysicalcapability("");
    setPic("");
  }

  return (
    <>
      <div className="min-h-screen flex items-center justify-center px-4 py-10 bg-gradient-to-br from-[#1e1e2f] via-[#232342] to-[#0f0f17]">

        <div className="w-full max-w-3xl bg-white/15 backdrop-blur-2xl shadow-2xl border border-white/20 rounded-3xl p-8 text-white">

          <h1 className="text-center text-4xl font-extrabold bg-gradient-to-r from-pink-600 to-purple-400 bg-clip-text text-transparent">
            Add User Profile
          </h1>

          <form className="mt-8 space-y-5">

            {/* Age */}
            <div>
              <label className="font-semibold">Age</label>
              <input
                type="number"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                className="w-full mt-1 px-4 py-3 rounded-xl bg-white/30 text-black"
              />
            </div>

            {/* Location */}
            <div>
              <label className="font-semibold">Location</label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full mt-1 px-4 py-3 rounded-xl bg-white/30 text-black"
              />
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

            {/* Phone */}
            <div>
              <label className="font-semibold">Phone Number</label>
              <input
                type="text"
                value={phoenno}
                onChange={(e) => setPhoenno(e.target.value)}
                placeholder="9876543210"
                className="w-full mt-1 px-4 py-3 rounded-xl bg-white/30 text-black"
              />
            </div>

            {/* Gender */}
            <div>
              <label className="font-semibold block mb-2">Gender</label>
              <div className="flex gap-6">
                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="gender"
                    value="Male"
                    checked={gender === "Male"}
                    onChange={(e) => setGender(e.target.value)}
                  />
                  Male
                </label>

                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="gender"
                    value="Female"
                    checked={gender === "Female"}
                    onChange={(e) => setGender(e.target.value)}
                  />
                  Female
                </label>
              </div>
            </div>

            {/* Photo */}
            <div>
              <label className="font-semibold">Upload Photo</label>
              <input
                type="file"
                accept="image/*"
                onChange={Image}
                className="w-full mt-1 px-4 py-3 rounded-xl bg-white/30 text-black"
              />
            </div>

            <button
              type="button"
              onClick={adduserprofile}
              className="w-full py-3 mt-5 rounded-xl bg-gradient-to-r from-yellow-400 to-orange-500 
                         text-black font-bold text-lg hover:scale-105 transition"
            >
              Submit
            </button>

          </form>
        </div>
      </div>
    </>
  );
}
