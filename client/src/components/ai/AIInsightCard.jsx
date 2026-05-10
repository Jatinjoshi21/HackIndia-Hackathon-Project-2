import { Brain } from "lucide-react";

const AIInsightCard = ({
  weakTopics,
}) => {
  return (
    <div className="bg-gradient-to-r from-purple-600 to-cyan-600 rounded-2xl p-6">

      <div className="flex items-center gap-3 mb-4">

        <Brain />

        <h2 className="text-xl font-semibold">
          AI Insights
        </h2>

      </div>

      <p className="text-sm leading-7 text-slate-100">

        Focus more on{" "}

        <span className="font-bold">
          {weakTopics.join(", ")}
        </span>

        {" "}to improve your readiness score and strengthen your technical profile.

      </p>

    </div>
  );
};

export default AIInsightCard;