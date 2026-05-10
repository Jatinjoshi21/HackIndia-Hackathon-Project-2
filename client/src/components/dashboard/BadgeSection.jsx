const BadgeSection = ({
  badges,
}) => {

    if (!badges.length) {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">

      <h2 className="text-2xl font-bold mb-4">

        Achievements

      </h2>

      <p className="text-slate-400">

        Complete assessments to unlock achievements.

      </p>

    </div>
  );
}

  return (


    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">

      <h2 className="text-2xl font-bold mb-6">
        Achievements
      </h2>

      

      <div className="grid grid-cols-3 gap-4">

        

        {badges.map(
          (badge, index) => (
            <div
              key={index}
              className="bg-slate-950 rounded-xl p-5 text-center border border-slate-800"
            >

              <div className="text-4xl mb-3">

                {badge.icon}

              </div>

              <h3 className="font-semibold mb-2">

                {
                  badge.badgeName
                }

              </h3>

              <p className="text-sm text-slate-400">

                {
                  badge.description
                }

              </p>

            </div>
          )
        )}

      </div>

    </div>
  );
};

export default BadgeSection;