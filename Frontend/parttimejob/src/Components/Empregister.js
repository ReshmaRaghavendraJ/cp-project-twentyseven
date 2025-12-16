import { useState } from "react";
import Navbarss from "./Navbarss";
import { toast } from "react-toastify";
import axios from "axios";

export default function Empregister()
 {
    const[empname,setEmpname]=useState('');
    const[emailid,setEmailid]=useState('');
    const[password,setPassword]=useState('');
    const[phoneno,setPhoneno]=useState('');
    const[address,setAddress]=useState('');
    const[pic,setPic]=useState('');
    
    const Image=(e)=>{
    const file=e.target.files[0];
    setPic(file);
    const reader=new FileReader();
    reader.readAsDataURL(file);
    reader.onload=()=>{
        setPic(reader.result);
    };
    };


        function Registeremployer()
    {
        const obj={empname,emailid,password,address,phoneno,pic};
        axios
        .post("http://localhost:8080/Registeremployer",obj)
        .then((res)=>{
            toast.success(res.data);
            clearAll();
        })
        .catch((err)=>{
            toast.error(err.response.data);
        });
    }

    function clearAll()
    {
        setAddress("");
        setEmailid("");
        setEmpname("");
        setPassword("");
        setPhoneno("");
        setPic("");
    }

  return (
  <>
  <Navbarss />

  <div 
    className="min-h-screen flex items-center justify-center px-4 py-10 bg-cover bg-center bg-no-repeat"
    style={{
      backgroundImage: "url('https://cdn.wallpapersafari.com/11/52/YxRayv.jpeg')"
    }}
  >

    <div className="w-full max-w-2xl bg-white/15 backdrop-blur-2xl shadow-2xl border border-white/20 rounded-3xl p-8 text-white animate-[fadeIn_0.8s_ease]">

      <h1 className="text-center text-4xl font-extrabold bg-gradient-to-r from-red-600 to-orange-400 bg-clip-text text-transparent drop-shadow-lg tracking-wide">
        Employer Registration
      </h1>

      <p className="text-center mt-2 text-black/80 text-sm">
        Create your employer account and start hiring skilled part-time workers
      </p>

      <form className="mt-8 space-y-5">

        <div>
          <label className="font-semibold">Employer Name</label>
          <input
            type="text"
            value={empname}
            onChange={(e) => setEmpname(e.target.value)}
            className="w-full mt-1 px-4 py-3 rounded-xl bg-white/30 border border-white/40 outline-none text-black
              shadow-md focus:ring-2 focus:ring-yellow-300 placeholder-gray-600"
            placeholder="Enter your full name"
          />
        </div>

        <div>
          <label className="font-semibold">Email ID</label>
          <input
            type="email"
            value={emailid}
            onChange={(e) => setEmailid(e.target.value)}
            className="w-full mt-1 px-4 py-3 rounded-xl bg-white/30 border border-white/40 outline-none text-black
              shadow-md focus:ring-2 focus:ring-yellow-300 placeholder-gray-600"
            placeholder="example@gmail.com"
          />
        </div>

        <div>
          <label className="font-semibold">Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full mt-1 px-4 py-3 rounded-xl bg-white/30 border border-white/40 outline-none text-black
              shadow-md focus:ring-2 focus:ring-yellow-300 placeholder-gray-600"
            placeholder="*******"
          />
        </div>

        <div>
          <label className="font-semibold">Phone Number</label>
          <input
            type="text"
            value={phoneno}
            onChange={(e) => setPhoneno(e.target.value)}
            className="w-full mt-1 px-4 py-3 rounded-xl bg-white/30 border border-white/40 outline-none text-black
              shadow-md focus:ring-2 focus:ring-yellow-300 placeholder-gray-600"
            placeholder="9876543210"
          />
        </div>

        <div>
          <label className="font-semibold">Address</label>
          <input
            type="text"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            className="w-full mt-1 px-4 py-3 rounded-xl bg-white/30 border border-white/40 outline-none text-black
              shadow-md focus:ring-2 focus:ring-yellow-300 placeholder-gray-600"
            placeholder="City, State"
          />
        </div>

        <div>
          <label className="font-semibold">Upload Photo</label>
          <input
            type="file"
            accept="image/*"
            onChange={Image}
            className="w-full mt-1 px-4 py-3 rounded-xl bg-white/30 border border-white/40 text-black
              file:bg-purple-600 file:text-white file:border-none 
              file:rounded-lg file:px-4 file:py-1 cursor-pointer shadow-md"
          />
        </div>

        <button
          type="button"
          onClick={Registeremployer}
          className="w-full py-3 mt-5 rounded-xl bg-gradient-to-r from-yellow-400 to-orange-500 
            text-black font-bold text-lg shadow-xl hover:scale-105 hover:shadow-2xl transition-all duration-200"
        >
          Register Now
        </button>

      </form>
    </div>
  </div>
</>


  )
}
