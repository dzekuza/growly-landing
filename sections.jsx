// Landing page sections — Hero, Features, Finance, Privacy, Workspaces, CTA, Footer.

const Container = ({ children, style, className = "" }) => (
  <div className={`container ${className}`} style={{ maxWidth: 1240, margin: "0 auto", padding: "0 32px", position: "relative", ...style }}>{children}</div>
);

// ---------------- Nav ----------------
const Nav = () => {
  const [scrolled, setScrolled] = React.useState(false);
  React.useEffect(() => {
    const f = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  return (
    <header className="nav" style={{
      position: "sticky", top: 0, zIndex: 50,
      background: scrolled ? "rgba(244,241,236,0.85)" : "transparent",
      backdropFilter: scrolled ? "blur(16px)" : "none",
      WebkitBackdropFilter: scrolled ? "blur(16px)" : "none",
      borderBottom: scrolled ? "1px solid var(--hair)" : "1px solid transparent",
      transition: "background 0.3s, border-color 0.3s",
    }}>
      <Container className="nav-container" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: 64 }}>
        <a href="#" style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <Logo />
          <span style={{ fontFamily: "var(--font-display)", fontSize: 22, letterSpacing: "-0.01em" }}>Growly</span>
        </a>
        <nav className="nav-links" style={{ display: "flex", gap: 28, alignItems: "center" }}>
          <a href="#features" className="navlink">Features</a>
          <a href="#finance" className="navlink">Finances</a>
          <a href="#workspaces" className="navlink">Teams</a>
          <a href="#pricing" className="navlink">Pricing</a>
        </nav>
        <a href="#download" className="nav-cta" style={{
          background: "var(--ink)", color: "var(--bg)",
          padding: "9px 16px", borderRadius: 999,
          fontSize: 13, fontWeight: 500,
          display: "inline-flex", alignItems: "center", gap: 6,
        }}>
          <svg width="14" height="16" viewBox="0 0 14 16" fill="currentColor"><path d="M11.5 8.4c0-1.8 1.5-2.7 1.5-2.7-.8-1.2-2.1-1.3-2.5-1.3-1.1-.1-2.1.6-2.6.6-.5 0-1.4-.6-2.3-.6-1.2 0-2.3.7-2.9 1.8-1.2 2.2-.3 5.4.9 7.2.6.9 1.3 1.8 2.2 1.8.9 0 1.2-.5 2.2-.5s1.4.5 2.3.5 1.5-.9 2.1-1.8c.7-1 .9-2 .9-2.1 0 0-1.8-.7-1.8-2.9zM9.7 3.1c.5-.6.8-1.4.7-2.2-.7 0-1.5.5-2 1.1-.4.5-.8 1.3-.7 2.1.8.1 1.6-.4 2-1z"/></svg>
          <span className="nav-cta-label">Get on iPhone</span>
        </a>
      </Container>
      <style>{`
        .navlink { font-size: 14px; color: var(--ink2); transition: color 0.2s; }
        .navlink:hover { color: var(--ink); }
      `}</style>
    </header>
  );
};

const Logo = () => (
  <div style={{ width: 28, height: 28, borderRadius: 8, background: "var(--ink)", display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 13C3 8 6 4 8 3c2 1 5 5 5 10"/>
      <circle cx="8" cy="13" r="1.5" fill="var(--accent)" stroke="none"/>
    </svg>
  </div>
);

// ---------------- Hero ----------------
const Hero = ({ tab, setTab }) => {
  return (
    <section className="hero-section" style={{ paddingTop: 60, paddingBottom: 120, position: "relative", overflow: "hidden" }}>
      {/* Decorative grid lines */}
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: "linear-gradient(var(--hair) 1px, transparent 1px), linear-gradient(90deg, var(--hair) 1px, transparent 1px)",
        backgroundSize: "80px 80px",
        backgroundPosition: "center",
        WebkitMaskImage: "radial-gradient(ellipse 70% 60% at 50% 40%, black 30%, transparent 80%)",
        maskImage: "radial-gradient(ellipse 70% 60% at 50% 40%, black 30%, transparent 80%)",
        opacity: 0.6,
        zIndex: 0,
      }}></div>

      <Container style={{ position: "relative", zIndex: 1 }}>
        <div className="hero-grid" style={{ display: "grid", gridTemplateColumns: "1.05fr 0.95fr", gap: 64, alignItems: "center" }}>
          <div className="hero-text">
            <div style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "5px 12px 5px 6px", background: "rgba(255,255,255,0.6)", border: "1px solid var(--hair)", borderRadius: 999, marginBottom: 28 }}>
              <span style={{ background: "var(--accent)", color: "white", fontSize: 10, fontWeight: 600, padding: "2px 8px", borderRadius: 999, letterSpacing: 0.4, textTransform: "uppercase" }}>New</span>
              <span style={{ fontSize: 12, color: "var(--ink2)" }}>Workspaces — invite your team →</span>
            </div>

            <h1 style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(48px, 6.4vw, 88px)",
              lineHeight: 0.98,
              letterSpacing: "-0.025em",
              fontWeight: 600,
              margin: 0,
              color: "var(--ink)",
            }}>
              Your studio,<br/>
              <span style={{ fontStyle: "italic", color: "var(--accent)" }}>in your pocket.</span>
            </h1>

            <p style={{ fontSize: 19, lineHeight: 1.5, color: "var(--ink2)", maxWidth: 460, marginTop: 24, marginBottom: 32 }}>
              Growly is a personal CRM for freelancers and small agencies. Clients, projects, tasks, and payments — all <em style={{ color: "var(--ink)", fontStyle: "normal", fontWeight: 500 }}>local-first</em> on your iPhone.
            </p>

            <div className="hero-cta-row" style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
              <a href="#" style={{
                background: "var(--ink)", color: "var(--bg)",
                padding: "14px 22px", borderRadius: 999,
                fontSize: 15, fontWeight: 500,
                display: "inline-flex", alignItems: "center", gap: 10,
                transition: "transform 0.2s",
              }} onMouseEnter={e => e.currentTarget.style.transform = "translateY(-2px)"} onMouseLeave={e => e.currentTarget.style.transform = "translateY(0)"}>
                <svg width="16" height="18" viewBox="0 0 14 16" fill="currentColor"><path d="M11.5 8.4c0-1.8 1.5-2.7 1.5-2.7-.8-1.2-2.1-1.3-2.5-1.3-1.1-.1-2.1.6-2.6.6-.5 0-1.4-.6-2.3-.6-1.2 0-2.3.7-2.9 1.8-1.2 2.2-.3 5.4.9 7.2.6.9 1.3 1.8 2.2 1.8.9 0 1.2-.5 2.2-.5s1.4.5 2.3.5 1.5-.9 2.1-1.8c.7-1 .9-2 .9-2.1 0 0-1.8-.7-1.8-2.9zM9.7 3.1c.5-.6.8-1.4.7-2.2-.7 0-1.5.5-2 1.1-.4.5-.8 1.3-.7 2.1.8.1 1.6-.4 2-1z"/></svg>
                Download for iOS
              </a>
              <a href="#" style={{ fontSize: 14, color: "var(--ink2)", textDecoration: "underline", textUnderlineOffset: 4, textDecorationColor: "var(--hair)" }}>
                Watch the 60-second tour →
              </a>
            </div>

            <div className="hero-facts" style={{ marginTop: 40, display: "flex", gap: 28, alignItems: "center", flexWrap: "wrap" }}>
              <FactPill icon="lock" label="Local-first" />
              <FactPill icon="cloud" label="iCloud + Supabase sync" />
              <FactPill icon="bolt" label="Free during beta" />
            </div>
          </div>

          {/* Phone column */}
          <div style={{ display: "flex", justifyContent: "center", alignItems: "center", position: "relative" }}>
            <FloatingTag top={40} right={-20} label="Pomelo paid $2,400" tone="ok" delay={0.6} />
            <FloatingTag bottom={120} left={-20} label="Mira Studio · due Fri" tone="warn" delay={0.9} />
            <FloatingTag top={310} left={-40} label="Push: new task assigned" tone="blue" delay={1.2} />
          <div className="phone-wrap" style={{
            animation: "floatY 7s ease-in-out infinite",
            marginBottom: -140,
            WebkitMaskImage: "linear-gradient(to bottom, black 0%, black 70%, transparent 100%)",
            maskImage: "linear-gradient(to bottom, black 0%, black 70%, transparent 100%)",
          }}>
              <Phone tab={tab} onTabChange={setTab} scale={0.92} />
            </div>
          </div>
        </div>
      </Container>

      {/* Bottom fade for smooth transition into next section */}
      <div style={{
        position: "absolute", left: 0, right: 0, bottom: 0,
        height: 160,
        background: "linear-gradient(to bottom, transparent, var(--bg) 85%)",
        pointerEvents: "none",
        zIndex: 2,
      }}></div>
    </section>
  );
};

