const RecentAssessments = ({
  assessments,
}) => {

    if (!assessments.length) {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">

      <h2 className="text-2xl font-bold mb-4">

        Recent Assessments

      </h2>

      <p className="text-slate-400">

        No assessments attempted yet.

      </p>

    </div>
  );
}
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">

      <h2 className="text-2xl font-bold mb-6">
        Recent Assessments
      </h2>

      <div className="space-y-4">

        {assessments.map(
          (
            assessment,
            index
          ) => (
            <div
              key={index}
              className="bg-slate-950 border border-slate-800 rounded-xl p-4 flex items-center justify-between"
            >

              <div>

                <h3 className="font-semibold">

                  {
                    assessment.title
                  }

                </h3>

                <p className="text-sm text-slate-400">

                  {
                    assessment.difficultyLevel
                  }

                </p>

              </div>

              <div className="text-purple-400 font-semibold">

                {
                  assessment.totalQuestions
                }{" "}
                Questions

              </div>

            </div>
          )
        )}

      </div>

    </div>
  );
};

export default RecentAssessments;