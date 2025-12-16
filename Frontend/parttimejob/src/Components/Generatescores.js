import axios from "axios";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

export default function Generatescores() {
  const [scoreData, setScoreData] = useState(null);
  const [appliedjoblist, setAppliedjoblist] = useState([]);

  useEffect(() => {
    displayalljobapp();
  }, []);

  function displayalljobapp() {
    axios
      .get("http://localhost:8080/displayalljobapp")
      .then((res) => {
        setAppliedjoblist(res.data);
      })
      .catch((err) => {
        toast.error(err.response?.data || "Error fetching applications");
      });
  }

  function generateScore(applicationid) {
    axios
      .post(`http://localhost:8080/generate-score/${applicationid}`)
      .then((res) => {
        setScoreData(res.data);
        toast.success("Score generated successfully");
      })
      .catch((err) => {
        toast.error(err.response?.data || "Error generating score");
      });
  }

  function badge(score) {
    const s = Number(score);
    if (s >= 80) return "🟢 Best Match";
    if (s >= 50) return "🟡 Moderate";
    return "🔴 Not Suitable";
  }

  return (
    <div className="mt-4 text-center">
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {appliedjoblist.map((app) => (
          <div
            key={app.applicationid}
            className="backdrop-blur-xl bg-white/10 p-6 rounded-3xl shadow-2xl border border-white/20"
          >
                <img
                  src={app.pic }
                  alt="User"
                  className="w-28 h-28 rounded-full object-cover 
                             border-4 border-purple-400 shadow-lg"
                />
            <h2 className="text-xl font-bold text-white mb-2">
              {app.username}
            </h2>

            <p className="text-gray-300">Application ID: {app.applicationid}</p>
            <p className="text-gray-300">Job: {app.title}</p>
            <p>
                  <span className="font-semibold text-purple-300">
                    Age:
                  </span>{" "}
                  <span className="px-2 py-1 rounded-md">
                    {app.age}
                  </span>
                </p>

                     <p>
                  <span className="font-semibold text-purple-300">
                    Location:
                  </span>{" "}
                  <span className="px-2 py-1 rounded-md">
                    {app.location}
                  </span>
                </p>

                 <p>
                  <span className="font-semibold text-purple-300">
                    Physical Capability:
                  </span>{" "}
                  <span className="px-2 py-1 rounded-md">
                    {app.physicalcapability} 
                  </span>
                </p>

            <button
              onClick={() => generateScore(app.applicationid)}   // ✅ FIX
              className="mt-4 px-5 py-2 bg-purple-600 text-white rounded-xl hover:bg-purple-700"
            >
              Generate Compatibility Score
            </button>
          </div>
        ))}
      </div>

      {scoreData && (
        <div className="mt-6 bg-white/10 p-4 rounded-xl text-white">
          <p className="text-2xl font-bold">
            Job Compatibility Score: {scoreData.score}%
          </p>
          <p className="mt-2">{scoreData.recommendation}</p>
          <p className="mt-2 text-lg">{badge(scoreData.score)}</p>
        </div>
      )}
    </div>
  );
}
