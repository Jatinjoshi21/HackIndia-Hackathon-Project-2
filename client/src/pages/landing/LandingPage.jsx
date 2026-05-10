import {
  Link,
} from "react-router-dom";

import {
  Brain,
  BarChart3,
  Users,
} from "lucide-react";

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-white overflow-hidden">

      {/* NAVBAR */}
      <nav className="flex items-center justify-between px-10 py-6 border-b border-slate-800">

        <h1 className="text-2xl font-bold">

          SkillBridge AI 🚀

        </h1>

        <div className="flex items-center gap-4">

          <Link
            to="/login"
            className="px-5 py-2 rounded-xl border border-slate-700 hover:border-purple-500 transition-all"
          >

            Login

          </Link>

          <Link
            to="/signup"
            className="bg-gradient-to-r from-purple-500 to-cyan-500 px-5 py-2 rounded-xl font-semibold"
          >

            Signup

          </Link>

        </div>

      </nav>

      {/* HERO */}
      <section className="max-w-7xl mx-auto px-10 py-24 grid grid-cols-2 gap-12 items-center">

        {/* LEFT */}
        <div>

          <div className="inline-flex items-center gap-2 bg-purple-500/10 border border-purple-500/20 text-purple-400 px-4 py-2 rounded-full mb-8">

            <Brain size={18} />

            AI-Powered Career Intelligence

          </div>

          <h1 className="text-6xl font-bold leading-tight mb-8">

            Transforming
            <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">

              {" "}Student Readiness

            </span>
            {" "}with AI

          </h1>

          <p className="text-slate-400 text-lg leading-8 mb-10 max-w-xl">

            SkillBridge AI helps students assess technical skills,
            identify weak areas, improve readiness scores,
            and connect recruiters with high-potential talent.

          </p>

          <div className="flex items-center gap-5">

            <Link
              to="/signup"
              className="bg-gradient-to-r from-purple-500 to-cyan-500 px-8 py-4 rounded-2xl font-semibold hover:scale-105 transition-all"
            >

              Get Started

            </Link>

            <Link
              to="/login"
              className="border border-slate-700 px-8 py-4 rounded-2xl hover:border-purple-500 transition-all"
            >

              Login

            </Link>

          </div>

        </div>

        {/* RIGHT */}
        <div className="relative">

          <div className="absolute inset-0 bg-purple-500/20 blur-3xl rounded-full"></div>

          <div className="relative bg-slate-900 border border-slate-800 rounded-3xl p-8">

            <div className="grid grid-cols-2 gap-6">

              <FeatureCard
                icon={<Brain />}
                title="AI Assessments"
                description="Generate personalized technical tests using AI."
              />

              <FeatureCard
                icon={<BarChart3 />}
                title="Readiness Analytics"
                description="Track progress and identify weak topics."
              />

              <FeatureCard
                icon={<Users />}
                title="Recruiter Discovery"
                description="Connect recruiters with top talent intelligently."
              />

              <FeatureCard
                icon={<Brain />}
                title="AI Insights"
                description="Receive personalized growth recommendations."
              />

            </div>

          </div>

        </div>

      </section>

    </div>
  );
};

const FeatureCard = ({
  icon,
  title,
  description,
}) => {
  return (
    <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6">

      <div className="text-purple-400 mb-4">

        {icon}

      </div>

      <h3 className="text-xl font-semibold mb-3">

        {title}

      </h3>

      <p className="text-slate-400 text-sm leading-6">

        {description}

      </p>

    </div>
  );
};

export default LandingPage;