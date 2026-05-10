import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Field = ({ label, type = "text", placeholder }) => (
  <div>
    <label className="block text-xs font-syne font-medium mb-1.5" style={{ color: "#e8eaf0" }}>{label}</label>
    <input type={type} placeholder={placeholder}
      className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all"
      style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", color: "#e8eaf0", fontFamily: "'DM Sans',sans-serif" }}
      onFocus={e => { e.target.style.borderColor = "rgba(82,198,168,0.5)"; e.target.style.boxShadow = "0 0 0 3px rgba(82,198,168,0.08)"; }}
      onBlur={e => { e.target.style.borderColor = "rgba(255,255,255,0.08)"; e.target.style.boxShadow = "none"; }}
    />
  </div>
);

export default function PersonalInfo() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen flex items-center justify-center p-6" style={{ background: "var(--c-bg)" }}>
      <div className="absolute inset-0 grid-bg opacity-30" />
      <div className="relative z-10 w-full max-w-md">
        <div className="flex items-center gap-3 justify-center mb-8">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center font-syne font-bold text-sm" style={{ background: "linear-gradient(135deg,#52c6a8,#4f8ef7)", color: "#06080f", boxShadow: "0 0 24px rgba(82,198,168,0.4)" }}>C</div>
          <span className="font-syne font-bold text-white text-xl">CAHEX</span>
        </div>

        <div className="rounded-2xl p-8 space-y-5" style={{ background: "rgba(13,17,32,0.9)", border: "1px solid rgba(255,255,255,0.07)", backdropFilter: "blur(20px)" }}>
          {/* Progress */}
          <div className="flex items-center gap-2">
            {[1,2,3].map(n => (
              <div key={n} className="flex-1 h-1 rounded-full transition-all" style={{ background: n === 1 ? "linear-gradient(90deg,#52c6a8,#4f8ef7)" : "rgba(255,255,255,0.08)" }} />
            ))}
          </div>
          <div className="flex justify-between">
            <span className="font-syne font-semibold text-white text-xl">Personal Information</span>
            <span className="text-xs font-mono-space" style={{ color: "var(--c-muted)" }}>Step 1 of 3</span>
          </div>
          <p className="text-sm" style={{ color: "var(--c-muted)", fontFamily: "'DM Sans',sans-serif" }}>Provide your personal information to get started.</p>

          <div className="grid grid-cols-2 gap-4">
            <Field label="First Name" placeholder="John" />
            <Field label="Last Name" placeholder="Doe" />
          </div>
          <Field label="Gender" placeholder="e.g. Male" />
          <Field label="Date of Birth" type="date" />
          <Field label="Email" type="email" placeholder="you@example.com" />
          <Field label="Password" type="password" placeholder="••••••••" />

          <button
            onClick={() => navigate("/merchant/signup/credit-info")}
            className="w-full py-3.5 rounded-xl font-syne font-semibold text-sm transition-all duration-300"
            style={{ background: "linear-gradient(135deg,#52c6a8,#4f8ef7)", color: "#06080f", boxShadow: "0 0 30px rgba(82,198,168,0.25)" }}
            onMouseEnter={e => e.currentTarget.style.boxShadow = "0 0 50px rgba(82,198,168,0.5)"}
            onMouseLeave={e => e.currentTarget.style.boxShadow = "0 0 30px rgba(82,198,168,0.25)"}
          >Proceed →</button>
        </div>
      </div>
    </div>
  );
}
