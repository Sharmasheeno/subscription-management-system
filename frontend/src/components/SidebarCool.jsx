import { Link } from "react-router-dom";

const SidebarCool = () => {
  return (
    <aside className="w-72 min-h-screen p-5 bg-gradient-to-b from-slate-900 to-slate-800 text-slate-100 border-r border-slate-700/60">
      <div className="flex flex-col h-full">
        <div className="mb-6">
          <div className="text-sm text-slate-300">Subscription</div>
          <div className="text-xl font-extrabold tracking-wide">Dashboard</div>
        </div>

        <nav className="flex-1 space-y-2">
          {[
            { to: "/", label: "Dashboard" },
            { to: "/customers", label: "Customers" },
            { to: "/plans", label: "Plans" },
            { to: "/services", label: "Services" },
            { to: "/subscriptions", label: "Subscriptions" },
            { to: "/payments", label: "Payments" },
          ].map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="block px-4 py-3 rounded-xl bg-slate-800/0 hover:bg-slate-700/40 border border-transparent hover:border-slate-600/60 transition"
            >
              <span className="font-medium">{item.label}</span>
            </Link>
          ))}
        </nav>

        <div className="mt-6">
          <div className="rounded-2xl p-4 bg-slate-900/40 border border-slate-700/60">
            <div className="text-xs text-slate-300">Tip</div>
            <div className="text-sm font-semibold">Use the panel to manage data</div>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default SidebarCool;

