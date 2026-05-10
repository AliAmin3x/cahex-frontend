import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const LoginForm = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/admin/dashboard", { state: { userEmail: email } });
  };

  return (
    <div className="min-h-screen flex" style={{ background: "var(--c-bg)" }}>
      {/* Left panel */}
      <div
        className="hidden lg:flex flex-col justify-between w-2/5 p-12 relative overflow-hidden"
        style={{ background: "linear-gradient(160deg, #0d1a14 0%, #06080f 100%)", borderRight: "1px solid rgba(82,198,168,0.08)" }}
      >
        <div className="absolute inset-0 grid-bg opacity-40" />
        <div className="absolute" style={{ top: "30%", left: "10%", width: "400px", height: "400px", background: "radial-gradient(ellipse, rgba(82,198,168,0.08) 0%, transparent 70%)" }} />

        <div className="relative z-10 flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center font-syne font-bold text-sm" style={{ background: "linear-gradient(135deg,#52c6a8,#4f8ef7)", color: "#06080f", boxShadow: "0 0 20px rgba(82,198,168,0.4)" }}>C</div>
          <span className="font-syne font-bold text-white text-xl">CAHEX</span>
        </div>

        <div className="relative z-10 space-y-6">
          <div className="badge inline-flex"><span className="badge-dot" />Admin Portal</div>
          <h2 className="font-syne font-bold text-white" style={{ fontSize: "42px", lineHeight: 1.1 }}>
            Manage your<br /><span className="grad-text">payment gateway</span><br />from one place.
          </h2>
          <p style={{ color: "var(--c-muted)", fontFamily: "'DM Sans',sans-serif", lineHeight: 1.7 }}>
            Full control over merchants, transactions, fraud detection, and revenue analytics.
          </p>
          <div className="flex gap-6 pt-2">
            {[["689", "Merchants"], ["10k+", "Transactions"], ["99.9%", "Uptime"]].map(([v, l]) => (
              <div key={l}>
                <div className="font-syne font-bold text-xl grad-text">{v}</div>
                <div className="text-xs" style={{ color: "var(--c-muted)" }}>{l}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10 text-xs" style={{ color: "var(--c-muted)" }}>© 2024 CAHEX Network</div>
      </div>

      {/* Right panel — form */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-md space-y-8">
          <div className="lg:hidden flex items-center gap-2 mb-6">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center font-syne font-bold text-xs" style={{ background: "linear-gradient(135deg,#52c6a8,#4f8ef7)", color: "#06080f" }}>C</div>
            <span className="font-syne font-bold text-white text-lg">CAHEX</span>
          </div>

          <div>
            <h1 className="font-syne font-bold text-white text-3xl mb-2">Welcome back</h1>
            <p style={{ color: "var(--c-muted)", fontFamily: "'DM Sans',sans-serif" }}>Sign in to your admin account to continue.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-syne font-medium mb-2" style={{ color: "#e8eaf0" }}>Email address</label>
              <input
                type="email" value={email} onChange={e => setEmail(e.target.value)} required
                placeholder="admin@cahex.io"
                className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-200"
                style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", color: "#e8eaf0", fontFamily: "'DM Sans',sans-serif" }}
                onFocus={e => { e.target.style.borderColor = "rgba(82,198,168,0.5)"; e.target.style.boxShadow = "0 0 0 3px rgba(82,198,168,0.08)"; }}
                onBlur={e => { e.target.style.borderColor = "rgba(255,255,255,0.08)"; e.target.style.boxShadow = "none"; }}
              />
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-sm font-syne font-medium" style={{ color: "#e8eaf0" }}>Password</label>
                <button type="button" className="text-xs transition-colors" style={{ color: "#52c6a8", fontFamily: "'DM Sans',sans-serif" }}>Forgot password?</button>
              </div>
              <div className="relative">
                <input
                  type={showPass ? "text" : "password"} value={password} onChange={e => setPassword(e.target.value)} required
                  placeholder="••••••••"
                  className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-200 pr-12"
                  style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", color: "#e8eaf0", fontFamily: "'DM Sans',sans-serif" }}
                  onFocus={e => { e.target.style.borderColor = "rgba(82,198,168,0.5)"; e.target.style.boxShadow = "0 0 0 3px rgba(82,198,168,0.08)"; }}
                  onBlur={e => { e.target.style.borderColor = "rgba(255,255,255,0.08)"; e.target.style.boxShadow = "none"; }}
                />
                <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3 top-1/2 -translate-y-1/2 text-xs" style={{ color: "var(--c-muted)" }}>
                  {showPass ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div
                onClick={() => setRemember(!remember)}
                className="w-5 h-5 rounded flex items-center justify-center cursor-pointer transition-all"
                style={{ background: remember ? "linear-gradient(135deg,#52c6a8,#4f8ef7)" : "rgba(255,255,255,0.04)", border: remember ? "none" : "1px solid rgba(255,255,255,0.15)" }}
              >
                {remember && <span style={{ color: "#06080f", fontSize: "11px", fontWeight: 700 }}>✓</span>}
              </div>
              <label className="text-sm cursor-pointer" style={{ color: "var(--c-muted)", fontFamily: "'DM Sans',sans-serif" }} onClick={() => setRemember(!remember)}>
                Remember me for 30 days
              </label>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl font-syne font-semibold text-sm transition-all duration-300"
              style={{ background: "linear-gradient(135deg,#52c6a8,#4f8ef7)", color: "#06080f", boxShadow: "0 0 30px rgba(82,198,168,0.25)" }}
              onMouseEnter={e => { e.currentTarget.style.boxShadow = "0 0 50px rgba(82,198,168,0.5)"; }}
              onMouseLeave={e => { e.currentTarget.style.boxShadow = "0 0 30px rgba(82,198,168,0.25)"; }}
            >
              Sign in to Admin Panel →
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;
