import {
  useEffect,
  useState,
} from "react";

import { CheckCircle } from "lucide-react";

import {
  useParams,
  useNavigate,
} from "react-router-dom";

import MainLayout from "../../layouts/MainLayout";

import {
  getAssessmentQuestions,
  submitAssessment,
} from "../../services/assessmentService";

const AttemptAssessmentPage = () => {

  const { id } = useParams();

  const navigate = useNavigate();

  const [questions, setQuestions] =
    useState([]);

  const [answers, setAnswers] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [submitted, setSubmitted] =
    useState(false);

  const [submitting, setSubmitting] =
    useState(false);

  useEffect(() => {
    fetchQuestions();
  }, []);

  const fetchQuestions =
    async () => {
      try {

        const data =
          await getAssessmentQuestions(
            id
          );

        setQuestions(data);

      } catch (error) {
        console.log(error);

      } finally {
        setLoading(false);
      }
    };

  const handleSelect =
    (
      questionId,
      selectedAnswer
    ) => {

      const updated =
        answers.filter(
          (a) =>
            a.questionId !==
            questionId
        );

      updated.push({
        questionId,
        selectedAnswer,
      });

      setAnswers(updated);
    };

  const handleSubmit =
    async () => {

      if (
        answers.length !==
        questions.length
      ) {

        alert(
          "Please answer all questions"
        );

        return;
      }

      try {

        setSubmitting(true);

        await submitAssessment(
          id,
          answers
        );

        setSubmitted(true);

        setTimeout(() => {
          navigate("/dashboard");
        }, 2500);

      } catch (error) {

        console.log(error);

      } finally {
        setSubmitting(false);
      }
    };

  // LOADING STATE
  if (loading) {
    return (
      <MainLayout>

        <div className="flex items-center justify-center h-[70vh]">

          <h1 className="text-3xl font-bold animate-pulse">

            Loading Questions...

          </h1>

        </div>

      </MainLayout>
    );
  }

  // SUCCESS STATE
  if (submitted) {
    return (
      <MainLayout>

        <div className="flex items-center justify-center h-[70vh]">

          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-10 text-center max-w-xl">

            <CheckCircle
              className="mx-auto text-green-400 mb-6"
              size={70}
            />

            <h1 className="text-4xl font-bold mb-4">

              Assessment Submitted

            </h1>

            <p className="text-slate-400 leading-7">

              SkillBridge AI is analyzing your performance,
              identifying weak areas, and updating your
              readiness profile.

            </p>

          </div>

        </div>

      </MainLayout>
    );
  }

  return (
    <MainLayout>

      <div>

        {/* HEADER */}
        <div className="flex items-center justify-between mb-8">

          <div>

            <h1 className="text-4xl font-bold">

              Assessment

            </h1>

            <p className="text-slate-400 mt-2">

              Total Questions:
              {" "}
              {questions.length}

            </p>

          </div>

        </div>

        {/* QUESTIONS */}
        <div className="space-y-6">

          {questions.map(
            (
              question,
              index
            ) => (
              <div
                key={
                  question._id
                }
                className="bg-slate-900 border border-slate-800 rounded-2xl p-6"
              >

                <h2 className="text-xl font-semibold mb-6 leading-8">

                  {index + 1}.
                  {" "}
                  {
                    question.questionText
                  }

                </h2>

                <div className="space-y-3">

                  {question.options.map(
                    (
                      option,
                      idx
                    ) => (

                      <button
                        key={idx}

                        onClick={() =>
                          handleSelect(
                            question._id,
                            option
                          )
                        }

                        className={`w-full text-left border rounded-xl px-4 py-3 transition-all duration-200

                        ${
                          answers.find(
                            (a) =>
                              a.questionId ===
                                question._id &&
                              a.selectedAnswer ===
                                option
                          )

                            ? "bg-purple-500 border-purple-500 text-white"

                            : "bg-slate-950 border-slate-700 hover:border-purple-500"
                        }`}
                      >

                        {option}

                      </button>
                    )
                  )}

                </div>

              </div>
            )
          )}

        </div>

        {/* ANSWER COUNT */}
        <div className="mt-8 mb-4 text-slate-400">

          Answered:
          {" "}
          {answers.length}
          /
          {questions.length}

        </div>

        {/* SUBMIT BUTTON */}
        <button
          onClick={handleSubmit}

          disabled={submitting}

          className="mt-2 bg-gradient-to-r from-purple-500 to-cyan-500 px-8 py-3 rounded-xl font-semibold disabled:opacity-50"
        >

          {submitting
            ? "Submitting..."
            : "Submit Assessment"}

        </button>

      </div>

    </MainLayout>
  );
};

export default AttemptAssessmentPage;