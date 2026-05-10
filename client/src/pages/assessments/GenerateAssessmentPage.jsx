import { useState } from "react";

import MainLayout from "../../layouts/MainLayout";

import axios from "axios";

import { Sparkles } from "lucide-react";

const GenerateAssessmentPage = () => {
  const [topic, setTopic] =
    useState("");

  const [
    difficultyLevel,
    setDifficultyLevel,
  ] = useState("easy");

  const [
    numberOfQuestions,
    setNumberOfQuestions,
  ] = useState(5);

  const [loading, setLoading] =
    useState(false);

  const [assessment, setAssessment] =
    useState(null);

  const generateAssessment =
    async () => {
      try {
        setLoading(true);

        const token =
          localStorage.getItem(
            "token"
          );

        const response =
          await axios.post(
            "http://localhost:5000/api/ai/generate-assessment",

            {
              topic,
              difficultyLevel,
              numberOfQuestions,
            },

            {
              headers: {
                Authorization: `Bearer ${token}`,
              },
            }
          );

        setAssessment(
          response.data.assessment
        );
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

  return (
    <MainLayout>

      <div>

        <div className="flex items-center gap-3 mb-8">

          <Sparkles className="text-purple-400" />

          <h1 className="text-3xl font-bold">
            AI Assessment Generator
          </h1>

        </div>

        {/* FORM */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 mb-8">

          <div className="grid grid-cols-3 gap-6">

            {/* TOPIC */}
            <div>

              <label className="block mb-2 text-sm text-slate-400">
                Topic
              </label>

              <input
                type="text"
                placeholder="Enter topic"
                value={topic}
                onChange={(e) =>
                  setTopic(
                    e.target.value
                  )
                }
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 outline-none"
              />

            </div>

            {/* DIFFICULTY */}
            <div>

              <label className="block mb-2 text-sm text-slate-400">
                Difficulty
              </label>

              <select
                value={
                  difficultyLevel
                }
                onChange={(e) =>
                  setDifficultyLevel(
                    e.target.value
                  )
                }
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 outline-none"
              >

                <option value="easy">
                  Easy
                </option>

                <option value="medium">
                  Medium
                </option>

                <option value="hard">
                  Hard
                </option>

              </select>

            </div>

            {/* QUESTIONS */}
            <div>

              <label className="block mb-2 text-sm text-slate-400">
                Questions
              </label>

              <input
                type="number"
                value={
                  numberOfQuestions
                }
                onChange={(e) =>
                  setNumberOfQuestions(
                    e.target.value
                  )
                }
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 outline-none"
              />

            </div>

          </div>

          {/* BUTTON */}
          <button
            onClick={
              generateAssessment
            }
            className="mt-6 bg-gradient-to-r from-purple-500 to-cyan-500 px-6 py-3 rounded-xl font-semibold hover:scale-105 transition-all"
          >

            Generate Assessment

          </button>

        </div>

        {/* LOADING */}
        {loading && (
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-10 text-center animate-pulse">

            <h2 className="text-2xl font-bold mb-4">
              AI is generating assessment...
            </h2>

            <p className="text-slate-400">
              Creating personalized questions
            </p>

          </div>
        )}

        {/* GENERATED CARD */}
        {assessment && (
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">

            <h2 className="text-2xl font-bold mb-4">
              Assessment Generated ✅
            </h2>

            <div className="space-y-3">

              <p>
                <span className="text-slate-400">
                  Title:
                </span>{" "}
                {assessment.title}
              </p>

              <p>
                <span className="text-slate-400">
                  Difficulty:
                </span>{" "}
                {
                  assessment.difficultyLevel
                }
              </p>

              <p>
                <span className="text-slate-400">
                  Questions:
                </span>{" "}
                {
                  assessment.totalQuestions
                }
              </p>

            </div>

          </div>
        )}

      </div>

    </MainLayout>
  );
};

export default GenerateAssessmentPage;