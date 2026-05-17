import { useEffect, useState } from "react";
import { UserPlus, Trash2, Users } from "lucide-react";
import API from "../api/axios";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { useAuth } from "../context/AuthContext";

const Customers = () => {
  const { user } = useAuth();
  const role = user?.role;
  const canCreate = role === "admin" || role === "sales";
  const canDelete = role === "admin";

  const [customers, setCustomers] = useState([]);
  const [form, setForm] = useState({ name: "", email: "", phone: "", address: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchCustomers = async () => {
    try {
      const res = await API.get("/customers");
      setCustomers(res.data);
    } catch {
      setError("Failed to load customers.");
    }
  };

  useEffect(() => { fetchCustomers(); }, []);

  const createCustomer = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      await API.post("/customers", form);
      setForm({ name: "", email: "", phone: "", address: "" });
      fetchCustomers();
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to create customer.");
    } finally {
      setLoading(false);
    }
  };

  const deleteCustomer = async (id) => {
    if (!window.confirm("Delete this customer?")) return;
    try {
      await API.delete(`/customers/${id}`);
      fetchCustomers();
    } catch {
      setError("Failed to delete customer.");
    }
  };

  return (
    <div className="flex bg-slate-950 min-h-screen text-white">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Navbar title="Customers" />

        <main className="flex-1 p-6 space-y-6">
          {error && (
            <div className="bg-rose-500/10 border border-rose-500/30 text-rose-300 px-4 py-3 rounded-lg text-sm">
              {error}
            </div>
          )}

          {canCreate && (
            <div className="bg-slate-900 border border-slate-700/40 rounded-xl p-5">
              <h2 className="text-sm font-semibold text-slate-300 mb-4 flex items-center gap-2">
                <UserPlus size={15} className="text-indigo-400" />
                Add New Customer
              </h2>
              <form onSubmit={createCustomer} className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                {[
                  { key: "name", placeholder: "Full Name" },
                  { key: "email", placeholder: "Email Address" },
                  { key: "phone", placeholder: "Phone Number" },
                  { key: "address", placeholder: "Address" },
                ].map(({ key, placeholder }) => (
                  <input
                    key={key}
                    className="bg-slate-800 border border-slate-700/60 rounded-lg px-3 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/30"
                    placeholder={placeholder}
                    value={form[key]}
                    onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                    required={key === "name" || key === "email"}
                  />
                ))}
                <button
                  type="submit"
                  disabled={loading}
                  className="lg:col-span-4 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-semibold text-sm py-2.5 rounded-lg transition"
                >
                  {loading ? "Adding..." : "Add Customer"}
                </button>
              </form>
            </div>
          )}

          <div>
            <h2 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3 flex items-center gap-2">
              <Users size={13} />
              {customers.length} Customer{customers.length !== 1 ? "s" : ""}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {customers.map((c) => (
                <div
                  key={c._id}
                  className="bg-slate-900 border border-slate-700/40 rounded-xl p-5 hover:border-slate-600/60 transition-all"
                >
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <div className="min-w-0">
                      <h3 className="font-semibold text-white truncate">{c.name}</h3>
                      <p className="text-sm text-slate-400 truncate">{c.email}</p>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-300 font-bold text-sm shrink-0">
                      {c.name?.[0]?.toUpperCase()}
                    </div>
                  </div>
                  {c.phone && <p className="text-xs text-slate-500 mb-1">{c.phone}</p>}
                  {c.address && <p className="text-xs text-slate-500">{c.address}</p>}
                  {canDelete && (
                    <button
                      onClick={() => deleteCustomer(c._id)}
                      className="mt-3 flex items-center gap-1.5 text-xs text-rose-400 hover:text-rose-300 transition"
                    >
                      <Trash2 size={12} /> Delete
                    </button>
                  )}
                </div>
              ))}
              {customers.length === 0 && (
                <p className="col-span-3 py-10 text-center text-sm text-slate-500">No customers found.</p>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Customers;
