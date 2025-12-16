import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Navbarss() {
  const [openDropdown, setOpenDropdown] = useState(false);

  return (
    <header className="flex shadow-md py-4 px-6 sm:px-12 bg-gradient-to-r from-green-600 via-indigo-600 to-purple-600 text-white font-sans min-h-[70px] tracking-wide z-50">
      <div className="flex flex-wrap items-center gap-4 w-full">

        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-white text-blue-600 font-bold text-xl rounded-full flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">JV</div>
          <h3 className="text-2xl font-semibold">JobVector-Matching Jobs with Precision</h3>
        </Link>

        <nav className="hidden lg:flex ml-auto gap-x-8 text-[16px] font-semibold">
          <Link to="/" className="hover:text-yellow-300 transition">Home</Link>
          <Link to="/About" className="hover:text-yellow-300 transition">About</Link>

          {/* Dropdown */}
          <div className="relative">
            <button
              className="flex items-center gap-1 hover:text-yellow-300 transition"
              onClick={() => setOpenDropdown(!openDropdown)}
            >
              Register

              <svg
                className={`transition-transform ${openDropdown ? "rotate-180" : "rotate-90"}`}
                xmlns="http://www.w3.org/2000/svg"
                width="22"
                height="22"
                viewBox="0 0 24 24"
              >
                <path
                  fill="currentColor"
                  d="m12 10.8l-3.9 3.9q-.275.275-.7.275t-.7-.275q-.275-.275-.275-.7t.275-.7l4.6-4.6q.3-.3.7-.3t.7.3l4.6 4.6q.275.275.275.7t-.275.7q-.275.275-.7.275t-.7-.275z"
                />
              </svg>
            </button>

            {/* Dropdown Menu */}
            {openDropdown && (
              <div
                className="
                  absolute left-0 mt-2 w-48 bg-white text-black shadow-lg 
                  rounded-lg p-2 flex flex-col
                "
              >
                <Link
                  to="/Empregister"
                  className="hover:bg-zinc-100 p-2 rounded-lg"
                  onClick={() => setOpenDropdown(false)}
                >
                  Employer Register
                </Link>

                <Link
                  to="/Userregister"
                  className="hover:bg-zinc-100 p-2 rounded-lg"
                  onClick={() => setOpenDropdown(false)}
                >
                  User Register
                </Link>
              </div>
            )}
          </div>

          <Link to="/Login" className="hover:text-yellow-300 transition">Login</Link>
          <Link to="/Contact" className="hover:text-yellow-300 transition">Contact</Link>
        </nav>
      </div>
    </header>
  );
}