const FactPill = ({ label }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, color: "var(--ink2)" }}>
    <span style={{ width: 6, height: 6, background: "var(--accent)", borderRadius: "50%" }}></span>
    {label}
  </div>
);

const FloatingTag = ({ top, right, bottom, left, label, tone, delay = 0 }) => {
  const toneMap = {
    ok: ["var(--ok)", "var(--ok-soft)"],
    warn: ["var(--warn)", "var(--warn-soft)"],
    blue: ["var(--blue)", "var(--blue-soft)"],
    accent: ["var(--accent)", "var(--accent-soft)"],
  };
  const [fg, bg] = toneMap[tone];
  return (
    <div className="floating-tag" style={{
      position: "absolute", top, right, bottom, left,
      background: "var(--card)", borderRadius: 12,
      boxShadow: "var(--shadow-card)",
      padding: "8px 12px",
      display: "flex", alignItems: "center", gap: 8,
      fontSize: 12, fontWeight: 500,
      zIndex: 2,
      animation: `floatTag 0.9s cubic-bezier(0.2, 0.8, 0.2, 1) ${delay}s both, floatY 6s ease-in-out ${delay}s infinite`,
      whiteSpace: "nowrap",
    }}>
      <span style={{ width: 8, height: 8, borderRadius: "50%", background: fg, boxShadow: `0 0 0 4px ${bg}` }}></span>
      {label}
    </div>
  );
};

