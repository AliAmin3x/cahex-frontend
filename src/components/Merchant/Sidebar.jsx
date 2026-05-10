import { NavLink, useNavigate } from "react-router-dom";
import { BiTachometer } from "react-icons/bi";
import { MdOutlineWindow } from "react-icons/md";
import { BsCash } from "react-icons/bs";
import { IoMdSettings, IoMdLogOut } from "react-icons/io";
import { MdApi } from "react-icons/md";
import { GrTransaction } from "react-icons/gr";

const menuItems = [
  { name: "Dashboard",      path: "/merchant/dashboard",       icon: BiTachometer },
  { name: "Users",          path: "/merchant/users",           icon: MdOutlineWindow },
  { name: "Wallet",         path: "/merchant/wallet",          icon: BsCash },
  { name: "Transactions",   path: "/merchant/transaction",     icon: GrTransaction },
  { name: "API Connection", path: "/merchant/api-connection",  icon: MdApi },
  { name: "Settings",       path: "/merchant/settings",        icon: IoMdSettings },
];

const Sidebar = ({ children }) => {
  const navigate = useNavigate();
  return (
    <div className="flex min-h-screen" style={{ background: "var(--c-bg)" }}>
      {/* Sidebar */}
      <div
        className="fixed top-16 left-0 h-[calc(100vh-64px)] flex flex-col"
        style={{ width: "224px", background: "rgba(13,17,32,0.95)", borderRight: "1px solid rgba(255,255,255,0.05)" }}
      >
        {/* Nav links */}
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {menuItems.map(({ name, path, icon: Icon }) => (
            <NavLink key={path} to={path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-syne font-medium transition-all duration-200 ${isActive ? "active-nav" : "inactive-nav"}`
              }
              style={({ isActive }) => ({
                background: isActive ? "linear-gradient(135deg,rgba(82,198,168,0.15),rgba(79,142,247,0.1))" : "transparent",
                color: isActive ? "#52c6a8" : "var(--c-muted)",
                border: isActive ? "1px solid rgba(82,198,168,0.2)" : "1px solid transparent",
                boxShadow: isActive ? "0 0 20px rgba(82,198,168,0.08)" : "none",
              })}
              onMouseEnter={e => { if (!e.currentTarget.classList.contains("active-nav")) { e.currentTarget.style.background = "rgba(255,255,255,0.03)"; e.currentTarget.style.color = "#e8eaf0"; }}}
              onMouseLeave={e => { if (!e.currentTarget.classList.contains("active-nav")) { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "var(--c-muted)"; }}}
            >
              <Icon size={17} />
              <span>{name}</span>
            </NavLink>
          ))}
        </nav>

        {/* Logout */}
        <div className="p-4 border-t" style={{ borderColor: "rgba(255,255,255,0.05)" }}>
          <button
            onClick={() => navigate("/")}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-syne font-medium transition-all duration-200"
            style={{ color: "var(--c-muted)" }}
            onMouseEnter={e => { e.currentTarget.style.background = "rgba(255,100,100,0.06)"; e.currentTarget.style.color = "#ff6b6b"; }}
            onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "var(--c-muted)"; }}
          >
            <IoMdLogOut size={17} />
            <span>Logout</span>
          </button>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 min-h-screen" style={{ marginLeft: "224px", padding: "24px" }}>
        {children}
      </div>
    </div>
  );
};

export default Sidebar;
