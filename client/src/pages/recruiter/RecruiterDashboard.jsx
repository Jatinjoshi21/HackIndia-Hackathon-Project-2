import {
  useState,
} from "react";

import MainLayout from "../../layouts/MainLayout";

import {
  findCandidates,
} from "../../services/recruiterService";

const RecruiterDashboard =
  () => {

    const [
      skills,
      setSkills,
    ] = useState("");

    const [
      candidates,
      setCandidates,
    ] = useState([]);

    const [loading, setLoading] =
      useState(false);

    const handleSearch =
      async () => {
        try {
          setLoading(true);

          const data =
            await findCandidates(
              skills
                .split(",")
                .map((skill) =>
                  skill.trim()
                )
            );

          setCandidates(data);

        } catch (error) {
          console.log(error);
        } finally {
          setLoading(false);
        }
      };

    return (
      <MainLayout>

        <div>

          <h1 className="text-3xl font-bold mb-8">

            Recruiter Intelligence

          </h1>

          {!loading &&
 candidates.length === 0 && (
  <div className="bg-slate-900 border border-slate-800 rounded-2xl p-10 text-center">

    <h2 className="text-2xl font-bold mb-4">

      No Candidates Yet

    </h2>

    <p className="text-slate-400">

      Search candidates by skills to discover top talent.

    </p>

  </div>
)}

          {/* SEARCH */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 mb-8">

            <h2 className="text-xl font-semibold mb-4">

              Find Candidates

            </h2>

            <div className="flex gap-4">

              <input
                type="text"
                placeholder="React, DSA, Node.js"
                value={skills}
                onChange={(e) =>
                  setSkills(
                    e.target.value
                  )
                }
                className="flex-1 bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 outline-none"
              />

              <button
                onClick={handleSearch}
                className="bg-gradient-to-r from-purple-500 to-cyan-500 px-6 py-3 rounded-xl font-semibold"
              >

                Search

              </button>

            </div>

          </div>

          {/* RESULTS */}
          {loading ? (
            <div className="text-center text-2xl font-bold animate-pulse">

              Searching Candidates...

            </div>
          ) : (
            <div className="grid grid-cols-2 gap-6">

              {candidates.map(
                (
                  candidate,
                  index
                ) => (
                  <div
                    key={index}
                    className="bg-slate-900 border border-slate-800 rounded-2xl p-6"
                  >

                    <h2 className="text-2xl font-bold mb-4">

                      {
                        candidate.studentName
                      }

                    </h2>

                    <div className="space-y-3">

                      <p>

                        Readiness Score:
                        {" "}
                        <span className="text-purple-400 font-semibold">

                          {
                            candidate.readinessScore
                          }%

                        </span>

                      </p>

                      <p>

                        Average Score:
                        {" "}
                        <span className="text-cyan-400 font-semibold">

                          {
                            candidate.averageScore
                          }%

                        </span>

                      </p>

                      <p>

                        Weak Topics:
                        {" "}
                        <span className="text-red-400">

                          {
                            candidate.weakTopics.join(
                              ", "
                            )
                          }

                        </span>

                      </p>

                    </div>

                  </div>
                )
              )}

            </div>
          )}

        </div>

      </MainLayout>
    );
  };

export default RecruiterDashboard;