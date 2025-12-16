import axios from "axios";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

export default function Updatepasswd() 
{
  const[userlist,setUserlist]=useState({});
  const usrid = sessionStorage.getItem('usrid');
  const[password,setPassword]=useState('');
  const[confirmpassword,setConfirmpassword]=useState('');

 useEffect(()=>{
    getuser();
  },[])

  function getuser() /* Assign Values for Update Password */
  {
      axios
      .get(`http://localhost:8080/getuser/${usrid}`)
      .then((res) => {
        setUserlist(res.data.password);
      })
      .catch((err) => {
        toast.error(err.response?.data);
      });
  }


  function Updatepasswd()  /* Update Password */
  {
    if(password!==confirmpassword)
    {
      toast.error("New password and confirm password do not match!");
      return;
    }
    const obj={password};
       axios
      .put(`http://localhost:8080/Updatepasswd/${usrid}`,obj)
      .then((res) => {
        toast.success(res.data);
        getuser();
      })
      .catch((err) => {
        toast.error(err.response?.data);
      });
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1e1e2f] via-[#2c2c54] to-[#1e1e2f] flex items-center justify-center p-6">
      <div className="w-full max-w-4xl bg-white/10 backdrop-blur-2xl border border-white/20 rounded-3xl shadow-2xl p-10 animate-[fadeIn_0.7s_ease]">
        <h1 className="text-center text-5xl font-extrabold text-purple-300 drop-shadow-lg tracking-wider">
        Update Password
        </h1>
        <p className="text-center mt-3 text-white/80 text-md">
          Updatethe passwordof Users instantly
        </p>

        <form className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-7">

         
          <div className="col-span-2">
             <label className="block text-white-700 font-semibold mb-1">
              Current Password
            </label>
            <input
              type="password"
              placeholder="Enter current password"
              value={userlist}
              onChange={(e)=>setPassword(e.target.value)}
              className="w-full px-4 py-2 border text-black border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>


         
          <div className="col-span-2">
              <label className="block text-white-700 font-semibold mb-1">
              New Password
            </label>
            <input
              type="password"
              placeholder="Enter new password"
              value={password}
              onChange={(e)=>setPassword(e.target.value)}
              className="w-full px-4 py-2 border text-black border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

        
          <div className="col-span-2">
            <label className="block text-white-700 font-semibold mb-1">
              Confirm New Password
            </label>
            <input
              type="password"
              placeholder="Confirm new password"
              value={confirmpassword}
              onChange={(e)=>setConfirmpassword(e.target.value)}
              className="w-full px-4 py-2 border text-black border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

        

          {/* Submit Button */}
          <div className="col-span-2 mt-5">
            <button
              type="button"
            onClick={Updatepasswd}
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-yellow-400 to-orange-500 text-black font-extrabold text-xl
              shadow-2xl hover:scale-[1.05] hover:shadow-yellow-500/50 transition-all duration-300"
            >
              Update Password
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}
