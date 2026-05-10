import { useState } from "react";

import MainLayout from "../../layouts/MainLayout";

import axios from "axios";

import {
  Brain,
  Sparkles,
} from "lucide-react";

const InterviewFeedbackPage =
  () => {
    const [question, setQuestion] =
      useState("");

    const [answer, setAnswer] =
      useState("");

    const [loading, setLoading] =
      useState(false);

    const [feedback, setFeedback] =
      useState(null);

    const generateFeedback =
      async () => {
        try {
          setLoading(true);

          const token =
            localStorage.getItem(
              "token"
            );

          const response =
            await axios.post(
              "http://localhost:5000/api/ai/interview-feedback",

              {
                question,
                answer,
              },

              {
                headers: {
                  Authorization: `Bearer ${token}`,
                },
              }
            );

          setFeedback(
            response.data.feedback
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

          {/* HEADER */}
          <div className="flex items-center gap-3 mb-8">

            <Brain className="text-purple-400" />

            <h1 className="text-3xl font-bold">
              AI Interview Coach
            </h1>

          </div>

          {/* FORM */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 mb-8">

            {/* QUESTION */}
            <div className="mb-6">

              <label className="block mb-2 text-sm text-slate-400">
                Interview Question
              </label>

              <input
                type="text"
                placeholder="Explain recursion..."
                value={question}
                onChange={(e) =>
                  setQuestion(
                    e.target.value
                  )
                }
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 outline-none"
              />

            </div>

            {/* ANSWER */}
            <div className="mb-6">

              <label className="block mb-2 text-sm text-slate-400">
                Your Answer
              </label>

              <textarea
                rows={8}
                placeholder="Write your answer..."
                value={answer}
                onChange={(e) =>
                  setAnswer(
                    e.target.value
                  )
                }
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 outline-none resize-none"
              />

            </div>

            {/* BUTTON */}
            <button
              onClick={
                generateFeedback
              }
              className="bg-gradient-to-r from-purple-500 to-cyan-500 px-6 py-3 rounded-xl font-semibold hover:scale-105 transition-all flex items-center gap-2"
            >

              <Sparkles size={18} />

              Generate AI Feedback

            </button>

          </div>

          {/* LOADING */}
          {loading && (
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-10 text-center animate-pulse">

              <h2 className="text-2xl font-bold mb-4">
                AI is analyzing your response...
              </h2>

              <p className="text-slate-400">
                Evaluating communication and technical understanding
              </p>

            </div>
          )}

          {/* FEEDBACK */}
          {feedback && (
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">

              <div className="flex items-center justify-between mb-6">

                <h2 className="text-2xl font-bold">
                  AI Interview Feedback
                </h2>

                <div className="bg-purple-500/20 text-purple-400 px-4 py-2 rounded-xl font-semibold">

                  {feedback.score}/10

                </div>

              </div>

              <div className="bg-slate-950 rounded-xl p-6 whitespace-pre-wrap leading-8 text-slate-200">

                {feedback.feedback}

              </div>

            </div>
          )}

        </div>

      </MainLayout>
    );
  };

export default InterviewFeedbackPage;