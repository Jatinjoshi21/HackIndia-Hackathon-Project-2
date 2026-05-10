import {
  LayoutDashboard,
  ClipboardList,
  Brain,
  Trophy,
  Users,
  MessageSquare,
} from "lucide-react";

import { Link } from "react-router-dom";

import { useAuth } from "../../context/AuthContext";

const Sidebar = () => {

    const { user } = useAuth();

  return (
    <div className="w-72 bg-slate-900 border-r border-slate-800 p-6">

      <h1 className="text-2xl font-bold mb-10">
        SkillBridge AI 🚀
      </h1>

      <div className="space-y-4">

  {user?.role === "student" && (
    <>
      <Link to="/dashboard">
        <SidebarItem
          icon={<LayoutDashboard size={20} />}
          label="Dashboard"
        />
      </Link>

      <Link to="/assessments">
        <SidebarItem
          icon={<ClipboardList size={20} />}
          label="Assessments"
        />
      </Link>
    </>
  )}

  {user?.role === "recruiter" && (
    <Link to="/recruiter">
      <SidebarItem
        icon={<Users size={20} />}
        label="Recruiter Dashboard"
      />
    </Link>
  )}

</div>
    </div>
  );
};

const SidebarItem = ({
  icon,
  label,
}) => {
  return (
    <div className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-800 cursor-pointer transition-all">
      
      {icon}

      <span className="text-sm">
        {label}
      </span>

    </div>
  );
};

export default Sidebar;