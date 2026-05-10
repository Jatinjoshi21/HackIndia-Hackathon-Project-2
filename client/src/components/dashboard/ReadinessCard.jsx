const ReadinessCard = ({
  readinessScore,
}) => {

  const radius = 85;

  const strokeWidth = 14;

  const normalizedRadius =
    radius - strokeWidth / 2;

  const circumference =
    normalizedRadius *
    2 *
    Math.PI;

  const strokeDashoffset =
    circumference -
    (readinessScore / 100) *
      circumference;

  return (
    <div className="relative bg-gradient-to-br from-slate-900 to-slate-950 border border-slate-800 rounded-3xl p-8 overflow-hidden">

      {/* GLOW */}
      <div className="absolute top-0 right-0 w-40 h-40 bg-purple-500/20 blur-3xl rounded-full"></div>

      {/* HEADER */}
      <div className="relative z-10">

        <h2 className="text-2xl font-bold mb-8">

          Readiness Score

        </h2>

      </div>

      {/* CIRCLE */}
      <div className="relative flex items-center justify-center z-10">

        <svg
          height={radius * 2}
          width={radius * 2}
          className="rotate-[-90deg]"
        >

          {/* BACKGROUND */}
          <circle
            stroke="#172033"
            fill="transparent"
            strokeWidth={strokeWidth}
            r={normalizedRadius}
            cx={radius}
            cy={radius}
          />

          {/* PROGRESS */}
          <circle
            stroke="url(#gradient)"
            fill="transparent"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={
              strokeDashoffset
            }
            r={normalizedRadius}
            cx={radius}
            cy={radius}
            style={{
              transition:
                "stroke-dashoffset 1s ease",
              filter:
                "drop-shadow(0px 0px 10px rgba(168,85,247,0.7))",
            }}
          />

          {/* GRADIENT */}
          <defs>

            <linearGradient
              id="gradient"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >

              <stop
                offset="0%"
                stopColor="#A855F7"
              />

              <stop
                offset="100%"
                stopColor="#06B6D4"
              />

            </linearGradient>

          </defs>

        </svg>

        {/* CENTER CONTENT */}
        <div className="absolute flex flex-col items-center">

          <h1 className="text-6xl font-black tracking-tight">

            {readinessScore}%

          </h1>

          <p className="text-slate-400 text-lg mt-2">

            Industry Ready

          </p>

        </div>

      </div>

      {/* FOOTER */}
      <div className="mt-8 relative z-10">

        <div className="flex items-center justify-between text-sm text-slate-400">

          <span>
            AI Confidence
          </span>

          <span className="text-cyan-400 font-semibold">

            High

          </span>

        </div>

      </div>

    </div>
  );
};

export default ReadinessCard;