// ---------------- Interactive Tab Demo ----------------
const TabDemo = ({ tab, setTab }) => {
  const tabs = [
    { id: "home", label: "Home", blurb: "A live snapshot of your week — projects in motion, pending payments, your next meeting. Switch workspaces in a tap." },
    { id: "tasks", label: "Tasks", blurb: "A weekly calendar of tasks and meetings. Filter by Open or Done. Get a push the moment one's assigned to you." },
    { id: "clients", label: "Clients", blurb: "Every account, every project, every euro outstanding. Search across industries. Drop new meetings inline." },
    { id: "budget", label: "Budget", blurb: "Payments in, payments out. Paid / Advance / Pending at a glance. Filter, drill in, settle up." },
  ];
  const active = tabs.find(t => t.id === tab) || tabs[0];
  return (
    <section id="features" className="tabdemo-section" style={{ paddingTop: 100, paddingBottom: 120, position: "relative" }}>
      <Container>
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <div className="label" style={{ marginBottom: 12 }}>// THE APP</div>
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(36px, 4.5vw, 60px)", lineHeight: 1, letterSpacing: "-0.02em", margin: 0, maxWidth: 800, marginInline: "auto" }}>
            Four tabs. <span style={{ fontStyle: "italic", color: "var(--accent)" }}>One studio.</span>
          </h2>
          <p style={{ fontSize: 17, color: "var(--ink2)", maxWidth: 560, marginInline: "auto", marginTop: 16, lineHeight: 1.5 }}>
            Tap any tab to take a look. The whole thing fits in your thumb.
          </p>
        </div>

        <div className="tabdemo-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1.1fr", gap: 80, alignItems: "center" }}>
          <div>
            <div className="tabdemo-list" style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              {tabs.map((t, i) => {
                const isActive = t.id === tab;
                return (
                  <button key={t.id} onClick={() => setTab(t.id)} style={{
                    textAlign: "left",
                    padding: "18px 20px",
                    borderRadius: 14,
                    background: isActive ? "var(--card)" : "transparent",
                    boxShadow: isActive ? "var(--shadow-card)" : "none",
                    display: "flex",
                    alignItems: "flex-start",
                    gap: 16,
                    transition: "all 0.3s cubic-bezier(0.2, 0.8, 0.2, 1)",
                    position: "relative",
                  }}>
                    <div style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: isActive ? "var(--accent)" : "var(--ink3)", paddingTop: 6, letterSpacing: 0.5, minWidth: 26 }}>
                      0{i + 1}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div className="display" style={{ fontFamily: "var(--font-display)", fontSize: 26, color: isActive ? "var(--ink)" : "var(--ink2)", letterSpacing: "-0.01em", transition: "color 0.2s" }}>{t.label}</div>
                      <div style={{
                        maxHeight: isActive ? 100 : 0,
                        overflow: "hidden",
                        transition: "max-height 0.45s cubic-bezier(0.2, 0.8, 0.2, 1), opacity 0.3s",
                        opacity: isActive ? 1 : 0,
                      }}>
                        <p style={{ fontSize: 14, color: "var(--ink2)", lineHeight: 1.55, marginTop: 6, marginBottom: 0 }}>{t.blurb}</p>
                      </div>
                    </div>
                    <div style={{
                      width: 8, height: 8, borderRadius: "50%",
                      background: isActive ? "var(--accent)" : "var(--hair)",
                      marginTop: 11, transition: "background 0.2s",
                    }}></div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="phone-wrap" style={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
            <Phone tab={tab} onTabChange={setTab} scale={0.95} />
          </div>
        </div>
      </Container>
    </section>
  );
};

// ---------------- Feature Grid (interactive) ----------------
const FeatureGrid = () => (
  <section className="features-section" style={{ paddingTop: 80, paddingBottom: 120 }}>
    <Container>
      <div style={{ textAlign: "center", marginBottom: 56 }}>
        <div className="label" style={{ marginBottom: 12 }}>// THE DETAILS</div>
        <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(36px, 4.5vw, 60px)", lineHeight: 1, letterSpacing: "-0.02em", margin: 0, maxWidth: 800, marginInline: "auto" }}>
          Small touches. <span style={{ fontStyle: "italic", color: "var(--accent)" }}>Pick one up.</span>
        </h2>
        <p style={{ fontSize: 16, color: "var(--ink2)", maxWidth: 520, marginInline: "auto", marginTop: 14, lineHeight: 1.5 }}>
          Everything here is live — go ahead, click around.
        </p>
      </div>

      <div className="feature-grid" style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr 1fr", gridTemplateRows: "auto auto", gap: 20 }}>
        <FeatureCard size="lg" tone="accent" tag="LIVE SNAPSHOT" interactive>
          <LiveSnapshotCard />
        </FeatureCard>

        <FeatureCard tag="LOCAL-FIRST" interactive>
          <SyncToggleCard />
        </FeatureCard>

        <FeatureCard tag="PUSH ON ASSIGN" interactive>
          <TaskChecklistCard />
        </FeatureCard>

        <FeatureCard tag="DETERMINISTIC AVATARS" interactive>
          <AvatarGeneratorCard />
        </FeatureCard>

        <FeatureCard tone="ink" tag="CALENDAR + PAYMENTS" interactive>
          <CountdownCard />
        </FeatureCard>
      </div>

      <style>{`
        .feat-title { font-family: var(--font-display); font-size: 28px; line-height: 1.05; letter-spacing: -0.015em; margin: 0 0 8px; font-weight: 400; color: var(--ink); }
        .feat-body { font-size: 14px; color: var(--ink2); line-height: 1.55; margin: 0; }
        .feat-card-hover { transition: transform 0.3s cubic-bezier(0.2, 0.8, 0.2, 1), box-shadow 0.3s; }
        .feat-card-hover:hover { transform: translateY(-3px); box-shadow: 0 4px 8px rgba(26,25,22,0.04), 0 24px 48px rgba(26,25,22,0.10); }
      `}</style>
    </Container>
  </section>
);

// ---------------- Interactive: Live Snapshot ----------------
const LiveSnapshotCard = () => {
  const [stats, setStats] = React.useState({ active: 7, incoming: 4200, overdue: 3 });
  const [feed, setFeed] = React.useState([
    { id: 1, kind: "paid", client: "Norden Bikes", amount: 650, time: "2m" },
    { id: 2, kind: "new", client: "Pomelo", amount: 0, time: "14m" },
  ]);
  const [playing, setPlaying] = React.useState(true);
  const [pulse, setPulse] = React.useState(null);
  const [spark, setSpark] = React.useState([12, 28, 22, 38, 30, 52, 44]);

  const EVENTS = [
    { kind: "paid", client: "Pomelo", amount: 1100 },
    { kind: "new", client: "Atlas & Co.", amount: 0 },
    { kind: "overdue", client: "Mira Studio", amount: 1800 },
    { kind: "paid", client: "Hello Forest", amount: 2400 },
    { kind: "new", client: "Linus Käll", amount: 0 },
    { kind: "paid", client: "Norden Bikes", amount: 650 },
    { kind: "new", client: "Aurea & Sons", amount: 0 },
  ];

  React.useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => {
      const ev = EVENTS[Math.floor(Math.random() * EVENTS.length)];
      const entry = { ...ev, id: Date.now(), time: "now" };
      setFeed(prev => [entry, ...prev].slice(0, 3));
      setStats(prev => {
        const next = { ...prev };
        // Keep numbers in a believable range — pretend new invoices come in
        if (ev.kind === "paid") {
          next.incoming = Math.max(800, prev.incoming - ev.amount + Math.round(ev.amount * 0.6));
        }
        if (ev.kind === "new") {
          next.active = Math.min(12, prev.active + 1);
          next.incoming = prev.incoming + 1200;
        }
        if (ev.kind === "overdue") {
          next.overdue = Math.min(6, prev.overdue + 1);
        }
        return next;
      });
      setSpark(prev => {
        const nv = ev.kind === "paid" ? Math.min(60, prev[prev.length - 1] + 8) : ev.kind === "overdue" ? Math.max(8, prev[prev.length - 1] - 6) : prev[prev.length - 1] + 4;
        return [...prev.slice(1), nv];
      });
      setPulse(ev.kind);
      setTimeout(() => setPulse(null), 600);
    }, 3200);
    return () => clearInterval(id);
  }, [playing]);

  return (
    <React.Fragment>
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 16 }}>
        <div style={{ flex: 1 }}>
          <h3 className="feat-title">A dashboard that earns its place.</h3>
          <p className="feat-body">Active projects, upcoming payments, today's meetings — all live. Numbers tick. Haptics fire. <em>Watch.</em></p>
        </div>
        <button onClick={() => setPlaying(p => !p)} style={{
          padding: "6px 12px", borderRadius: 999,
          background: playing ? "var(--accent-soft)" : "var(--bg)",
          color: playing ? "var(--accent)" : "var(--ink2)",
          fontSize: 11, fontWeight: 600, letterSpacing: 0.5,
          textTransform: "uppercase", fontFamily: "var(--font-mono)",
          border: "1px solid var(--hair)",
          display: "inline-flex", alignItems: "center", gap: 6,
          flexShrink: 0,
        }}>
          <span style={{ width: 6, height: 6, borderRadius: "50%", background: playing ? "var(--accent)" : "var(--ink3)", animation: playing ? "livePulse 1.4s ease-in-out infinite" : "none" }}></span>
          {playing ? "LIVE" : "PAUSED"}
        </button>
      </div>

      <div style={{ marginTop: 24, display: "flex", gap: 10 }}>
        <AnimatedStat value={stats.active} label="Active" tone="accent" pulse={pulse === "new"} />
        <AnimatedStat value={`$${(stats.incoming / 1000).toFixed(1)}k`} label="Incoming" tone="ok" pulse={pulse === "paid"} />
        <AnimatedStat value={stats.overdue} label="Overdue" tone="warn" pulse={pulse === "overdue"} />
      </div>

      <div style={{ marginTop: 18, paddingTop: 16, borderTop: "1px solid var(--hair)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: 9.5, color: "var(--ink3)", letterSpacing: 0.8, textTransform: "uppercase" }}>// 7-DAY ACTIVITY</span>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: 9.5, color: "var(--ok)", letterSpacing: 0.5 }}>↑ {Math.round((spark[6] / Math.max(spark[0], 1) - 1) * 100)}%</span>
        </div>
        <Sparkline data={spark} />
      </div>

      <div style={{ marginTop: 16, paddingTop: 16, borderTop: "1px solid var(--hair)" }}>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: 9.5, color: "var(--ink3)", letterSpacing: 0.8, textTransform: "uppercase", marginBottom: 10, display: "flex", justifyContent: "space-between" }}>
          <span>// EVENT FEED</span>
          <span>LIVE · {feed.length}</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8, minHeight: 66 }}>
          {feed.map((e, i) => (
            <FeedRow key={e.id} event={e} fresh={i === 0} />
          ))}
        </div>
      </div>

      <div style={{ marginTop: 16, paddingTop: 16, borderTop: "1px solid var(--hair)" }}>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: 9.5, color: "var(--ink3)", letterSpacing: 0.8, textTransform: "uppercase", marginBottom: 10 }}>// TODAY</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          <TodayRow time="09:30" label="Stand-up · Atlas" tone="blue" done />
          <TodayRow time="14:30" label="Kickoff · Mira Studio" tone="accent" />
          <TodayRow time="17:00" label="Send INV-0042" tone="warn" />
        </div>
      </div>

      <style>{`
        @keyframes livePulse { 0%, 100% { opacity: 1; transform: scale(1); } 50% { opacity: 0.4; transform: scale(0.8); } }
        @keyframes statPop { 0% { transform: scale(1); } 30% { transform: scale(1.12); } 100% { transform: scale(1); } }
        @keyframes feedIn { from { opacity: 0; transform: translateY(-6px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes sparkGrow { from { transform: scaleY(0); } to { transform: scaleY(1); } }
      `}</style>
    </React.Fragment>
  );
};

const Sparkline = ({ data }) => {
  const max = Math.max(...data, 1);
  const w = 100 / (data.length - 1);
  const points = data.map((v, i) => `${i * w},${100 - (v / max) * 100}`).join(" ");
  return (
    <div style={{ position: "relative", height: 60 }}>
      <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none" style={{ display: "block" }}>
        <defs>
          <linearGradient id="sparkFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.22"/>
            <stop offset="100%" stopColor="var(--accent)" stopOpacity="0"/>
          </linearGradient>
        </defs>
        <polyline points={`0,100 ${points} 100,100`} fill="url(#sparkFill)" stroke="none"/>
        <polyline points={points} fill="none" stroke="var(--accent)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" style={{ transition: "all 0.6s" }}/>
        {data.map((v, i) => (
          <circle key={i} cx={i * w} cy={100 - (v / max) * 100} r={i === data.length - 1 ? 2.4 : 0} fill="var(--accent)" vectorEffect="non-scaling-stroke"/>
        ))}
      </svg>
      <div style={{ display: "flex", justifyContent: "space-between", marginTop: 4, fontFamily: "var(--font-mono)", fontSize: 9, color: "var(--ink3)", letterSpacing: 0.4 }}>
        {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
          <span key={i} style={{ color: i === 6 ? "var(--accent)" : "var(--ink3)" }}>{d}</span>
        ))}
      </div>
    </div>
  );
};

