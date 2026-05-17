import { useEffect, useState } from "react";
import { Users, CreditCard, RefreshCw, Wallet } from "lucide-react";
import API from "../api/axios";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import StatCard from "../components/StatCard";
import { useAuth } from "../context/AuthContext";

const Dashboard = () => {
  const { user } = useAuth();
  const role = user?.role;

  const [stats, setStats] = useState({
    customers: 0,
    plans: 0,
    subscriptions: 0,
    totalPayments: 0,
    activeSubscriptions: 0,
    pendingPayments: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const calls = [
          API.get("/customers"),
          API.get("/subscriptions"),
          API.get("/payments"),
        ];
        if (role === "admin" || role === "sales") {
          calls.push(API.get("/plans"));
        }

        const results = await Promise.allSettled(calls);
        const customers = results[0].status === "fulfilled" ? results[0].value.data : [];
        const subscriptions = results[1].status === "fulfilled" ? results[1].value.data : [];
        const payments = results[2].status === "fulfilled" ? results[2].value.data : [];
        const plans = results[3]?.status === "fulfilled" ? results[3].value.data : [];

        const totalPayments = payments
          .filter((p) => p.status === "paid")
          .reduce((sum, p) => sum + (p.amount || 0), 0);

        setStats({
          customers: customers.length,
          plans: plans.length,
          subscriptions: subscriptions.length,
          totalPayments,
          activeSubscriptions: subscriptions.filter((s) => s.status === "active").length,
          pendingPayments: payments.filter((p) => p.status === "pending").length,
        });
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, [role]);

  return (
    <div className="flex bg-slate-950 min-h-screen text-white">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Navbar title="Dashboard" />

        <main className="flex-1 p-6 space-y-6">
          {/* Welcome */}
          <div className="bg-linear-to-r from-indigo-600/20 to-slate-900 border border-indigo-500/20 rounded-xl px-6 py-5">
            <h2 className="text-lg font-bold text-white">
              Welcome back, {user?.name?.split(" ")[0]} 👋
            </h2>
            <p className="text-sm text-slate-400 mt-1 capitalize">
              You are signed in as <span className="text-indigo-300 font-semibold">{role}</span>.
              {role === "customer" && " You can view your subscriptions and payments below."}
              {role === "sales" && " You have access to customers, subscriptions, and payments."}
              {role === "admin" && " You have full access to all features."}
            </p>
          </div>

          {/* Stat cards */}
          {loading ? (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="bg-slate-900 border border-slate-700/40 rounded-xl p-5 animate-pulse h-24" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <StatCard
                title="Customers"
                value={stats.customers}
                icon={Users}
                color="sky"
                sub="Total registered"
              />
              <StatCard
                title="Subscriptions"
                value={stats.subscriptions}
                icon={RefreshCw}
                color="indigo"
                sub={`${stats.activeSubscriptions} active`}
              />
              <StatCard
                title="Revenue"
                value={`$${stats.totalPayments.toLocaleString()}`}
                icon={Wallet}
                color="emerald"
                sub={`${stats.pendingPayments} pending`}
              />
              {(role === "admin" || role === "sales") && (
                <StatCard
                  title="Plans"
                  value={stats.plans}
                  icon={CreditCard}
                  color="amber"
                  sub="Available plans"
                />
              )}
            </div>
          )}

          {/* Quick access */}
          <div>
            <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Quick Access</h3>
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
              {[
                { label: "View Customers", to: "/customers", icon: Users, color: "text-sky-400" },
                { label: "Subscriptions", to: "/subscriptions", icon: RefreshCw, color: "text-indigo-400" },
                { label: "Payments", to: "/payments", icon: Wallet, color: "text-emerald-400" },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.to}
                    href={item.to}
                    className="flex items-center gap-3 bg-slate-900 border border-slate-700/40 hover:border-slate-600/60 rounded-xl px-4 py-3 transition-all"
                  >
                    <Icon size={17} className={item.color} />
                    <span className="text-sm font-medium text-slate-300">{item.label}</span>
                  </a>
                );
              })}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
