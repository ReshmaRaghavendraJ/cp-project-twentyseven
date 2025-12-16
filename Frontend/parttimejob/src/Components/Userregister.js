import { useState } from "react";
import Navbarss from "./Navbarss";
import axios from "axios";
import { toast } from "react-toastify";

export default function Userregister() {
  const [username, setUsername] = useState("");
  const [emailid, setEmailid] = useState("");
  const [password, setPassword] = useState("");

  function Registeruser(e) {
    e.preventDefault();
    const obj = { username, emailid, password };

    axios
      .post("http://localhost:8080/Registeruser", obj)
      .then((res) => {
        toast.success(res.data);
        clearAll();
      })
      .catch((err) => {
        toast.error(err.response.data);
      });
  }


  function clearAll()
  {
        setEmailid("");
        setPassword("");
        setUsername("");
  }

  return (
    <>
      <Navbarss />

      {/* Background Image */}
      <div
        className="min-h-screen flex items-center justify-center px-4 py-10 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://plus.unsplash.com/premium_photo-1664302091622-32248181a4b6?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cmVnaXN0ZXJ8ZW58MHx8MHx8fDA%3D')",
        }}
      >
        {/* Glass Card */}
        <div className="w-full max-w-md bg-white/20 backdrop-blur-xl shadow-2xl border border-white/30 rounded-3xl p-8 text-white animate-[fadeIn_0.8s_ease]">

          <h1 className="text-center text-3xl font-extrabold bg-gradient-to-r from-red-600 to-orange-400 bg-clip-text text-transparent drop-shadow-lg">
            User Registration
          </h1>

          <p className="text-center text-sm mt-2 text-black/80">
            Create your student account to apply for part-time jobs
          </p>

          {/* Form */}
          <form className="mt-8 space-y-5">

            {/* Name */}
            <div>
              <label className="font-semibold">Full Name</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full mt-1 px-4 py-3 rounded-xl bg-white/30 border border-white/40 outline-none 
                          text-black shadow-md focus:ring-2 focus:ring-yellow-300 placeholder-gray-600"
                placeholder="Enter your name"
              />
            </div>

            {/* Email */}
            <div>
              <label className="font-semibold">Email ID</label>
              <input
                type="email"
                value={emailid}
                onChange={(e) => setEmailid(e.target.value)}
                className="w-full mt-1 px-4 py-3 rounded-xl bg-white/30 border border-white/40 outline-none 
                          text-black shadow-md focus:ring-2 focus:ring-yellow-300 placeholder-gray-600"
                placeholder="example@gmail.com"
              />
            </div>

            {/* Password */}
            <div>
              <label className="font-semibold">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full mt-1 px-4 py-3 rounded-xl bg-white/30 border border-white/40 outline-none 
                          text-black shadow-md focus:ring-2 focus:ring-yellow-300 placeholder-gray-600"
                placeholder="*****"
              />
            </div>

            {/* Button */}
            <button
              type="button"
              onClick={Registeruser}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-yellow-400 to-orange-500 
                        text-black font-bold text-lg shadow-xl hover:scale-105 hover:shadow-2xl 
                        transition-transform duration-200"
            >
              Register Now
            </button>
          </form>
        </div>
      </div>
    </>
  );
}
