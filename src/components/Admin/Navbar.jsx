import React from "react";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  return (
    <div
      className="w-full flex flex-row h-16 fixed z-50 items-center px-6 gap-6"
      style={{ background: "rgba(6,8,15,0.95)", borderBottom: "1px solid rgba(255,255,255,0.06)", backdropFilter: "blur(20px)" }}
    >
      {/* Logo area — same width as sidebar */}
      <div className="flex items-center gap-2.5 w-56 flex-shrink-0 cursor-pointer" onClick={() => navigate("/merchant/dashboard")}>
        <div className="w-7 h-7 rounded-lg flex items-center justify-center font-syne font-bold text-xs" style={{ background: "linear-gradient(135deg,#52c6a8,#4f8ef7)", color: "#06080f", boxShadow: "0 0 14px rgba(82,198,168,0.35)" }}>C</div>
        <span className="font-syne font-bold text-white text-base">CAHEX</span>
      </div>

      {/* Search */}
      <div className="flex-1 max-w-sm">
        <div className="relative flex items-center">
          <svg className="absolute left-3 w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" style={{ color: "var(--c-muted)" }}>
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text" placeholder="Search..."
            className="w-full pl-9 pr-4 py-2 rounded-xl text-sm outline-none"
            style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)", color: "#e8eaf0", fontFamily: "'DM Sans',sans-serif" }}
            onFocus={e => { e.target.style.borderColor = "rgba(82,198,168,0.35)"; }}
            onBlur={e => { e.target.style.borderColor = "rgba(255,255,255,0.07)"; }}
          />
        </div>
      </div>

      <div className="ml-auto flex items-center gap-3">
        {/* Notification bell */}
        <button className="w-8 h-8 rounded-xl flex items-center justify-center transition-all" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)", color: "var(--c-muted)" }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(82,198,168,0.3)"; e.currentTarget.style.color = "#52c6a8"; }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)"; e.currentTarget.style.color = "var(--c-muted)"; }}
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>
        </button>
        {/* Avatar */}
        <div className="w-8 h-8 rounded-xl flex items-center justify-center font-syne font-bold text-xs cursor-pointer" style={{ background: "linear-gradient(135deg,#52c6a8,#4f8ef7)", color: "#06080f" }}>M</div>
      </div>
    </div>
  );
};

export default Navbar;
