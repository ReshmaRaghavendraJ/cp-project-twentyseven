import { Link, Outlet } from "react-router-dom";

export default function Userdashboard() {
  return (
    <div className="flex min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white">

      {/* Sidebar */}
      <aside className="w-72 bg-white/10 backdrop-blur-xl shadow-xl border-r border-white/20 p-6 flex flex-col">
        
        <h2 className="text-2xl font-bold mb-8 text-center tracking-wide">
          User Dashboard
        </h2>

        <nav className="flex flex-col gap-3">

          {/* Item */}
           <Link
            to="Addprofile"
            className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/20 transition-all duration-300"
          >
            <span className="p-2 bg-white/20 rounded-lg">
              📋
            </span>
            <span className="text-lg">Add Profile Details</span>
          </Link>


          <Link
            to="Applyparttimejobs"
            className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/20 transition-all duration-300"
          >
            <span className="p-2 bg-white/20 rounded-lg">
              📋
            </span>
            <span className="text-lg">Apply for Part-Time Jobs</span>
          </Link>

          <Link
            to="Trackappstatus"
            className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/20 transition-all duration-300"
          >
            <span className="p-2 bg-white/20 rounded-lg">
              👜
            </span>
            <span className="text-lg">Track Application Status</span>
          </Link>

          <Link
            to="Viewscores"
            className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/20 transition-all duration-300"
          >
            <span className="p-2 bg-white/20 rounded-lg">
              👥
            </span>
            <span className="text-lg">View Job Compatibility Score</span>
          </Link>

          <Link
            to="Updatepasswd"
            className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/20 transition-all duration-300"
          >
            <span className="p-2 bg-white/20 rounded-lg">
              ⭐
            </span>
            <span className="text-lg">Update Password</span>
          </Link>

          <Link
            to="/"
            className="flex items-center gap-3 p-3 mt-3 rounded-xl hover:bg-red-500/30 transition-all duration-300"
          >
            <span className="p-2 bg-red-500/20 rounded-lg">
              🚪
            </span>
            <span className="text-lg text-red-300">Logout</span>
          </Link>

        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-10">

        <div className="text-4xl font-extrabold bg-gradient-to-r from-purple-400 to-blue-300 bg-clip-text text-transparent">
          Welcome, User 👋
        </div>

        <p className="mt-3 text-gray-300 text-lg">
          Manage your portal efficiently and monitor all activities here.
        </p>

      

        {/* Footer */}
      <Outlet/>
      </main>

    </div>
  );
}
