import { useEffect, useState } from "react";
import { Plus, Trash2, Tag } from "lucide-react";
import API from "../api/axios";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { useAuth } from "../context/AuthContext";

const Plans = () => {
  const { user } = useAuth();
  const role = user?.role;
  const canCreate = role === "admin";
  const canDelete = role === "admin";

  const [plans, setPlans] = useState([]);
  const [form, setForm] = useState({ name: "", price: "", duration: "", description: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchPlans = async () => {
    try {
      const res = await API.get("/plans");
      setPlans(res.data);
    } catch {
      setError("Failed to load plans.");
    }
  };

  useEffect(() => { fetchPlans(); }, []);

  const createPlan = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      await API.post("/plans", { ...form, price: Number(form.price), features: [] });
      setForm({ name: "", price: "", duration: "", description: "" });
      fetchPlans();
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to create plan.");
    } finally {
      setLoading(false);
    }
  };

  const deletePlan = async (id) => {
    if (!window.confirm("Delete this plan?")) return;
    try {
      await API.delete(`/plans/${id}`);
      fetchPlans();
    } catch {
      setError("Failed to delete plan.");
    }
  };

  return (
    <div className="flex bg-slate-950 min-h-screen text-white">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Navbar title="Plans" />

        <main className="flex-1 p-6 space-y-6">
          {error && (
            <div className="bg-rose-500/10 border border-rose-500/30 text-rose-300 px-4 py-3 rounded-lg text-sm">
              {error}
            </div>
          )}

          {canCreate && (
            <div className="bg-slate-900 border border-slate-700/40 rounded-xl p-5">
              <h2 className="text-sm font-semibold text-slate-300 mb-4 flex items-center gap-2">
                <Plus size={15} className="text-indigo-400" />
                Add New Plan
              </h2>
              <form onSubmit={createPlan} className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                {[
                  { key: "name", placeholder: "Plan Name" },
                  { key: "price", placeholder: "Price ($)", type: "number" },
                  { key: "duration", placeholder: "Duration (e.g. monthly)" },
                  { key: "description", placeholder: "Description" },
                ].map(({ key, placeholder, type }) => (
                  <input
                    key={key}
                    type={type || "text"}
                    className="bg-slate-800 border border-slate-700/60 rounded-lg px-3 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/30"
                    placeholder={placeholder}
                    value={form[key]}
                    onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                    required={key === "name" || key === "price" || key === "duration"}
                  />
                ))}
                <button
                  type="submit"
                  disabled={loading}
                  className="lg:col-span-4 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-semibold text-sm py-2.5 rounded-lg transition"
                >
                  {loading ? "Adding..." : "Add Plan"}
                </button>
              </form>
            </div>
          )}

          <div>
            <h2 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3 flex items-center gap-2">
              <Tag size={13} />
              {plans.length} Plan{plans.length !== 1 ? "s" : ""}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {plans.map((plan) => (
                <div
                  key={plan._id}
                  className="bg-slate-900 border border-slate-700/40 rounded-xl p-5 hover:border-slate-600/60 transition-all"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-semibold text-white">{plan.name}</h3>
                      <p className="text-xs text-slate-500 mt-0.5">{plan.duration}</p>
                    </div>
                    <div className="bg-indigo-600/20 border border-indigo-500/30 text-indigo-300 text-sm font-bold px-3 py-1 rounded-lg">
                      ${plan.price}
                    </div>
                  </div>
                  {plan.description && (
                    <p className="text-sm text-slate-400 mb-3">{plan.description}</p>
                  )}
                  {plan.features?.length > 0 && (
                    <ul className="space-y-1 mb-3">
                      {plan.features.map((f, i) => (
                        <li key={i} className="text-xs text-slate-400 flex items-center gap-1.5">
                          <span className="w-1 h-1 rounded-full bg-indigo-400 shrink-0" />
                          {f}
                        </li>
                      ))}
                    </ul>
                  )}
                  {canDelete && (
                    <button
                      onClick={() => deletePlan(plan._id)}
                      className="flex items-center gap-1.5 text-xs text-rose-400 hover:text-rose-300 transition"
                    >
                      <Trash2 size={12} /> Delete
                    </button>
                  )}
                </div>
              ))}
              {plans.length === 0 && (
                <p className="col-span-3 py-10 text-center text-sm text-slate-500">No plans found.</p>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Plans;
