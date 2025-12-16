import axios from "axios";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

export default function Viewjobscores() {
  const emplyid = sessionStorage.getItem("emplyid");
  const [scorelist, setScorelist] = useState([]);

  useEffect(() => {
    getjobs();
  }, []);

  /* Display Particular Employer Job Details */
  function getjobs() {
    axios
      .get(`http://localhost:8080/getjobs/${emplyid}`)
      .then((res) => {
        const jobs= res.data;
       jobs.forEach(job => {
        displaymatchscores(job.jobid);
      });
      })
      .catch((err) => {
        toast.error(err.response?.data || "Error fetching jobs");
      });
  }

  /* Display Particular Employer Match Scores */
  function displaymatchscores(jid) {
    axios
      .get(`http://localhost:8080/displaymatchscores/${jid}`)
      .then((res) => {
        setScorelist(res.data);
      })
      .catch((err) => {
        toast.error(err.response?.data || "Error fetching scores");
      });
  }

  return (
    <div className="p-6">
      <h2 className="text-3xl font-bold text-white mb-6 text-center">
        Job Match Scores
      </h2>

      {scorelist.length === 0 ? (
        <p className="text-center text-gray-300">
          No scores available
        </p>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {scorelist.map((score) => (
            <div
              key={score.matchscoreid}
              className="bg-white/10 backdrop-blur-xl p-6 rounded-3xl border border-white/20 shadow-xl"
            >
                  <img
                  src={score.pic }
                  alt="User"
                  className="w-28 h-28 rounded-full object-cover 
                             border-4 border-purple-400 shadow-lg"
                />
              <h3 className="text-xl font-bold text-white mb-2">
                {score.username}
              </h3>

              <p className="text-gray-300">
                Email: {score.email}
              </p>

              <p className="text-gray-300 mt-1">
                Score:{" "}
                <span className="font-bold text-purple-300">
                  {score.score}%
                </span>
              </p>

              <p className="mt-2 text-sm text-gray-200">
                {score.recommendation}
              </p>

              <p className="mt-2 text-lg">
                {score.score >= 80
                  ? "🟢 Best Match"
                  : score.score >= 50
                  ? "🟡 Moderate"
                  : "🔴 Not Suitable"}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
