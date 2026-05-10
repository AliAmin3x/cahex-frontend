import { IoMdTrendingUp, IoMdTrendingDown } from "react-icons/io";

const stats = [
  { title: "Total Merchants",    value: "689",     change: "8.5", up: true,  icon: "👥", color: "#52c6a8" },
  { title: "Total Transactions", value: "10,231",  change: "1.3", up: true,  icon: "📦", color: "#4f8ef7" },
  { title: "Transaction Volume", value: "$89,000", change: "4.3", up: false, icon: "📈", color: "#52c6a8" },
  { title: "Fraud Alerts",       value: "47%",     change: "1.8", up: true,  icon: "⚠️", color: "#f7931a" },
];

const MerchantAnalytics = () => (
  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
    {stats.map((s) => (
      <div key={s.title} className="glow-box rounded-2xl p-5 transition-all duration-300" style={{ background: "rgba(13,17,32,0.8)" }}>
        <div className="flex items-center justify-between mb-4">
          <span className="text-xs font-syne font-medium" style={{ color: "var(--c-muted)" }}>{s.title}</span>
          <div className="w-9 h-9 rounded-xl flex items-center justify-center text-lg" style={{ background: `${s.color}12`, border: `1px solid ${s.color}25` }}>{s.icon}</div>
        </div>
        <div className="font-syne font-bold text-2xl text-white mb-2">{s.value}</div>
        <div className="flex items-center gap-1.5 text-xs" style={{ color: s.up ? "#52c6a8" : "#ff6b6b", fontFamily: "'DM Sans',sans-serif" }}>
          {s.up ? <IoMdTrendingUp /> : <IoMdTrendingDown />}
          <span>{s.change}% {s.up ? "up" : "down"} from last period</span>
        </div>
      </div>
    ))}
  </div>
);

export default MerchantAnalytics;
