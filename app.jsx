// Main app — composes the landing page sections + Tweaks panel.

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "accent": "#E5634D",
  "bg": "#F4F1EC",
  "displayFont": "Geist"
}/*EDITMODE-END*/;

const ACCENT_OPTIONS = [
  "#E5634D", // coral (default)
  "#3B6EE0", // blue
  "#3F8F6E", // green
  "#7E5CC1", // purple
  "#1A1916", // ink (monochrome)
];

const BG_OPTIONS = [
  "#F4F1EC", // warm paper (default)
  "#F2F4F0", // cool paper
  "#EFEDE7", // deeper warm
  "#FFFFFF", // pure white
];

const DISPLAY_FONT_OPTIONS = ["Instrument Serif", "Geist"];

const accentSoftFor = (hex) => {
  const h = hex.replace("#", "");
  const r = parseInt(h.substring(0, 2), 16);
  const g = parseInt(h.substring(2, 4), 16);
  const b = parseInt(h.substring(4, 6), 16);
  const mix = (c) => Math.round(c * 0.18 + 255 * 0.82);
  return `rgb(${mix(r)}, ${mix(g)}, ${mix(b)})`;
};

const App = () => {
  const [tab, setTab] = React.useState("home");
  const [t, setTweak] = window.useTweaks(TWEAK_DEFAULTS);

  React.useEffect(() => {
    document.documentElement.style.setProperty("--accent", t.accent);
    document.documentElement.style.setProperty("--accent-soft", accentSoftFor(t.accent));
    document.documentElement.style.setProperty("--bg", t.bg);
    document.documentElement.style.setProperty(
      "--font-display",
      t.displayFont === "Geist" ? "Geist, sans-serif" : '"Instrument Serif", serif'
    );
  }, [t.accent, t.bg, t.displayFont]);

  return (
    <React.Fragment>
      <Nav />
      <Hero tab={tab} setTab={setTab} />
      <TabDemo tab={tab} setTab={setTab} />
      <FeatureGrid />
      <FinanceSection />
      <WorkspacesSection />
      <PricingCTA />
      <FinalCTA />
      <Footer />

      <window.TweaksPanel>
        <window.TweakSection label="Brand color">
          <window.TweakColor
            label="Accent"
            value={t.accent}
            onChange={(v) => setTweak("accent", v)}
            options={ACCENT_OPTIONS}
          />
        </window.TweakSection>
        <window.TweakSection label="Surface">
          <window.TweakColor
            label="Paper background"
            value={t.bg}
            onChange={(v) => setTweak("bg", v)}
            options={BG_OPTIONS}
          />
        </window.TweakSection>
        <window.TweakSection label="Typography">
          <window.TweakRadio
            label="Display font"
            value={t.displayFont}
            options={DISPLAY_FONT_OPTIONS}
            onChange={(v) => setTweak("displayFont", v)}
          />
        </window.TweakSection>
      </window.TweaksPanel>
    </React.Fragment>
  );
};

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
