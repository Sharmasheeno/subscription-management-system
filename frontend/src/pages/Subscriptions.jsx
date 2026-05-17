import { useEffect, useState } from "react";
import { Plus, Trash2, RefreshCw } from "lucide-react";
import API from "../api/axios";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { useAuth } from "../context/AuthContext";

const statusBadge = {
  active: "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30",
  expired: "bg-slate-700 text-slate-400 border border-slate-600",
  cancelled: "bg-rose-500/20 text-rose-300 border border-rose-500/30",
};

const Subscriptions = () => {
  const { user } = useAuth();
  const role = user?.role;
  const canCreate = true;
  const canDelete = role === "admin" || role === "sales";

  const [subscriptions, setSubscriptions] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [plans, setPlans] = useState([]);
  const [services, setServices] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ customer: "", plan: "", service: "", startDate: "", endDate: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchAll = async () => {
    try {
      const [subRes, customersRes, planRes, svcRes] = await Promise.all([
        API.get("/subscriptions"),
        API.get("/customers"),
        API.get("/plans"),
        API.get("/services"),
      ]);
      setSubscriptions(subRes.data);
      setCustomers(customersRes.data);
      setPlans(planRes.data);
      setServices(svcRes.data);
    } catch {
      setError("Failed to load data.");
    }
  };

  useEffect(() => { fetchAll(); }, []);

  const createSubscription = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      await API.post("/subscriptions", form);
      setForm({ customer: "", plan: "", service: "", startDate: "", endDate: "" });
      setShowForm(false);
      fetchAll();
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to create subscription.");
    } finally {
      setLoading(false);
    }
  };

  const deleteSubscription = async (id) => {
    if (!window.confirm("Delete this subscription?")) return;
    try {
      await API.delete(`/subscriptions/${id}`);
      fetchAll();
    } catch {
      setError("Failed to delete subscription.");
    }
  };

  const selectClass = "bg-slate-800 border border-slate-700/60 rounded-lg px-3 py-2.5 text-sm text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/30";
  const inputClass = "bg-slate-800 border border-slate-700/60 rounded-lg px-3 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/30";

  return (
    <div className="flex bg-slate-950 min-h-screen text-white">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Navbar title="Subscriptions" />

        <main className="flex-1 p-6 space-y-6">
          {error && (
            <div className="bg-rose-500/10 border border-rose-500/30 text-rose-300 px-4 py-3 rounded-lg text-sm">
              {error}
            </div>
          )}

          {/* Header + toggle form button */}
          <div className="flex items-center justify-between">
            <h2 className="text-xs font-semibold text-slate-500 uppercase tracking-wider flex items-center gap-2">
              <RefreshCw size={13} />
              {subscriptions.length} Subscription{subscriptions.length !== 1 ? "s" : ""}
            </h2>
            {canCreate && (
              <button
                onClick={() => setShowForm(!showForm)}
                className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold px-4 py-2 rounded-lg transition"
              >
                <Plus size={15} />
                {showForm ? "Cancel" : "New Subscription"}
              </button>
            )}
          </div>

          {/* Create form */}
          {showForm && (
            <div className="bg-slate-900 border border-slate-700/40 rounded-xl p-5">
              <h2 className="text-sm font-semibold text-slate-300 mb-4">New Subscription</h2>
              <form onSubmit={createSubscription} className="grid grid-cols-2 lg:grid-cols-3 gap-3">
                <select
                  className={selectClass}
                  value={form.customer}
                  onChange={(e) => setForm({ ...form, customer: e.target.value })}
                  required
                >
                  <option value="">Select Customer</option>
                  {customers.map((c) => (
                    <option key={c._id} value={c._id}>{c.name}</option>
                  ))}
                </select>

                <select
                  className={selectClass}
                  value={form.plan}
                  onChange={(e) => setForm({ ...form, plan: e.target.value })}
                  required
                >
                  <option value="">Select Plan</option>
                  {plans.map((p) => (
                    <option key={p._id} value={p._id}>{p.name} — ${p.price}</option>
                  ))}
                </select>

                <select
                  className={selectClass}
                  value={form.service}
                  onChange={(e) => setForm({ ...form, service: e.target.value })}
                >
                  <option value="">Select Service (optional)</option>
                  {services.map((s) => (
                    <option key={s._id} value={s._id}>{s.name}</option>
                  ))}
                </select>

                <div className="flex flex-col gap-1">
                  <label className="text-xs text-slate-400">Start Date</label>
                  <input
                    type="date"
                    className={inputClass}
                    value={form.startDate}
                    onChange={(e) => setForm({ ...form, startDate: e.target.value })}
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-xs text-slate-400">End Date</label>
                  <input
                    type="date"
                    className={inputClass}
                    value={form.endDate}
                    onChange={(e) => setForm({ ...form, endDate: e.target.value })}
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="self-end bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-semibold text-sm py-2.5 rounded-lg transition"
                >
                  {loading ? "Creating..." : "Create"}
                </button>
              </form>
            </div>
          )}

          {/* Table */}
          <div className="bg-slate-900 border border-slate-700/40 rounded-xl overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-700/40">
                  <th className="px-4 py-3 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider">Customer</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider">Plan</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider">Service</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider">Status</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider">End Date</th>
                  {canDelete && (
                    <th className="px-4 py-3 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider">Action</th>
                  )}
                </tr>
              </thead>
              <tbody>
                {subscriptions.map((sub) => (
                  <tr key={sub._id} className="border-b border-slate-800/60 hover:bg-slate-800/30 transition">
                    <td className="px-4 py-3 font-medium text-white">{sub.customer?.name || "—"}</td>
                    <td className="px-4 py-3 text-slate-300">{sub.plan?.name || "—"}</td>
                    <td className="px-4 py-3 text-slate-400">{sub.service?.name || "—"}</td>
                    <td className="px-4 py-3">
                      <span className={`text-xs font-semibold px-2 py-0.5 rounded-full capitalize ${statusBadge[sub.status] || ""}`}>
                        {sub.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-slate-400">{sub.endDate?.slice(0, 10) || "—"}</td>
                    {canDelete && (
                      <td className="px-4 py-3">
                        <button
                          onClick={() => deleteSubscription(sub._id)}
                          className="flex items-center gap-1.5 text-xs text-rose-400 hover:text-rose-300 transition"
                        >
                          <Trash2 size={12} /> Delete
                        </button>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
            {subscriptions.length === 0 && (
              <p className="py-10 text-center text-sm text-slate-500">No subscriptions found.</p>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Subscriptions;
