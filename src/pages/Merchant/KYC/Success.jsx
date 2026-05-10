import { useNavigate } from "react-router-dom";

export default function Success() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen flex items-center justify-center p-6" style={{ background: "var(--c-bg)" }}>
      <div className="absolute inset-0 grid-bg opacity-30" />
      <div className="absolute" style={{ top: "30%", left: "50%", transform: "translateX(-50%)", width: "500px", height: "500px", background: "radial-gradient(ellipse, rgba(82,198,168,0.08) 0%, transparent 70%)" }} />

      <div className="relative z-10 w-full max-w-md text-center">
        <div className="flex items-center gap-3 justify-center mb-8">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center font-syne font-bold text-sm" style={{ background: "linear-gradient(135deg,#52c6a8,#4f8ef7)", color: "#06080f", boxShadow: "0 0 24px rgba(82,198,168,0.4)" }}>C</div>
          <span className="font-syne font-bold text-white text-xl">CAHEX</span>
        </div>

        <div className="rounded-2xl p-10 space-y-6" style={{ background: "rgba(13,17,32,0.9)", border: "1px solid rgba(82,198,168,0.2)", backdropFilter: "blur(20px)", boxShadow: "0 0 60px rgba(82,198,168,0.1)" }}>
          {/* Success icon */}
          <div className="flex justify-center">
            <div className="relative">
              <div className="w-24 h-24 rounded-full flex items-center justify-center" style={{ background: "linear-gradient(135deg,rgba(82,198,168,0.15),rgba(79,142,247,0.15))", border: "1px solid rgba(82,198,168,0.3)", boxShadow: "0 0 40px rgba(82,198,168,0.2)" }}>
                <div className="w-16 h-16 rounded-full flex items-center justify-center font-bold text-3xl" style={{ background: "linear-gradient(135deg,#52c6a8,#4f8ef7)", color: "#06080f" }}>✓</div>
              </div>
              <div className="spin-slow absolute inset-0 rounded-full" style={{ border: "1px dashed rgba(82,198,168,0.3)" }} />
            </div>
          </div>

          <div>
            <div className="badge inline-flex mb-4"><span className="badge-dot" />KYC Approved</div>
            <h2 className="font-syne font-bold text-white text-2xl mb-2">Submission Approved!</h2>
            <p className="text-sm" style={{ color: "var(--c-muted)", fontFamily: "'DM Sans',sans-serif", lineHeight: 1.7 }}>
              Your identity has been verified. You now have full access to the CAHEX merchant dashboard.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3">
            {[["KYC", "Verified"], ["Account", "Active"], ["Access", "Full"]].map(([a, b]) => (
              <div key={a} className="rounded-xl p-3" style={{ background: "rgba(82,198,168,0.06)", border: "1px solid rgba(82,198,168,0.15)" }}>
                <div className="font-syne font-bold text-xs grad-text">{a}</div>
                <div className="text-xs mt-0.5" style={{ color: "var(--c-muted)" }}>{b}</div>
              </div>
            ))}
          </div>

          <button
            onClick={() => navigate("/merchant/dashboard")}
            className="w-full py-3.5 rounded-xl font-syne font-semibold text-sm transition-all duration-300"
            style={{ background: "linear-gradient(135deg,#52c6a8,#4f8ef7)", color: "#06080f", boxShadow: "0 0 30px rgba(82,198,168,0.25)" }}
            onMouseEnter={e => e.currentTarget.style.boxShadow = "0 0 50px rgba(82,198,168,0.5)"}
            onMouseLeave={e => e.currentTarget.style.boxShadow = "0 0 30px rgba(82,198,168,0.25)"}
          >Go to Dashboard →</button>
        </div>
      </div>
    </div>
  );
}
