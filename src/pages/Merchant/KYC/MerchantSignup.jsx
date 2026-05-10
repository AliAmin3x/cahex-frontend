import { GoStack } from "react-icons/go";
import { TbBolt } from "react-icons/tb";
import { FiCodesandbox } from "react-icons/fi";
import { useNavigate } from "react-router-dom";

const steps = [
  { icon: GoStack, title: "Personal Information", desc: "Provide your First name, Last name and Nick name.", color: "#52c6a8" },
  { icon: FiCodesandbox, title: "Add Credit/Debit Card", desc: "Provide us with your bank details to continue respectively.", color: "#4f8ef7" },
  { icon: TbBolt, title: "Residential Address", desc: "Provide us with your permanent and residential address.", color: "#52c6a8" },
];

export default function MerchantSignup() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center p-6" style={{ background: "var(--c-bg)" }}>
      <div className="absolute inset-0 grid-bg opacity-30" />
      <div className="absolute" style={{ top: "20%", left: "50%", transform: "translateX(-50%)", width: "600px", height: "400px", background: "radial-gradient(ellipse, rgba(79,142,247,0.06) 0%, transparent 70%)" }} />

      <div className="relative z-10 w-full max-w-md">
        <div className="flex items-center gap-3 justify-center mb-8">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center font-syne font-bold text-sm" style={{ background: "linear-gradient(135deg,#52c6a8,#4f8ef7)", color: "#06080f", boxShadow: "0 0 24px rgba(82,198,168,0.4)" }}>C</div>
          <span className="font-syne font-bold text-white text-xl">CAHEX</span>
        </div>

        <div className="rounded-2xl p-8 space-y-6" style={{ background: "rgba(13,17,32,0.9)", border: "1px solid rgba(255,255,255,0.07)", backdropFilter: "blur(20px)", boxShadow: "0 40px 80px rgba(0,0,0,0.4)" }}>
          <div className="text-center">
            <div className="badge inline-flex mb-3"><span className="badge-dot" />KYC Verification</div>
            <h2 className="font-syne font-bold text-white text-2xl mb-1">Tier 1 Requirements</h2>
            <p className="text-sm" style={{ color: "var(--c-muted)", fontFamily: "'DM Sans',sans-serif" }}>The following information is required to continue.</p>
          </div>

          <div className="space-y-3">
            {steps.map(({ icon: Icon, title, desc, color }, i) => (
              <div key={i} className="flex items-center gap-4 p-4 rounded-xl transition-all duration-200" style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)" }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = `${color}40`; e.currentTarget.style.background = `${color}08`; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.06)"; e.currentTarget.style.background = "rgba(255,255,255,0.02)"; }}
              >
                <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: `${color}15`, border: `1px solid ${color}30` }}>
                  <Icon size={18} style={{ color }} />
                </div>
                <div>
                  <div className="font-syne font-semibold text-sm text-white">{title}</div>
                  <div className="text-xs mt-0.5" style={{ color: "var(--c-muted)", fontFamily: "'DM Sans',sans-serif" }}>{desc}</div>
                </div>
                <div className="ml-auto text-xs font-mono-space" style={{ color: "var(--c-muted)" }}>0{i + 1}</div>
              </div>
            ))}
          </div>

          <button
            onClick={() => navigate("/merchant/signup/personal-info")}
            className="w-full py-3.5 rounded-xl font-syne font-semibold text-sm transition-all duration-300"
            style={{ background: "linear-gradient(135deg,#52c6a8,#4f8ef7)", color: "#06080f", boxShadow: "0 0 30px rgba(82,198,168,0.25)" }}
            onMouseEnter={e => e.currentTarget.style.boxShadow = "0 0 50px rgba(82,198,168,0.5)"}
            onMouseLeave={e => e.currentTarget.style.boxShadow = "0 0 30px rgba(82,198,168,0.25)"}
          >
            Accept & Proceed →
          </button>

          <p className="text-center text-sm" style={{ color: "var(--c-muted)", fontFamily: "'DM Sans',sans-serif" }}>
            Already have an account?{" "}
            <button onClick={() => navigate("/merchant/signin")} className="font-semibold" style={{ color: "#52c6a8" }}>Sign In</button>
          </p>
        </div>
      </div>
    </div>
  );
}
