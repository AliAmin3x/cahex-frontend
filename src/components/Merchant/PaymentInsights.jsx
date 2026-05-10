import { FiChevronRight } from "react-icons/fi";

const cards = [
  { label: "Transfers",  value: "$76,000",  sub: "Next transfer",       link: "View Transfers",  color: "#52c6a8" },
  { label: "Disputes",   value: "0",        sub: "Unanswered (2 weeks)", link: "View Disputes",   color: "#4f8ef7" },
  { label: "Radar",      value: "0",        sub: "Payments (2 weeks)",   link: "View Reviews",    color: "#f97316" },
];

const PaymentInsights = () => (
  <div
    className="glow-box rounded-2xl p-6"
    style={{ background: "rgba(13,17,32,0.8)" }}
  >
    <div className="font-syne font-bold text-white text-lg mb-5">Payment Insights</div>
    <div className="grid grid-cols-3 gap-4">
      {cards.map(({ label, value, sub, link, color }) => (
        <div
          key={label}
          className="rounded-xl p-5 flex flex-col justify-between transition-all duration-200 cursor-default"
          style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", minHeight: "140px" }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = `${color}30`; e.currentTarget.style.background = `${color}06`; }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.06)"; e.currentTarget.style.background = "rgba(255,255,255,0.02)"; }}
        >
          <div>
            <div className="text-xs font-syne font-semibold mb-2" style={{ color }}>{label}</div>
            <div className="font-syne font-bold text-white text-2xl">{value}</div>
            <div className="text-xs mt-1" style={{ color: "var(--c-muted)", fontFamily: "'DM Sans',sans-serif" }}>{sub}</div>
          </div>
          <div
            className="flex items-center justify-between pt-3 mt-3 text-xs font-syne font-medium cursor-pointer transition-colors"
            style={{ borderTop: "1px solid rgba(255,255,255,0.05)", color: "var(--c-muted)" }}
            onMouseEnter={e => { e.currentTarget.style.color = "#e8eaf0"; }}
            onMouseLeave={e => { e.currentTarget.style.color = "var(--c-muted)"; }}
          >
            {link} <FiChevronRight size={13} />
          </div>
        </div>
      ))}
    </div>
  </div>
);

export default PaymentInsights;
