import { Link, Outlet } from "react-router-dom";

export default function Admindashboard() {
  return (
    <div className="flex min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white">

      {/* Sidebar */}
      <aside className="w-72 bg-white/10 backdrop-blur-xl shadow-xl border-r border-white/20 p-6 flex flex-col">
        
        <h2 className="text-2xl font-bold mb-8 text-center tracking-wide">
          Admin Dashboard
        </h2>

        <nav className="flex flex-col gap-3">

          {/* Item */}
            <Link
            to="Addjobtypes"
            className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/20 transition-all duration-300"
          >
            <span className="p-2 bg-white/20 rounded-lg">
              📋
            </span>
            <span className="text-lg">Add Jobtypes</span>
          </Link>



          <Link
            to="Approveemployers"
            className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/20 transition-all duration-300"
          >
            <span className="p-2 bg-white/20 rounded-lg">
              📋
            </span>
            <span className="text-lg">Approve Employers</span>
          </Link>

          <Link
            to="Viewparttimejobs"
            className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/20 transition-all duration-300"
          >
            <span className="p-2 bg-white/20 rounded-lg">
              👜
            </span>
            <span className="text-lg">View Part Time Jobs</span>
          </Link>

          <Link
            to="Viewappliedusers"
            className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/20 transition-all duration-300"
          >
            <span className="p-2 bg-white/20 rounded-lg">
              👥
            </span>
            <span className="text-lg">View Applied Users</span>
          </Link>

          <Link
            to="Generatescores"
            className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/20 transition-all duration-300"
          >
            <span className="p-2 bg-white/20 rounded-lg">
              ⭐
            </span>
            <span className="text-lg">Generate Job Score</span>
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
          Welcome, Admin 👋
        </div>
        <Outlet/>
      </main>
    </div>
  );
}
