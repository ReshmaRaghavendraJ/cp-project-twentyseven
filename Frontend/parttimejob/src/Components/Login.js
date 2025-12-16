import { Link, useNavigate } from "react-router-dom";
import Navbarss from "./Navbarss";
import { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

export default function Login() {
  const usertypes = ["Admin","Employer","User"];
  const [emailid, setEmailid] = useState("");
  const [password, setPassword] = useState("");
  const [selecteduser, setSelecteduser] = useState("");

  const navigate = useNavigate();

  const handlelogin = (e) => {
    e.preventDefault(); // Prevent page reload!
    debugger

    if (!selecteduser || selecteduser === "--Choose Options--") {
      toast.error("Please select a user type!");
      return;
    }
    if (!emailid) {
      toast.error("Email is required!");
      return;
    }
    if (!password) {
      toast.error("Password is required!");
      return;
    }

    let url = "";
    let storageKey = "";
    let navigateTo = "";

    if (selecteduser.toLowerCase() === "admin") {
      url = `http://localhost:8080/adminlogincheck/${emailid}/${password}`;
      storageKey = "admnid";
      navigateTo = "/Admindashboard";
    }  if (selecteduser.trim().toLowerCase() === "employer") {
      url = `http://localhost:8080/employerlogincheck/${emailid}/${password}`;
      storageKey = "emplyid";
      navigateTo = "/Employerdashboard";
    } if (selecteduser.toLowerCase() === "user") {
      url = `http://localhost:8080/userlogincheck/${emailid}/${password}`;
      storageKey = "usrid";
      navigateTo = "/Userdashboard";
    }

    axios
      .get(url)
      .then((res) => {
        sessionStorage.setItem(storageKey, Object.values(res.data)[0]);
        toast.success("Login Successful!");
        navigate(navigateTo);
      })
      .catch((err) => {
        toast.error(err.response.data || "Login failed!");
      });
  };

  return (
    <>
      <Navbarss />

      <div
        className="min-h-screen flex items-center justify-center w-full 
      bg-gradient-to-br from-black via-gray-500 to-gray-900 p-4"
      >
        <div
          className="bg-white/20 backdrop-blur-xl 
        shadow-2xl rounded-2xl px-10 py-8 w-full max-w-md 
        border border-white/20"
        >
          <h1 className="text-3xl font-bold text-center mb-6 text-white drop-shadow-md">
            Welcome Back!
          </h1>

          <form onSubmit={handlelogin} className="space-y-5">
            {/* UserType */}
            <div>
              <label
                htmlFor="usertype"
                className="block text-sm font-medium text-white mb-2 drop-shadow"
              >
                Select User Type
              </label>

              <select
                value={selecteduser}
                onChange={(e) => setSelecteduser(e.target.value)}
                className="w-full px-3 py-2 rounded-md bg-white/30 text-white 
                border border-white/40 shadow focus:outline-none 
                focus:ring-2 focus:ring-purple-300"
              >
                <option>--Choose Options--</option>
                {usertypes.map((item, index) => (
                  <option key={index} className="text-black">
                    {item}
                  </option>
                ))}
              </select>
            </div>

            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-white mb-2 drop-shadow"
              >
                Email Address
              </label>
              <input
                type="text"
                value={emailid}
                onChange={(e) => setEmailid(e.target.value)}
                className="rounded-md w-full px-3 py-2 border border-white/40 
                bg-white/30 text-white placeholder-gray-200 shadow 
                focus:outline-none focus:ring-2 focus:ring-purple-300"
                placeholder="your@gmail.com"
              />
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-white mb-2 drop-shadow"
              >
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="rounded-md w-full px-3 py-2 border border-white/40 
                bg-white/30 text-white placeholder-gray-200 shadow 
                focus:outline-none focus:ring-2 focus:ring-purple-300"
                placeholder="******"
              />
            </div>

            {/* Create Account */}
            <div className="flex justify-end">
              <Link
                to="/Register"
                className="text-xs text-white font-semibold hover:underline drop-shadow"
              >
                Create Account
              </Link>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              className="w-full py-2 px-4 rounded-md shadow-lg 
              text-sm font-semibold text-white bg-black 
              hover:bg-white hover:text-black transition-all 
              transform hover:scale-[1.03] active:scale-95"
            >
              Login
            </button>
          </form>
        </div>
      </div>
    </>
  );
}