const TodayRow = ({ time, label, tone, done }) => {
  const colors = { accent: "var(--accent)", blue: "var(--blue)", warn: "var(--warn)" };
  return (
    <div style={{
      display: "flex", alignItems: "center", gap: 10,
      padding: "6px 0",
      opacity: done ? 0.5 : 1,
    }}>
      <span style={{
        fontFamily: "var(--font-mono)", fontSize: 10,
        color: "var(--ink3)", letterSpacing: 0.4,
        minWidth: 40,
      }}>{time}</span>
      <span style={{ width: 3, height: 14, background: colors[tone], borderRadius: 3, flexShrink: 0 }}></span>
      <span style={{
        flex: 1, fontSize: 12,
        color: done ? "var(--ink3)" : "var(--ink)",
        textDecoration: done ? "line-through" : "none",
      }}>{label}</span>
      {done && <span style={{ fontFamily: "var(--font-mono)", fontSize: 9, color: "var(--ok)", letterSpacing: 0.5 }}>✓ DONE</span>}
    </div>
  );
};

const AnimatedStat = ({ value, label, tone, pulse }) => {
  const colors = { ok: "var(--ok)", warn: "var(--warn)", accent: "var(--accent)" };
  return (
    <div style={{ flex: 1, padding: "12px 14px", background: "var(--bg)", borderRadius: 12, position: "relative", overflow: "hidden" }}>
      <div style={{ fontSize: 24, fontWeight: 700, color: colors[tone], lineHeight: 1, animation: pulse ? "statPop 0.6s ease" : "none" }}>{value}</div>
      <div style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--ink2)", textTransform: "uppercase", letterSpacing: 0.6, marginTop: 4 }}>{label}</div>
      {pulse && (
        <div style={{ position: "absolute", inset: 0, background: colors[tone], opacity: 0.08, animation: "statPop 0.6s ease" }}></div>
      )}
    </div>
  );
};

const FeedRow = ({ event, fresh }) => {
  const kindMap = {
    paid: { color: "var(--ok)", verb: "paid you", icon: "$" },
    new: { color: "var(--blue)", verb: "added", icon: "+" },
    overdue: { color: "var(--warn)", verb: "is overdue", icon: "!" },
  };
  const k = kindMap[event.kind];
  return (
    <div style={{
      display: "flex", alignItems: "center", gap: 10,
      fontSize: 12,
      animation: fresh ? "feedIn 0.4s cubic-bezier(0.2, 0.8, 0.2, 1)" : "none",
    }}>
      <span style={{
        width: 18, height: 18, borderRadius: "50%",
        background: k.color, color: "white",
        display: "inline-flex", alignItems: "center", justifyContent: "center",
        fontSize: 11, fontWeight: 700, flexShrink: 0,
      }}>{k.icon}</span>
      <span style={{ flex: 1, color: "var(--ink2)" }}>
        <span style={{ color: "var(--ink)", fontWeight: 500 }}>{event.client}</span> {k.verb}{event.amount > 0 && <> · <span style={{ fontFamily: "var(--font-mono)", color: k.color }}>${event.amount.toLocaleString()}</span></>}
      </span>
      <span style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--ink3)" }}>{event.time}</span>
    </div>
  );
};

// ---------------- Interactive: Sync toggle ----------------
const SyncToggleCard = () => {
  const [mode, setMode] = React.useState("local");
  const modes = [
    { id: "local", label: "Local", sub: "On device", icon: <DeviceIcon /> },
    { id: "icloud", label: "iCloud", sub: "Private", icon: <CloudIcon /> },
    { id: "supabase", label: "Workspace", sub: "Shared", icon: <TeamIcon /> },
  ];
  return (
    <React.Fragment>
      <h3 className="feat-title">SwiftData, your way.</h3>
      <p className="feat-body">Local by default. Sync when you want to. Switch:</p>

      <div style={{ marginTop: 18, position: "relative", padding: 4, background: "var(--bg)", borderRadius: 12, display: "flex", gap: 2 }}>
        <div style={{
          position: "absolute",
          top: 4, bottom: 4,
          left: `calc(${modes.findIndex(m => m.id === mode) * 33.333}% + 4px)`,
          width: "calc(33.333% - 4px)",
          background: "var(--card)",
          borderRadius: 9,
          boxShadow: "0 1px 3px rgba(26,25,22,0.08)",
          transition: "left 0.35s cubic-bezier(0.4, 0, 0.2, 1)",
        }}></div>
        {modes.map(m => (
          <button key={m.id} onClick={() => setMode(m.id)} style={{
            flex: 1, padding: "8px 4px", position: "relative", zIndex: 1,
            display: "flex", flexDirection: "column", alignItems: "center", gap: 2,
            color: mode === m.id ? "var(--ink)" : "var(--ink3)",
            transition: "color 0.2s",
          }}>
            <div style={{ width: 16, height: 16 }}>{m.icon}</div>
            <span style={{ fontSize: 10, fontWeight: 600 }}>{m.label}</span>
          </button>
        ))}
      </div>

      <div style={{ marginTop: 14, padding: "12px 14px", background: "var(--bg)", borderRadius: 10, display: "flex", alignItems: "center", gap: 10 }}>
        <span style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--ok)", animation: "livePulse 1.4s ease-in-out infinite" }}></span>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 12, fontWeight: 500 }}>{
            mode === "local" ? "On this device only" :
            mode === "icloud" ? "Syncing via iCloud" :
            "Syncing with workspace"
          }</div>
          <div style={{ fontFamily: "var(--font-mono)", fontSize: 9.5, color: "var(--ink3)", letterSpacing: 0.5, textTransform: "uppercase", marginTop: 1 }}>{
            mode === "local" ? "ZERO NETWORK" :
            mode === "icloud" ? "END-TO-END" :
            "SUPABASE · RLS"
          }</div>
        </div>
      </div>
    </React.Fragment>
  );
};

const DeviceIcon = () => <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6"><rect x="4" y="2" width="8" height="12" rx="1.5"/><circle cx="8" cy="11.5" r="0.6" fill="currentColor"/></svg>;
const CloudIcon = () => <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M4 11.5c-1.5 0-2.5-1-2.5-2.5S2.5 6.5 4 6.5c.2-1.7 1.6-3 3.3-3 1.6 0 3 1 3.4 2.4.2-.1.5-.2.8-.2 1.4 0 2.5 1.1 2.5 2.5s-1.1 2.3-2.5 2.3H4z"/></svg>;
const TeamIcon = () => <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="6" cy="5.5" r="2.2"/><path d="M1.5 13.5c.3-2.3 2.2-3.5 4.5-3.5s4 1.2 4.5 3.5"/><circle cx="11.5" cy="6" r="1.6"/></svg>;

