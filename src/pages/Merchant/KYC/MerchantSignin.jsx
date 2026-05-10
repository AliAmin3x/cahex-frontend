import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function MerchantSignin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [keepLogged, setKeepLogged] = useState(false);
  const [notRobot, setNotRobot] = useState(false);

  return (
    <div className="min-h-screen flex items-center justify-center p-6" style={{ background: "var(--c-bg)" }}>
      <div className="absolute inset-0 grid-bg opacity-30" />
      <div className="absolute" style={{ top: "20%", left: "50%", transform: "translateX(-50%)", width: "600px", height: "400px", background: "radial-gradient(ellipse, rgba(82,198,168,0.06) 0%, transparent 70%)" }} />

      <div className="relative z-10 w-full max-w-md">
        {/* Logo */}
        <div className="flex items-center gap-3 justify-center mb-8">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center font-syne font-bold text-sm" style={{ background: "linear-gradient(135deg,#52c6a8,#4f8ef7)", color: "#06080f", boxShadow: "0 0 24px rgba(82,198,168,0.4)" }}>C</div>
          <span className="font-syne font-bold text-white text-xl">CAHEX</span>
        </div>

        <div
          className="rounded-2xl p-8 space-y-6"
          style={{ background: "rgba(13,17,32,0.9)", border: "1px solid rgba(255,255,255,0.07)", backdropFilter: "blur(20px)", boxShadow: "0 40px 80px rgba(0,0,0,0.4)" }}
        >
          <div className="text-center">
            <h2 className="font-syne font-bold text-white text-2xl mb-1">Sign In</h2>
            <p className="text-sm" style={{ color: "var(--c-muted)", fontFamily: "'DM Sans',sans-serif" }}>Please login to continue to your account.</p>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-syne font-medium mb-1.5" style={{ color: "#e8eaf0" }}>Email</label>
              <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com"
                className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all"
                style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", color: "#e8eaf0", fontFamily: "'DM Sans',sans-serif" }}
                onFocus={e => { e.target.style.borderColor = "rgba(82,198,168,0.5)"; e.target.style.boxShadow = "0 0 0 3px rgba(82,198,168,0.08)"; }}
                onBlur={e => { e.target.style.borderColor = "rgba(255,255,255,0.08)"; e.target.style.boxShadow = "none"; }}
              />
            </div>
            <div>
              <label className="block text-xs font-syne font-medium mb-1.5" style={{ color: "#e8eaf0" }}>Password</label>
              <div className="relative">
                <input type={showPass ? "text" : "password"} value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••"
                  className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all pr-12"
                  style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", color: "#e8eaf0", fontFamily: "'DM Sans',sans-serif" }}
                  onFocus={e => { e.target.style.borderColor = "rgba(82,198,168,0.5)"; e.target.style.boxShadow = "0 0 0 3px rgba(82,198,168,0.08)"; }}
                  onBlur={e => { e.target.style.borderColor = "rgba(255,255,255,0.08)"; e.target.style.boxShadow = "none"; }}
                />
                <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3 top-1/2 -translate-y-1/2 text-xs" style={{ color: "var(--c-muted)" }}>{showPass ? "Hide" : "Show"}</button>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setKeepLogged(!keepLogged)}>
            <div className="w-4 h-4 rounded flex items-center justify-center transition-all" style={{ background: keepLogged ? "linear-gradient(135deg,#52c6a8,#4f8ef7)" : "rgba(255,255,255,0.04)", border: keepLogged ? "none" : "1px solid rgba(255,255,255,0.15)" }}>
              {keepLogged && <span style={{ color: "#06080f", fontSize: "9px", fontWeight: 700 }}>✓</span>}
            </div>
            <span className="text-xs" style={{ color: "var(--c-muted)", fontFamily: "'DM Sans',sans-serif" }}>Keep me logged in</span>
          </div>

          {/* CAPTCHA */}
          <div className="flex items-center justify-between px-4 py-3 rounded-xl cursor-pointer transition-all" style={{ background: "rgba(255,255,255,0.03)", border: `1px solid ${notRobot ? "rgba(82,198,168,0.4)" : "rgba(255,255,255,0.08)"}` }} onClick={() => setNotRobot(!notRobot)}>
            <div className="flex items-center gap-3">
              <div className="w-5 h-5 rounded flex items-center justify-center transition-all" style={{ background: notRobot ? "linear-gradient(135deg,#52c6a8,#4f8ef7)" : "rgba(255,255,255,0.06)", border: notRobot ? "none" : "1px solid rgba(255,255,255,0.2)" }}>
                {notRobot && <span style={{ color: "#06080f", fontSize: "10px", fontWeight: 700 }}>✓</span>}
              </div>
              <span className="text-sm font-syne font-medium" style={{ color: "#e8eaf0" }}>I'm not a robot</span>
            </div>
            <div className="text-xs text-right" style={{ color: "var(--c-muted)", fontFamily: "'Space Mono',monospace" }}>reCAPTCHA<br />Privacy · Terms</div>
          </div>

          <button
            onClick={() => navigate("/merchant/dashboard")}
            className="w-full py-3.5 rounded-xl font-syne font-semibold text-sm transition-all duration-300"
            style={{ background: "linear-gradient(135deg,#52c6a8,#4f8ef7)", color: "#06080f", boxShadow: "0 0 30px rgba(82,198,168,0.25)" }}
            onMouseEnter={e => e.currentTarget.style.boxShadow = "0 0 50px rgba(82,198,168,0.5)"}
            onMouseLeave={e => e.currentTarget.style.boxShadow = "0 0 30px rgba(82,198,168,0.25)"}
          >
            Sign in →
          </button>

          <p className="text-center text-sm" style={{ color: "var(--c-muted)", fontFamily: "'DM Sans',sans-serif" }}>
            Need an account?{" "}
            <button onClick={() => navigate("/merchant/signup")} className="font-semibold transition-colors" style={{ color: "#52c6a8" }}>Create one</button>
          </p>
        </div>
      </div>
    </div>
  );
}
