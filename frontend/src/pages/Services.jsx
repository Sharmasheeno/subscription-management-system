import { useEffect, useState } from "react";
import { Plus, Trash2, Wrench } from "lucide-react";
import API from "../api/axios";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { useAuth } from "../context/AuthContext";

const Services = () => {
  const { user } = useAuth();
  const role = user?.role;
  const canCreate = role === "admin";
  const canDelete = role === "admin";

  const [services, setServices] = useState([]);
  const [form, setForm] = useState({ name: "", description: "", status: "active" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchServices = async () => {
    try {
      const res = await API.get("/services");
      setServices(res.data);
    } catch {
      setError("Failed to load services.");
    }
  };

  useEffect(() => { fetchServices(); }, []);

  const createService = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      await API.post("/services", form);
      setForm({ name: "", description: "", status: "active" });
      fetchServices();
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to create service.");
    } finally {
      setLoading(false);
    }
  };

  const deleteService = async (id) => {
    if (!window.confirm("Delete this service?")) return;
    try {
      await API.delete(`/services/${id}`);
      fetchServices();
    } catch {
      setError("Failed to delete service.");
    }
  };

  return (
    <div className="flex bg-slate-950 min-h-screen text-white">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Navbar title="Services" />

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
                Add New Service
              </h2>
              <form onSubmit={createService} className="grid grid-cols-2 lg:grid-cols-3 gap-3">
                <input
                  className="bg-slate-800 border border-slate-700/60 rounded-lg px-3 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/30"
                  placeholder="Service Name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                />
                <input
                  className="bg-slate-800 border border-slate-700/60 rounded-lg px-3 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/30"
                  placeholder="Description"
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                />
                <select
                  className="bg-slate-800 border border-slate-700/60 rounded-lg px-3 py-2.5 text-sm text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/30"
                  value={form.status}
                  onChange={(e) => setForm({ ...form, status: e.target.value })}
                >
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
                <button
                  type="submit"
                  disabled={loading}
                  className="lg:col-span-3 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-semibold text-sm py-2.5 rounded-lg transition"
                >
                  {loading ? "Adding..." : "Add Service"}
                </button>
              </form>
            </div>
          )}

          <div>
            <h2 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3 flex items-center gap-2">
              <Wrench size={13} />
              {services.length} Service{services.length !== 1 ? "s" : ""}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {services.map((service) => (
                <div
                  key={service._id}
                  className="bg-slate-900 border border-slate-700/40 rounded-xl p-5 hover:border-slate-600/60 transition-all"
                >
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-semibold text-white">{service.name}</h3>
                    <span
                      className={
                        "text-xs font-semibold px-2 py-0.5 rounded-full " +
                        (service.status === "active"
                          ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
                          : "bg-slate-700 text-slate-400 border border-slate-600")
                      }
                    >
                      {service.status}
                    </span>
                  </div>
                  {service.description && (
                    <p className="text-sm text-slate-400 mb-3">{service.description}</p>
                  )}
                  {canDelete && (
                    <button
                      onClick={() => deleteService(service._id)}
                      className="flex items-center gap-1.5 text-xs text-rose-400 hover:text-rose-300 transition"
                    >
                      <Trash2 size={12} /> Delete
                    </button>
                  )}
                </div>
              ))}
              {services.length === 0 && (
                <p className="col-span-3 py-10 text-center text-sm text-slate-500">No services found.</p>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Services;
