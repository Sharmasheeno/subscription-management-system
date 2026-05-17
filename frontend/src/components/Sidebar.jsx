import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  CreditCard,
  Wrench,
  RefreshCw,
  Wallet,
  LogOut,
  ChevronRight,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

const navItems = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard },
  { to: "/customers", label: "Customers", icon: Users },
  { to: "/plans", label: "Plans", icon: CreditCard },
  { to: "/services", label: "Services", icon: Wrench },
  { to: "/subscriptions", label: "Subscriptions", icon: RefreshCw },
  { to: "/payments", label: "Payments", icon: Wallet },
];

const roleBadgeStyle = {
  admin: "bg-rose-500/20 text-rose-300 border border-rose-500/30",
  sales: "bg-amber-500/20 text-amber-300 border border-amber-500/30",
  customer: "bg-sky-500/20 text-sky-300 border border-sky-500/30",
};

const Sidebar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const initials = user?.name
    ? user.name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2)
    : "U";

  const role = user?.role || "customer";

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <aside className="w-64 min-h-screen flex flex-col bg-slate-900 border-r border-slate-700/40">
      {/* Brand */}
      <div className="px-5 py-6 border-b border-slate-700/40">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-500/30">
            <RefreshCw size={18} className="text-white" />
          </div>
          <div>
            <div className="text-sm font-bold text-white leading-tight">SubsManager</div>
            <div className="text-xs text-slate-400">Management Portal</div>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        <p className="px-3 mb-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">
          Navigation
        </p>

        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.to;

          return (
            <Link
              key={item.to}
              to={item.to}
              className={
                "group flex items-center justify-between px-3 py-2.5 rounded-lg transition-all duration-150 " +
                (isActive
                  ? "bg-indigo-600/20 text-indigo-300 border border-indigo-500/30"
                  : "text-slate-400 hover:bg-slate-800 hover:text-slate-100 border border-transparent")
              }
            >
              <div className="flex items-center gap-3">
                <Icon
                  size={17}
                  className={isActive ? "text-indigo-400" : "text-slate-500 group-hover:text-slate-300"}
                />
                <span className="text-sm font-medium">{item.label}</span>
              </div>
              {isActive && <ChevronRight size={14} className="text-indigo-400" />}
            </Link>
          );
        })}
      </nav>

      {/* User section */}
      <div className="px-3 py-4 border-t border-slate-700/40 space-y-3">
        <div className="flex items-center gap-3 px-3 py-2 rounded-lg bg-slate-800/60">
          <div className="w-9 h-9 rounded-full bg-indigo-600 flex items-center justify-center text-sm font-bold text-white shrink-0">
            {initials}
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-sm font-semibold text-white truncate">{user?.name || "User"}</div>
            <div className="text-xs text-slate-400 truncate">{user?.email}</div>
          </div>
        </div>

        <div className="px-3 flex items-center justify-between">
          <span className="text-xs text-slate-500">Role</span>
          <span
            className={
              "text-xs font-semibold px-2 py-0.5 rounded-full capitalize " +
              (roleBadgeStyle[role] || "bg-slate-700 text-slate-300")
            }
          >
            {role}
          </span>
        </div>

        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-400 hover:bg-rose-500/10 hover:text-rose-400 transition-all duration-150 border border-transparent hover:border-rose-500/20"
        >
          <LogOut size={17} />
          <span className="text-sm font-medium">Sign Out</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