// ---------------- Interactive: Task checklist ----------------
const TaskChecklistCard = () => {
  const initial = [
    { id: 1, text: "Hero crit · Mira", done: false, who: "TL" },
    { id: 2, text: "Send INV-0042", done: false, who: "AV" },
    { id: 3, text: "Schedule Atlas kickoff", done: true, who: "AV" },
  ];
  const [tasks, setTasks] = React.useState(initial);
  const [toast, setToast] = React.useState(null);

  const toggle = (id) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, done: !t.done } : t));
    const task = tasks.find(t => t.id === id);
    if (task && !task.done) {
      setToast(task.text);
      setTimeout(() => setToast(null), 1800);
    }
  };

  return (
    <React.Fragment>
      <h3 className="feat-title">Tasks that ping you back.</h3>
      <p className="feat-body">Click any task — get a push the moment one's assigned to you.</p>

      <div style={{ marginTop: 18, display: "flex", flexDirection: "column", gap: 6 }}>
        {tasks.map(t => (
          <button key={t.id} onClick={() => toggle(t.id)} style={{
            padding: "10px 12px", borderRadius: 10,
            background: t.done ? "transparent" : "var(--bg)",
            border: t.done ? "1px dashed var(--hair)" : "1px solid transparent",
            display: "flex", alignItems: "center", gap: 10,
            transition: "all 0.2s",
            textAlign: "left",
          }}>
            <span style={{
              width: 16, height: 16, borderRadius: 5, flexShrink: 0,
              background: t.done ? "var(--ok)" : "transparent",
              border: t.done ? "none" : "1.5px solid var(--ink3)",
              display: "inline-flex", alignItems: "center", justifyContent: "center",
              transition: "all 0.2s",
            }}>{t.done && <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="white" strokeWidth="2"><path d="M2 5l2 2 4-4"/></svg>}</span>
            <span style={{
              flex: 1, fontSize: 13,
              color: t.done ? "var(--ink3)" : "var(--ink)",
              textDecoration: t.done ? "line-through" : "none",
              transition: "color 0.2s",
            }}>{t.text}</span>
            <span style={{
              fontFamily: "var(--font-mono)", fontSize: 9.5,
              color: "var(--ink3)", letterSpacing: 0.5,
            }}>{t.who}</span>
          </button>
        ))}
      </div>

      <div style={{
        marginTop: 14,
        padding: "10px 12px",
        background: toast ? "var(--ink)" : "transparent",
        color: "white", borderRadius: 10,
        display: "flex", alignItems: "center", gap: 10,
        opacity: toast ? 1 : 0,
        transform: toast ? "translateY(0)" : "translateY(4px)",
        transition: "all 0.3s cubic-bezier(0.2, 0.8, 0.2, 1)",
        pointerEvents: "none",
        minHeight: 36,
      }}>
        {toast && <React.Fragment>
          <span style={{ width: 20, height: 20, borderRadius: 5, background: "var(--accent)", display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700, color: "white", flexShrink: 0 }}>G</span>
          <div style={{ flex: 1, fontSize: 11.5 }}>
            <div style={{ fontWeight: 600 }}>Growly · now</div>
            <div style={{ color: "rgba(255,255,255,0.65)", marginTop: 1 }}>Done · {toast}</div>
          </div>
        </React.Fragment>}
      </div>
    </React.Fragment>
  );
};

// ---------------- Interactive: Avatar generator ----------------
const AvatarGeneratorCard = () => {
  const [name, setName] = React.useState("Mira Studio");
  const colors = ["#E5634D", "#3B6EE0", "#3F8F6E", "#7E5CC1", "#C68B2C", "#2BA39A", "#1A1916"];
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = (hash * 31 + name.charCodeAt(i)) >>> 0;
  const bg = colors[hash % colors.length];
  const initials = (name || "?").split(/\s+/).slice(0, 2).map(w => w[0]).join("").toUpperCase() || "?";

  const presets = ["Mira Studio", "Hello Forest", "Atlas & Co.", "Norden Bikes", "Pomelo"];

  return (
    <React.Fragment>
      <h3 className="feat-title">Every client, a colour.</h3>
      <p className="feat-body">Type a name — same colour every time. Hashed from the name itself.</p>

      <div style={{ marginTop: 18, display: "flex", alignItems: "center", gap: 14 }}>
        <div style={{
          width: 56, height: 56, borderRadius: "50%",
          background: bg, color: "white",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 22, fontWeight: 600,
          flexShrink: 0,
          transition: "background 0.4s",
        }}>{initials}</div>
        <input
          value={name}
          onChange={e => setName(e.target.value)}
          placeholder="Type a name"
          style={{
            flex: 1,
            background: "var(--bg)",
            border: "1px solid var(--hair)",
            borderRadius: 10,
            padding: "10px 12px",
            fontSize: 13, fontFamily: "var(--font-ui)",
            color: "var(--ink)",
            outline: "none",
          }}
          onFocus={e => e.currentTarget.style.borderColor = "var(--accent)"}
          onBlur={e => e.currentTarget.style.borderColor = "var(--hair)"}
        />
      </div>

      <div style={{ marginTop: 14, display: "flex", gap: 6, flexWrap: "wrap" }}>
        {presets.map(p => (
          <button key={p} onClick={() => setName(p)} style={{
            padding: "5px 10px", borderRadius: 999,
            background: name === p ? "var(--ink)" : "transparent",
            color: name === p ? "var(--bg)" : "var(--ink2)",
            border: "1px solid var(--hair)",
            fontSize: 11, fontWeight: 500,
            transition: "all 0.2s",
          }}>{p}</button>
        ))}
      </div>
    </React.Fragment>
  );
};

// ---------------- Interactive: Countdown ----------------
const CountdownCard = () => {
  // Static "target" — show countdown to next event always in the future.
  const [now, setNow] = React.useState(Date.now());
  React.useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  // Next event is at the next half-hour mark
  const next = new Date(now);
  next.setSeconds(0); next.setMilliseconds(0);
  const m = next.getMinutes();
  next.setMinutes(m < 30 ? 30 : 60);
  const remain = Math.max(0, next.getTime() - now);
  const mm = Math.floor(remain / 60000);
  const ss = Math.floor((remain % 60000) / 1000);

  return (
    <React.Fragment>
      <h3 className="feat-title" style={{ color: "white" }}>Meetings and money,<br/>side by side.</h3>
      <p className="feat-body" style={{ color: "rgba(255,255,255,0.55)" }}>Today's calls and tomorrow's invoices share the same screen.</p>

      <div style={{ marginTop: 22, padding: "16px 18px", background: "rgba(255,255,255,0.05)", borderRadius: 14, border: "1px solid rgba(255,255,255,0.08)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "rgba(255,255,255,0.5)", letterSpacing: 0.8, textTransform: "uppercase" }}>NEXT MEETING</div>
          <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--accent)", animation: "livePulse 1.4s ease-in-out infinite" }}></span>
        </div>
        <div style={{ fontFamily: "var(--font-display)", fontSize: 38, lineHeight: 1, marginTop: 8, letterSpacing: "-0.02em", color: "white", fontVariantNumeric: "tabular-nums" }}>
          {String(mm).padStart(2, "0")}<span style={{ color: "rgba(255,255,255,0.3)" }}>:</span>{String(ss).padStart(2, "0")}
        </div>
        <div style={{ marginTop: 8, fontSize: 12, color: "rgba(255,255,255,0.7)" }}>
          Kickoff · Mira Studio
        </div>
      </div>

      <div style={{ marginTop: 12, display: "flex", flexDirection: "column", gap: 6 }}>
        <MiniMeetingRow />
        <MiniMeetingRow alt />
      </div>
    </React.Fragment>
  );
};

const FeatureCard = ({ children, size, tone, tag }) => {
  const isInk = tone === "ink";
  const isAccent = tone === "accent";
  const isBig = size === "lg";
  return (
    <div className={`feat-card ${isBig ? "feat-card-big" : ""}`} style={{
      background: isInk ? "var(--ink)" : "var(--card)",
      borderRadius: 20,
      padding: isBig ? "32px 36px" : "26px 28px",
      gridColumn: isBig ? "span 1" : "auto",
      gridRow: isBig ? "span 2" : "auto",
      boxShadow: "var(--shadow-card)",
      position: "relative",
      overflow: "hidden",
    }}>
      {isAccent && (
        <div style={{
          position: "absolute", top: 0, right: 0,
          width: 240, height: 240,
          background: "radial-gradient(circle at top right, rgba(229,99,77,0.12), transparent 70%)",
          pointerEvents: "none",
        }}></div>
      )}
      <div style={{ position: "relative" }}>
        <div style={{
          fontFamily: "var(--font-mono)", fontSize: 10, fontWeight: 500,
          letterSpacing: 0.12 * 10, textTransform: "uppercase",
          color: isInk ? "rgba(255,255,255,0.45)" : "var(--ink3)",
          marginBottom: 18,
        }}>// {tag}</div>
        {children}
      </div>
    </div>
  );
};

const MiniStat = ({ value, label, tone }) => {
  const colors = { ok: "var(--ok)", warn: "var(--warn)", accent: "var(--accent)" };
  return (
    <div style={{ flex: 1, padding: "12px 14px", background: "var(--bg)", borderRadius: 12 }}>
      <div style={{ fontSize: 24, fontWeight: 700, color: colors[tone], lineHeight: 1 }}>{value}</div>
      <div style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--ink2)", textTransform: "uppercase", letterSpacing: 0.6, marginTop: 4 }}>{label}</div>
    </div>
  );
};

