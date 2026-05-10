import {
  useEffect,
  useState,
} from "react";

import MainLayout from "../../layouts/MainLayout";

import { Link } from "react-router-dom";

import { getAssessments } from "../../services/assessmentService";

const AssessmentsPage = () => {
  const [
    assessments,
    setAssessments,
  ] = useState([]);

  useEffect(() => {
    fetchAssessments();
  }, []);

  const fetchAssessments =
    async () => {
      try {
        const data =
          await getAssessments();

        setAssessments(data);
      } catch (error) {
        console.log(error);
      }
    };

  return (
    <MainLayout>

      <div>

        <div className="flex items-center justify-between mb-8">

          <h1 className="text-3xl font-bold">
            Assessments
          </h1>

          <Link
            to="/generate-assessment"
            className="bg-gradient-to-r from-purple-500 to-cyan-500 px-6 py-3 rounded-xl font-semibold"
          >

            Generate AI Assessment

          </Link>

        </div>

        <div className="grid grid-cols-2 gap-6">

          {assessments.map(
            (assessment) => (
              <AssessmentCard
                key={
                  assessment._id
                }
                assessment={
                  assessment
                }
              />
            )
          )}

        </div>

      </div>

    </MainLayout>
  );
};

const AssessmentCard = ({
  assessment,
}) => {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">

      <h2 className="text-2xl font-bold mb-3">

        {assessment.title}

      </h2>

      <p className="text-slate-400 mb-6">

        {
          assessment.description
        }

      </p>

      <div className="flex items-center justify-between">

        <div className="text-sm text-slate-400">

          {
            assessment.totalQuestions
          }{" "}
          Questions

        </div>

        {assessment.completed ? (

  <button
    disabled
    className="bg-green-500/20 text-green-400 px-5 py-2 rounded-xl font-semibold cursor-not-allowed"
  >

    Completed

  </button>

) : (

  <Link
    to={`/assessment/${assessment._id}`}
    className="bg-gradient-to-r from-purple-500 to-cyan-500 px-5 py-2 rounded-xl font-semibold inline-block"
  >

    Start Assessment

  </Link>

)}

      </div>

    </div>
  );
};

export default AssessmentsPage;