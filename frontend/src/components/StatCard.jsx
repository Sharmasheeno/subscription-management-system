const StatCard = ({ title, value, icon: Icon, color = "indigo", sub }) => {
  const colors = {
    indigo: "bg-indigo-600/20 text-indigo-400 border-indigo-500/30",
    emerald: "bg-emerald-600/20 text-emerald-400 border-emerald-500/30",
    amber: "bg-amber-600/20 text-amber-400 border-amber-500/30",
    sky: "bg-sky-600/20 text-sky-400 border-sky-500/30",
  };

  return (
    <div className="bg-slate-900 border border-slate-700/40 rounded-xl p-5 hover:border-slate-600/60 transition-all">
      <div className="flex items-center justify-between mb-3">
        <span className="text-sm text-slate-400 font-medium">{title}</span>
        {Icon && (
          <div className={`w-9 h-9 rounded-lg flex items-center justify-center border ${colors[color]}`}>
            <Icon size={17} />
          </div>
        )}
      </div>
      <p className="text-2xl font-bold text-white">{value}</p>
      {sub && <p className="text-xs text-slate-500 mt-1">{sub}</p>}
    </div>
  );
};

export default StatCard;
