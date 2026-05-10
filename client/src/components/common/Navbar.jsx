import { useAuth } from "../../context/AuthContext";


const Navbar = () => {


    const { user, logout } =
  useAuth();

  return (
    <div className="h-20 border-b border-slate-800 bg-slate-900 px-8 flex items-center justify-between">

      <div>
        <h2 className="text-xl font-semibold">
          Welcome Back 👋
        </h2>

        <p className="text-sm text-slate-400">
          Here’s your readiness overview
        </p>
      </div>

      <div className="flex items-center gap-4">

        <div className="flex items-center gap-4">


  <div className="flex items-center gap-4">

  {/* USER INFO */}
  <div className="text-right">

    <h3 className="font-semibold">

      {user?.name || "User"}

    </h3>

    <p className="text-sm text-slate-400 capitalize">

      {user?.role || "student"}

    </p>

  </div>

  {/* PROFILE ICON */}
  <div className="h-11 w-11 rounded-full bg-gradient-to-r from-purple-500 to-cyan-500 flex items-center justify-center font-bold text-lg">

    {user?.name
      ?.charAt(0)
      ?.toUpperCase() || "U"}

  </div>

  {/* LOGOUT */}
  <button
    onClick={logout}
    className="bg-red-500/20 text-red-400 px-4 py-2 rounded-xl hover:bg-red-500/30 transition-all"
  >

    Logout

  </button>

</div>

</div>

      </div>
    </div>
  );
};

export default Navbar;