const MiniMeetingRow = ({ alt }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", background: "rgba(255,255,255,0.06)", borderRadius: 10 }}>
    <div style={{ width: 3, height: 28, background: alt ? "var(--blue)" : "var(--accent)", borderRadius: 3 }}></div>
    <div style={{ flex: 1, minWidth: 0 }}>
      <div style={{ fontSize: 12, fontWeight: 500, color: "white" }}>{alt ? "Invoice INV-0042 sends" : "Kickoff · Mira Studio"}</div>
      <div style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "rgba(255,255,255,0.45)", marginTop: 1, letterSpacing: 0.4 }}>{alt ? "FRI · AUTO" : "TODAY · 14:30"}</div>
    </div>
    {!alt && <span style={{ color: "rgba(255,255,255,0.5)", fontSize: 11 }}>Zoom ↗</span>}
  </div>
);

// ---------------- Finance Section ----------------
const FinanceSection = () => {
  const [count, setCount] = React.useState(0);
  const ref = React.useRef(null);
  React.useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        const target = 4850;
        const start = performance.now();
        const dur = 1400;
        const tick = (t) => {
          const p = Math.min(1, (t - start) / dur);
          const ease = 1 - Math.pow(1 - p, 3);
          setCount(Math.round(target * ease));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        io.disconnect();
      }
    }, { threshold: 0.4 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  return (
    <section id="finance" ref={ref} className="finance-section" style={{ paddingTop: 60, paddingBottom: 140, background: "var(--ink)", color: "var(--bg)", position: "relative", overflow: "hidden" }}>
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: "linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)",
        backgroundSize: "60px 60px",
        opacity: 0.7,
      }}></div>
      <Container style={{ position: "relative", paddingTop: 60 }}>
        <div className="finance-grid" style={{ display: "grid", gridTemplateColumns: "1.1fr 1fr", gap: 80, alignItems: "center" }}>
          <div>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "rgba(255,255,255,0.5)", letterSpacing: 0.12*11, textTransform: "uppercase", marginBottom: 20 }}>// FINANCES TAB</div>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(44px, 5.5vw, 76px)", lineHeight: 0.98, letterSpacing: "-0.025em", margin: 0, fontWeight: 400 }}>
              Money in.<br/>Money out.<br/>
              <span style={{ fontStyle: "italic", color: "var(--accent)" }}>Outstanding.</span>
            </h2>
            <p style={{ fontSize: 17, color: "rgba(255,255,255,0.65)", lineHeight: 1.55, maxWidth: 480, marginTop: 28 }}>
              Generate invoices in two taps. Mark them sent, paid, or chase a late one. The number that matters — what you're still owed — is always one glance away.
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: 16, marginTop: 36 }}>
              <FinanceFact label="Invoices generated as PDF" />
              <FinanceFact label="Recurring billing for retainers" />
              <FinanceFact label="Multi-currency, with USD default" />
              <FinanceFact label="CSV export for your accountant" />
            </div>
          </div>

          <div>
          <div className="finance-card" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 20, padding: 32 }}>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "rgba(255,255,255,0.5)", letterSpacing: 0.8, textTransform: "uppercase" }}>OUTSTANDING · MAY 2026</div>
              <div className="finance-amount" style={{ fontFamily: "var(--font-display)", fontSize: 86, lineHeight: 1, marginTop: 8, letterSpacing: "-0.03em" }}>
                ${count.toLocaleString()}
                <span style={{ fontFamily: "var(--font-ui)", fontSize: 22, color: "rgba(255,255,255,0.4)", marginLeft: 6 }}>.00</span>
              </div>
              <div style={{ height: 1, background: "rgba(255,255,255,0.08)", margin: "26px 0" }}></div>
              <div className="finance-cells" style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 24 }}>
                <DarkFinanceCell label="Billed" value="$12,400" pct="100%" tone="white"/>
                <DarkFinanceCell label="Paid" value="$7,550" pct="61%" tone="ok"/>
                <DarkFinanceCell label="Owed" value="$4,850" pct="39%" tone="accent"/>
              </div>

              <div style={{ marginTop: 30 }}>
                <div style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "rgba(255,255,255,0.5)", letterSpacing: 0.8, textTransform: "uppercase", marginBottom: 12 }}>RECENT</div>
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  <DarkInvoiceRow num="INV-0042" client="Mira Studio" amount="$1,800" status="DUE FRI" tone="warn" />
                  <DarkInvoiceRow num="INV-0041" client="Hello Forest" amount="$2,400" status="SENT" tone="blue" />
                  <DarkInvoiceRow num="INV-0040" client="Atlas & Co." amount="$3,200" status="PAID" tone="ok" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

const FinanceFact = ({ label }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 15, color: "rgba(255,255,255,0.85)" }}>
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}><circle cx="9" cy="9" r="8" opacity="0.3"/><path d="M5 9.5l2.5 2.5L13 6.5"/></svg>
    {label}
  </div>
);

const DarkFinanceCell = ({ label, value, pct, tone }) => {
  const toneMap = { white: "white", ok: "var(--ok)", accent: "var(--accent)" };
  return (
    <div>
      <div style={{ fontFamily: "var(--font-mono)", fontSize: 9, color: "rgba(255,255,255,0.4)", letterSpacing: 0.8, textTransform: "uppercase" }}>{label}</div>
      <div style={{ fontSize: 22, fontWeight: 600, color: toneMap[tone], marginTop: 4 }}>{value}</div>
      <div style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "rgba(255,255,255,0.4)", marginTop: 2 }}>{pct}</div>
    </div>
  );
};

const DarkInvoiceRow = ({ num, client, amount, status, tone }) => {
  const toneMap = { ok: "var(--ok)", warn: "var(--warn)", blue: "var(--blue)" };
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 12px", background: "rgba(255,255,255,0.03)", borderRadius: 10 }}>
      <div style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "rgba(255,255,255,0.4)", letterSpacing: 0.5, minWidth: 60 }}>{num}</div>
      <div style={{ flex: 1, fontSize: 13, color: "white" }}>{client}</div>
      <div style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: toneMap[tone], letterSpacing: 0.4 }}>{status}</div>
      <div style={{ fontSize: 14, fontWeight: 600, minWidth: 60, textAlign: "right" }}>{amount}</div>
    </div>
  );
};

