import { useEffect, useState } from "react";
import { Plus, Trash2, Wallet } from "lucide-react";
import API from "../api/axios";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { useAuth } from "../context/AuthContext";

const paymentStatusBadge = {
  paid: "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30",
  pending: "bg-amber-500/20 text-amber-300 border border-amber-500/30",
  failed: "bg-rose-500/20 text-rose-300 border border-rose-500/30",
};

const Payments = () => {
  const { user } = useAuth();
  const role = user?.role;
  const canCreate = true;
  const canDelete = role === "admin";

  const [payments, setPayments] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [subscriptions, setSubscriptions] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ customer: "", subscription: "", amount: "", method: "cash", status: "paid" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchAll = async () => {
    try {
      const [payRes, customersRes, subRes] = await Promise.all([
        API.get("/payments"),
        API.get("/customers"),
        API.get("/subscriptions"),
      ]);
      setPayments(payRes.data);
      setCustomers(customersRes.data);
      setSubscriptions(subRes.data);
    } catch {
      setError("Failed to load data.");
    }
  };

  useEffect(() => { fetchAll(); }, []);

  const createPayment = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      await API.post("/payments", { ...form, amount: Number(form.amount) });
      setForm({ customer: "", subscription: "", amount: "", method: "cash", status: "paid" });
      setShowForm(false);
      fetchAll();
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to create payment.");
    } finally {
      setLoading(false);
    }
  };

  const deletePayment = async (id) => {
    if (!window.confirm("Delete this payment?")) return;
    try {
      await API.delete(`/payments/${id}`);
      fetchAll();
    } catch {
      setError("Failed to delete payment.");
    }
  };

  const selectClass = "bg-slate-800 border border-slate-700/60 rounded-lg px-3 py-2.5 text-sm text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/30";
  const inputClass = "bg-slate-800 border border-slate-700/60 rounded-lg px-3 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/30";

  return (
    <div className="flex bg-slate-950 min-h-screen text-white">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Navbar title="Payments" />

        <main className="flex-1 p-6 space-y-6">
          {error && (
            <div className="bg-rose-500/10 border border-rose-500/30 text-rose-300 px-4 py-3 rounded-lg text-sm">
              {error}
            </div>
          )}

          <div className="flex items-center justify-between">
            <h2 className="text-xs font-semibold text-slate-500 uppercase tracking-wider flex items-center gap-2">
              <Wallet size={13} />
              {payments.length} Payment{payments.length !== 1 ? "s" : ""}
            </h2>
            {canCreate && (
              <button
                onClick={() => setShowForm(!showForm)}
                className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold px-4 py-2 rounded-lg transition"
              >
                <Plus size={15} />
                {showForm ? "Cancel" : "New Payment"}
              </button>
            )}
          </div>

          {showForm && (
            <div className="bg-slate-900 border border-slate-700/40 rounded-xl p-5">
              <h2 className="text-sm font-semibold text-slate-300 mb-4">New Payment</h2>
              <form onSubmit={createPayment} className="grid grid-cols-2 lg:grid-cols-3 gap-3">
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
                  value={form.subscription}
                  onChange={(e) => setForm({ ...form, subscription: e.target.value })}
                >
                  <option value="">Select Subscription (optional)</option>
                  {subscriptions.map((s) => (
                    <option key={s._id} value={s._id}>
                      {s.customer?.name} — {s.plan?.name}
                    </option>
                  ))}
                </select>

                <input
                  type="number"
                  className={inputClass}
                  placeholder="Amount ($)"
                  value={form.amount}
                  onChange={(e) => setForm({ ...form, amount: e.target.value })}
                  required
                  min="0"
                  step="0.01"
                />

                <select
                  className={selectClass}
                  value={form.method}
                  onChange={(e) => setForm({ ...form, method: e.target.value })}
                >
                  <option value="cash">Cash</option>
                  <option value="card">Card</option>
                  <option value="mobile">Mobile</option>
                  <option value="bank">Bank</option>
                </select>

                <select
                  className={selectClass}
                  value={form.status}
                  onChange={(e) => setForm({ ...form, status: e.target.value })}
                >
                  <option value="paid">Paid</option>
                  <option value="pending">Pending</option>
                  <option value="failed">Failed</option>
                </select>

                <button
                  type="submit"
                  disabled={loading}
                  className="bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-semibold text-sm py-2.5 rounded-lg transition"
                >
                  {loading ? "Creating..." : "Create"}
                </button>
              </form>
            </div>
          )}

          <div className="bg-slate-900 border border-slate-700/40 rounded-xl overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-700/40">
                  <th className="px-4 py-3 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider">Customer</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider">Amount</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider">Method</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider">Status</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider">Date</th>
                  {canDelete && (
                    <th className="px-4 py-3 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider">Action</th>
                  )}
                </tr>
              </thead>
              <tbody>
                {payments.map((payment) => (
                  <tr key={payment._id} className="border-b border-slate-800/60 hover:bg-slate-800/30 transition">
                    <td className="px-4 py-3 font-medium text-white">{payment.customer?.name || "—"}</td>
                    <td className="px-4 py-3 text-emerald-400 font-semibold">${payment.amount}</td>
                    <td className="px-4 py-3 text-slate-300 capitalize">{payment.method}</td>
                    <td className="px-4 py-3">
                      <span className={`text-xs font-semibold px-2 py-0.5 rounded-full capitalize ${paymentStatusBadge[payment.status] || ""}`}>
                        {payment.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-slate-400">{payment.paidAt?.slice(0, 10) || "—"}</td>
                    {canDelete && (
                      <td className="px-4 py-3">
                        <button
                          onClick={() => deletePayment(payment._id)}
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
            {payments.length === 0 && (
              <p className="py-10 text-center text-sm text-slate-500">No payments found.</p>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Payments;
