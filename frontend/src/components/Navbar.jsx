import { Bell } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const roleColor = {
  admin: "text-rose-400",
  sales: "text-amber-400",
  customer: "text-sky-400",
};

const Navbar = ({ title }) => {
  const { user } = useAuth();
  const role = user?.role || "customer";

  return (
    <header className="h-16 px-6 flex items-center justify-between bg-slate-900/80 backdrop-blur border-b border-slate-700/40">
      <div>
        <h1 className="text-lg font-semibold text-white">{title || "Dashboard"}</h1>
        <p className="text-xs text-slate-400 capitalize">
          Logged in as{" "}
          <span className={`font-semibold ${roleColor[role]}`}>{role}</span>
        </p>
      </div>

      <div className="flex items-center gap-3">
        <button className="w-9 h-9 flex items-center justify-center rounded-lg text-slate-400 hover:bg-slate-800 hover:text-slate-100 transition">
          <Bell size={18} />
        </button>
        <div className="h-8 w-px bg-slate-700" />
        <div className="text-sm text-slate-300 font-medium">{user?.name}</div>
      </div>
    </header>
  );
};

export default Navbar;