// ---------------- Privacy Section ----------------
const PrivacySection = () => (
  <section id="privacy" style={{ paddingTop: 140, paddingBottom: 100 }}>
    <Container>
      <div className="privacy-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "center" }}>
        <div>
          <div className="label" style={{ marginBottom: 16 }}>// LOCAL-FIRST</div>
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(40px, 5vw, 64px)", lineHeight: 1, letterSpacing: "-0.02em", margin: 0, fontWeight: 400 }}>
            Your data <span style={{ fontStyle: "italic", color: "var(--accent)" }}>lives</span><br/>on your device.
          </h2>
          <p style={{ fontSize: 17, color: "var(--ink2)", lineHeight: 1.55, marginTop: 24 }}>
            Built on SwiftData. Works offline. Syncs only when you want it to — to iCloud privately, or to a Supabase workspace you control. We don't have your data, because it isn't ours to have.
          </p>
          <div style={{ display: "flex", gap: 28, marginTop: 32, flexWrap: "wrap" }}>
            <PrivacyStat value="100%" label="On-device default" />
            <PrivacyStat value="0" label="Trackers" />
            <PrivacyStat value="∞" label="Days offline" />
          </div>
        </div>

        <div>
          <div className="privacy-code" style={{ background: "var(--card)", borderRadius: 20, padding: 28, boxShadow: "var(--shadow-card)", fontFamily: "var(--font-mono)", fontSize: 12.5, lineHeight: 1.65 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 18, paddingBottom: 14, borderBottom: "1px solid var(--hair)" }}>
              <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#FF5F57" }}></div>
              <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#FEBC2E" }}></div>
              <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#28C840" }}></div>
              <span style={{ marginLeft: 12, color: "var(--ink3)", fontSize: 11 }}>SwiftData · Schema.swift</span>
            </div>
            <div style={{ color: "var(--ink3)" }}>// Persisted locally. No server required.</div>
            <div style={{ marginTop: 6 }}><span style={{ color: "var(--purple)" }}>@Model</span> <span style={{ color: "var(--blue)" }}>class</span> <span style={{ color: "var(--ink)" }}>Client</span> &#123;</div>
            <div style={{ paddingLeft: 18 }}><span style={{ color: "var(--purple)" }}>@Attribute</span>(.unique) <span style={{ color: "var(--blue)" }}>var</span> id: <span style={{ color: "var(--accent)" }}>UUID</span></div>
            <div style={{ paddingLeft: 18 }}><span style={{ color: "var(--blue)" }}>var</span> name: <span style={{ color: "var(--accent)" }}>String</span></div>
            <div style={{ paddingLeft: 18 }}><span style={{ color: "var(--blue)" }}>var</span> projects: [<span style={{ color: "var(--accent)" }}>Project</span>]</div>
            <div style={{ paddingLeft: 18 }}><span style={{ color: "var(--blue)" }}>var</span> balance: <span style={{ color: "var(--accent)" }}>Decimal</span></div>
            <div style={{ paddingLeft: 18, color: "var(--ink3)" }}>// ...</div>
            <div>&#125;</div>
            <div style={{ marginTop: 14, color: "var(--ok)" }}>// ✓ Your data, on your device.</div>
          </div>
        </div>
      </div>
    </Container>
  </section>
);

const PrivacyStat = ({ value, label }) => (
  <div>
    <div style={{ fontFamily: "var(--font-display)", fontSize: 44, lineHeight: 1, letterSpacing: "-0.02em" }}>{value}</div>
    <div style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--ink2)", letterSpacing: 0.8, textTransform: "uppercase", marginTop: 6 }}>{label}</div>
  </div>
);

// ---------------- Workspaces ----------------
const WorkspacesSection = () => (
  <section id="workspaces" style={{ paddingTop: 80, paddingBottom: 140 }}>
    <Container>
      <div style={{ textAlign: "center", marginBottom: 56 }}>
        <div className="label" style={{ marginBottom: 12 }}>// FOR SMALL AGENCIES</div>
        <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(40px, 5vw, 64px)", lineHeight: 1, letterSpacing: "-0.02em", margin: 0, fontWeight: 400 }}>
          Or bring <span style={{ fontStyle: "italic", color: "var(--accent)" }}>two or three people</span> in.
        </h2>
        <p style={{ fontSize: 17, color: "var(--ink2)", maxWidth: 560, marginInline: "auto", marginTop: 16, lineHeight: 1.5 }}>
          Workspaces are an opt-in layer powered by Supabase. Share clients, assign tasks, get pinged. Your studio, in everyone's pocket.
        </p>
      </div>

      <div className="workspace-grid workspace-card" style={{ background: "var(--card)", borderRadius: 24, padding: 48, boxShadow: "var(--shadow-card)", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 56, alignItems: "center" }}>
        <div>
          <div className="label" style={{ marginBottom: 14 }}>WORKSPACE · ATLAS STUDIO</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <MemberRow name="Anya Voss" role="Founder" status="online" tone="accent" />
            <MemberRow name="Tomas Lind" role="Designer" status="online" tone="blue" />
            <MemberRow name="Mei Park" role="PM" status="away" tone="purple" />
            <MemberRow name="Invite" role="3 seats left" status="invite" />
          </div>
        </div>
        <div>
          <h3 style={{ fontFamily: "var(--font-display)", fontSize: 32, lineHeight: 1.05, margin: 0, letterSpacing: "-0.015em", fontWeight: 400 }}>Assignments push to the assignee.</h3>
          <p style={{ fontSize: 15, color: "var(--ink2)", lineHeight: 1.55, marginTop: 14 }}>
            Drop a task on a teammate, they get a push the second their phone wakes. Attach files. Argue in comments. Mark it shipped.
          </p>
          <div style={{ marginTop: 20, padding: "14px 16px", background: "var(--bg)", borderRadius: 12, display: "flex", alignItems: "center", gap: 12 }}>
            <Avatar name="Tomas Lind" size={36} />
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 500 }}>Tomas assigned you <em style={{ fontWeight: 600, fontStyle: "normal" }}>Storefront — homepage hero</em></div>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--ink3)", marginTop: 2, letterSpacing: 0.5 }}>JUST NOW · NORDEN BIKES</div>
            </div>
            <StatusPill tone="accent">New</StatusPill>
          </div>
        </div>
      </div>
    </Container>
  </section>
);

const MemberRow = ({ name, role, status, tone }) => {
  const isInvite = status === "invite";
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
      {isInvite ? (
        <div style={{ width: 36, height: 36, borderRadius: "50%", border: "1.5px dashed var(--ink3)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--ink3)", fontSize: 18 }}>+</div>
      ) : (
        <div style={{ position: "relative" }}>
          <Avatar name={name} size={36} tone={tone === "accent" ? "#E5634D" : tone === "blue" ? "#3B6EE0" : "#7E5CC1"} />
          <div style={{ position: "absolute", bottom: -2, right: -2, width: 12, height: 12, borderRadius: "50%", background: status === "online" ? "var(--ok)" : "var(--warn)", border: "2px solid var(--card)" }}></div>
        </div>
      )}
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 14, fontWeight: isInvite ? 400 : 500, color: isInvite ? "var(--ink3)" : "var(--ink)" }}>{name}</div>
        <div style={{ fontSize: 12, color: "var(--ink2)" }}>{role}</div>
      </div>
      {!isInvite && <span style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--ink3)", textTransform: "uppercase", letterSpacing: 0.6 }}>{status}</span>}
    </div>
  );
};

// ---------------- Pricing / CTA ----------------
const PricingCTA = () => (
  <section id="pricing" style={{ paddingTop: 80, paddingBottom: 100 }}>
    <Container>
      <div style={{ textAlign: "center", marginBottom: 56 }}>
        <div className="label" style={{ marginBottom: 12 }}>// PRICING</div>
        <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(40px, 5vw, 64px)", lineHeight: 1, letterSpacing: "-0.02em", margin: 0, fontWeight: 400 }}>
          Free during beta. <span style={{ fontStyle: "italic", color: "var(--accent)" }}>Fair, after.</span>
        </h2>
      </div>

      <div className="pricing-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 20 }}>
        <PriceCard
          name="Solo"
          price="Free"
          tagline="During public beta"
          features={["All five tabs", "Unlimited clients & projects", "iCloud sync", "PDF invoices", "Local SwiftData store"]}
          cta="Get started"
        />
        <PriceCard
          name="Pro"
          price="$8"
          period="/mo"
          tagline="Or $72/year"
          features={["Everything in Solo", "Recurring invoices", "Multi-currency", "Custom invoice templates", "Push notifications", "Priority support"]}
          cta="Start free trial"
          highlight
        />
        <PriceCard
          name="Studio"
          price="$24"
          period="/mo"
          tagline="Up to 5 seats"
          features={["Everything in Pro", "Supabase workspaces", "Shared clients & projects", "Task assignments", "Activity feed", "Role-based access"]}
          cta="Talk to us"
        />
      </div>
    </Container>
  </section>
);

