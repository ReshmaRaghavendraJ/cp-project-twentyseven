import { Link } from "react-router-dom";
import Navbarss from "./Navbarss";

export default function Home() {
  return (
    <>
      <Navbarss />

      <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-purple-900 flex items-center justify-center px-6">
        <div className="max-w-4xl text-center backdrop-blur-xl bg-white/10 p-10 rounded-3xl border border-white/20 shadow-2xl">

          <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6">
            Find the <span className="text-purple-400">Perfect Job Match</span>
          </h1>

          <p className="text-gray-300 text-lg md:text-xl mb-8">
            Smart job matching based on your profile, location, and skills.
            Apply once and let our system find the best opportunities for you.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-3 bg-purple-600 text-white rounded-xl text-lg font-semibold hover:bg-purple-700 transition">
              <Link to="/Userregister">Explore Jobs</Link>
            </button>

            <button className="px-8 py-3 border border-purple-400 text-purple-300 rounded-xl text-lg font-semibold hover:bg-purple-500/10 transition">
              <Link to="/Login">View Match Scores</Link>
            </button>
          </div>

        </div>
      </div>
    </>
  );
}
