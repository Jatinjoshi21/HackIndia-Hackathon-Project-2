import { useEffect, useState } from "react";

import { Link } from "react-router-dom";

import MainLayout from "../../layouts/MainLayout";

import PerformanceChart from "../../components/analytics/PerformanceChart";

import ReadinessCard from "../../components/dashboard/ReadinessCard";

import AIInsightCard from "../../components/ai/AIInsightCard";

import BadgeSection from "../../components/dashboard/BadgeSection";

import RecentAssessments from "../../components/dashboard/RecentAssessments";

import { getMyBadges } from "../../services/badgeService";

import { getRecentAssessments } from "../../services/assessmentService";

import { getAnalytics } from "../../services/analyticsService";

const DashboardPage = () => {
  const [
    analytics,
    setAnalytics,
  ] = useState(null);

  const [badges, setBadges] =
  useState([]);

const [
  assessments,
  setAssessments,
] = useState([]);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    fetchAnalytics();
    fetchBadges();

fetchAssessments();
  }, []);

  const fetchAnalytics =
    async () => {
      try {
        const data =
          await getAnalytics();

        setAnalytics(data);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    const fetchBadges =
  async () => {
    try {
      const data =
        await getMyBadges();

      setBadges(data);
    } catch (error) {
      console.log(error);
    }
  };

const fetchAssessments =
  async () => {
    try {
      const data =
        await getRecentAssessments();

      setAssessments(data);
    } catch (error) {
      console.log(error);
    }
  };

  if (loading || !analytics) {
  return (
    <MainLayout>

      <div className="flex items-center justify-center h-[70vh]">

        <h1 className="text-3xl font-bold animate-pulse">

          Preparing your intelligence dashboard...

        </h1>

      </div>

    </MainLayout>
  );
}

  if (
  analytics &&
  analytics.assessmentsTaken === 0
) {
  return (
    <MainLayout>

      <div className="flex items-center justify-center min-h-[70vh]">

        <div className="glass-card p-12 text-center max-w-2xl">

          <h1 className="text-5xl font-bold mb-6">

            Welcome to
            {" "}
            <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">

              SkillBridge AI

            </span>

          </h1>

          <p className="text-slate-400 text-lg leading-8 mb-10">

            Start your readiness journey by generating your first AI-powered assessment.
            Unlock analytics, identify weak areas, and improve your technical profile.

          </p>

          <Link
            to="/generate-assessment"
            className="primary-btn inline-block"
          >

            Generate First Assessment

          </Link>

        </div>

      </div>

    </MainLayout>
  );
}
  return (
    <MainLayout>

      <div>

        <h1 className="text-3xl font-bold mb-8">
          Student Dashboard
        </h1>

        {/* TOP CARDS */}
        <div className="grid grid-cols-4 gap-6 mb-8">

          <DashboardCard
            title="Readiness Score"
            value={`${analytics.readinessScore}%`}
          />

          <DashboardCard
            title="Average Score"
            value={`${analytics.averageScore}%`}
          />

          <DashboardCard
            title="Assessments"
            value={
              analytics.assessmentsTaken
            }
          />

          <DashboardCard
            title="Weak Topics"
            value={
              analytics.weakTopics
                .length
            }
          />

        </div>

        {/* ANALYTICS */}
        <div className="grid grid-cols-3 gap-6 mb-8">

          <div className="col-span-2">

            <PerformanceChart
  data={
    analytics.performanceHistory
  }
/>

          </div>

          <ReadinessCard
            readinessScore={
              analytics.readinessScore
            }
          />

        </div>

        {/* AI INSIGHT */}
        <AIInsightCard
          weakTopics={
            analytics.weakTopics
          }
        />

        <div className="grid grid-cols-2 gap-6 mt-8">

  <RecentAssessments
    assessments={assessments}
  />

  <BadgeSection
    badges={badges}
  />

</div>

      </div>

    </MainLayout>
  );
};

const DashboardCard = ({
  title,
  value,
}) => {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">

      <p className="text-slate-400 text-sm mb-2">
        {title}
      </p>

      <h2 className="text-3xl font-bold">
        {value}
      </h2>

    </div>
  );
};

export default DashboardPage;