const PriceCard = ({ name, price, period, tagline, features, cta, highlight }) => (
  <div className="price-card" style={{
    background: highlight ? "var(--ink)" : "var(--card)",
    color: highlight ? "var(--bg)" : "var(--ink)",
    borderRadius: 20,
    padding: 32,
    boxShadow: "var(--shadow-card)",
    position: "relative",
  }}>
    {highlight && (
      <div style={{ position: "absolute", top: 16, right: 16, background: "var(--accent)", color: "white", fontSize: 10, fontWeight: 600, padding: "3px 10px", borderRadius: 999, letterSpacing: 0.4, textTransform: "uppercase" }}>Popular</div>
    )}
    <div style={{ fontFamily: "var(--font-mono)", fontSize: 11, letterSpacing: 0.8, textTransform: "uppercase", color: highlight ? "rgba(255,255,255,0.5)" : "var(--ink2)" }}>{name}</div>
    <div style={{ marginTop: 14, display: "flex", alignItems: "baseline", gap: 4 }}>
      <span style={{ fontFamily: "var(--font-display)", fontSize: 52, lineHeight: 1, letterSpacing: "-0.02em" }}>{price}</span>
      {period && <span style={{ fontSize: 16, color: highlight ? "rgba(255,255,255,0.5)" : "var(--ink2)" }}>{period}</span>}
    </div>
    <div style={{ fontSize: 13, color: highlight ? "rgba(255,255,255,0.5)" : "var(--ink2)", marginTop: 4 }}>{tagline}</div>

    <div style={{ height: 1, background: highlight ? "rgba(255,255,255,0.1)" : "var(--hair)", margin: "24px 0" }}></div>

    <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 10 }}>
      {features.map(f => (
        <li key={f} style={{ display: "flex", gap: 10, alignItems: "flex-start", fontSize: 14, color: highlight ? "rgba(255,255,255,0.85)" : "var(--ink2)" }}>
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, marginTop: 4 }}><path d="M2.5 7L6 10.5L11.5 4"/></svg>
          {f}
        </li>
      ))}
    </ul>

    <button style={{
      marginTop: 28, width: "100%",
      padding: "12px", borderRadius: 999,
      background: highlight ? "var(--accent)" : "var(--bg)",
      color: highlight ? "white" : "var(--ink)",
      fontSize: 14, fontWeight: 500,
      border: highlight ? "none" : "1px solid var(--hair)",
      transition: "transform 0.2s",
    }} onMouseEnter={e => e.currentTarget.style.transform = "translateY(-1px)"} onMouseLeave={e => e.currentTarget.style.transform = "translateY(0)"}>
      {cta}
    </button>
  </div>
);

// ---------------- Final CTA + Footer ----------------
const FinalCTA = () => (
  <section id="download" style={{ paddingTop: 60, paddingBottom: 120 }}>
    <Container>
      <div className="cta-card" style={{
        background: "var(--ink)", color: "var(--bg)",
        borderRadius: 24, padding: "72px 56px",
        textAlign: "center",
        position: "relative", overflow: "hidden",
      }}>
        <div style={{
          position: "absolute", inset: 0,
          background: "radial-gradient(circle at 50% 120%, rgba(229,99,77,0.35), transparent 60%)",
          pointerEvents: "none",
        }}></div>
        <div style={{ position: "relative", maxWidth: 680, margin: "0 auto" }}>
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(40px, 5.5vw, 68px)", lineHeight: 1, letterSpacing: "-0.025em", margin: 0, fontWeight: 400 }}>
            Run your studio<br/><span style={{ fontStyle: "italic", color: "var(--accent)" }}>from your home screen.</span>
          </h2>
          <p style={{ fontSize: 17, color: "rgba(255,255,255,0.65)", lineHeight: 1.5, marginTop: 22, maxWidth: 480, marginInline: "auto" }}>
            Free during beta. Made for one person, scales to five. Local-first, sync optional.
          </p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", marginTop: 32, flexWrap: "wrap" }}>
            <a href="#" style={{
              background: "var(--accent)", color: "white",
              padding: "16px 26px", borderRadius: 999,
              fontSize: 15, fontWeight: 500,
              display: "inline-flex", alignItems: "center", gap: 10,
            }}>
              <svg width="16" height="18" viewBox="0 0 14 16" fill="currentColor"><path d="M11.5 8.4c0-1.8 1.5-2.7 1.5-2.7-.8-1.2-2.1-1.3-2.5-1.3-1.1-.1-2.1.6-2.6.6-.5 0-1.4-.6-2.3-.6-1.2 0-2.3.7-2.9 1.8-1.2 2.2-.3 5.4.9 7.2.6.9 1.3 1.8 2.2 1.8.9 0 1.2-.5 2.2-.5s1.4.5 2.3.5 1.5-.9 2.1-1.8c.7-1 .9-2 .9-2.1 0 0-1.8-.7-1.8-2.9zM9.7 3.1c.5-.6.8-1.4.7-2.2-.7 0-1.5.5-2 1.1-.4.5-.8 1.3-.7 2.1.8.1 1.6-.4 2-1z"/></svg>
              Download for iOS
            </a>
            <a href="#" style={{
              background: "rgba(255,255,255,0.08)", color: "white",
              padding: "16px 26px", borderRadius: 999,
              fontSize: 15, fontWeight: 500,
              border: "1px solid rgba(255,255,255,0.12)",
            }}>Read the changelog</a>
          </div>
        </div>
      </div>
    </Container>
  </section>
);

const Footer = () => (
  <footer style={{ borderTop: "1px solid var(--hair)", paddingTop: 48, paddingBottom: 48 }}>
    <Container className="footer-grid" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 32, flexWrap: "wrap" }}>
      <div>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <Logo />
          <span style={{ fontFamily: "var(--font-display)", fontSize: 20 }}>Growly</span>
        </div>
        <div style={{ fontSize: 13, color: "var(--ink2)", marginTop: 12, maxWidth: 280 }}>
          A personal CRM for freelancers and small agencies. Local-first, made on iOS.
        </div>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--ink3)", marginTop: 20, letterSpacing: 0.4 }}>
          © 2026 · MADE WITH SWIFT
        </div>
      </div>
      <div className="footer-cols" style={{ display: "flex", gap: 56, flexWrap: "wrap" }}>
        <FootCol title="Product" links={["Features", "Finances", "Workspaces", "Pricing", "Changelog"]} />
        <FootCol title="Company" links={["About", "Blog", "Contact", "Press kit"]} />
        <FootCol title="Help" links={["Docs", "Support", "Privacy", "Terms"]} />
      </div>
    </Container>
  </footer>
);

const FootCol = ({ title, links }) => (
  <div>
    <div style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--ink3)", letterSpacing: 0.8, textTransform: "uppercase", marginBottom: 14 }}>{title}</div>
    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      {links.map(l => <a key={l} href="#" style={{ fontSize: 13, color: "var(--ink2)" }}>{l}</a>)}
    </div>
  </div>
);

Object.assign(window, { Nav, Hero, TabDemo, FeatureGrid, FinanceSection, PrivacySection, WorkspacesSection, PricingCTA, FinalCTA, Footer });
