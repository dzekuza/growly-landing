// Phone mockup — uses real iOS app screenshots (which already include device bezel).
// Cross-fades between tabs for smooth transitions.

const MOCKUPS = {
  home: "mockups/home.png",
  tasks: "mockups/tasks.png",
  clients: "mockups/clients.png",
  budget: "mockups/budget.png",
};

const TAB_LIST = [
  { id: "home", label: "Home" },
  { id: "tasks", label: "Tasks" },
  { id: "clients", label: "Clients" },
  { id: "budget", label: "Budget" },
];

const Phone = ({ tab, onTabChange, scale = 1 }) => {
  // Phone position inside the 2560×2560 source image (measured by eye):
  // ~640px from left, ~1880px from right edge of phone → phone width ≈ 1240
  // ~270px top padding, ~260px bottom padding → phone height ≈ 2030
  // Aspect ratio ≈ 0.61.
  const W = 380;
  const H = 622;
  const imgW = W * (2560 / 1240); // ≈ 784
  const imgOffsetX = -(W * 640 / 1240); // ≈ -196
  const imgOffsetY = -(H * 270 / 2030); // ≈ -83
  return (
    <div style={{
      width: W * scale,
      height: H * scale,
      position: "relative",
    }}>
      <div style={{
        width: W,
        height: H,
        transform: `scale(${scale})`,
        transformOrigin: "top left",
        position: "absolute",
        top: 0, left: 0,
      }}>
        {TAB_LIST.map((t) => (
          <img
            key={t.id}
            src={MOCKUPS[t.id]}
            alt={`Growly · ${t.label} screen`}
            style={{
              position: "absolute",
              top: imgOffsetY,
              left: imgOffsetX,
              width: imgW,
              height: imgW,
              pointerEvents: "none",
              opacity: tab === t.id ? 1 : 0,
              transition: "opacity 0.45s cubic-bezier(0.2, 0.8, 0.2, 1)",
              userSelect: "none",
            }}
            draggable={false}
          />
        ))}
        {/* Invisible tap targets aligned with the tab bar in the screenshot. */}
        <div style={{
          position: "absolute",
          bottom: "3.5%",
          left: "10%",
          right: "10%",
          height: "7%",
          display: "flex",
          zIndex: 2,
        }}>
          {TAB_LIST.map(t => (
            <button
              key={t.id}
              onClick={() => onTabChange && onTabChange(t.id)}
              aria-label={t.label}
              style={{
                flex: 1,
                background: "transparent",
                cursor: "pointer",
                border: "none",
                padding: 0,
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

// ---------------- Shared atoms (used in landing-page sections) ----------------
const Card = ({ children, style, ...rest }) => (
  <div {...rest} style={{
    background: "var(--card)",
    borderRadius: "var(--r-card)",
    boxShadow: "var(--shadow-card)",
    ...style,
  }}>{children}</div>
);

const StatusPill = ({ tone = "ok", children }) => {
  const toneMap = {
    ok: ["var(--ok)", "var(--ok-soft)"],
    warn: ["var(--warn)", "var(--warn-soft)"],
    accent: ["var(--accent)", "var(--accent-soft)"],
    blue: ["var(--blue)", "var(--blue-soft)"],
    purple: ["var(--purple)", "var(--purple-soft)"],
    ink: ["var(--ink)", "rgba(26,25,22,0.08)"],
  };
  const [fg, bg] = toneMap[tone] || toneMap.ok;
  return <span style={{
    display: "inline-flex", alignItems: "center", gap: 4,
    padding: "3px 8px", borderRadius: 999,
    background: bg, color: fg,
    fontSize: 10, fontWeight: 600,
    letterSpacing: 0.3, textTransform: "uppercase",
    fontFamily: "var(--font-ui)",
  }}>{children}</span>;
};

const Avatar = ({ name, size = 32, tone }) => {
  const colors = ["#E5634D", "#3B6EE0", "#3F8F6E", "#7E5CC1", "#C68B2C", "#2BA39A", "#1A1916"];
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = (hash * 31 + name.charCodeAt(i)) >>> 0;
  const bg = tone || colors[hash % colors.length];
  const initials = name.split(/\s+/).slice(0, 2).map(w => w[0]).join("").toUpperCase();
  return <div style={{
    width: size, height: size, borderRadius: "50%",
    background: bg, color: "white",
    display: "flex", alignItems: "center", justifyContent: "center",
    fontSize: size * 0.36, fontWeight: 600, fontFamily: "var(--font-ui)",
    flexShrink: 0,
  }}>{initials}</div>;
};

Object.assign(window, { Phone, Card, StatusPill, Avatar, TAB_LIST, MOCKUPS });
