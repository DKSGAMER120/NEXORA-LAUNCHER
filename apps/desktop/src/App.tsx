import { useState } from "react";
import "./App.css";

type Tab = "Home" | "Instances" | "Mods" | "Resource Packs" | "Screenshots" | "Settings";
type Edition = "Java" | "Bedrock";
type Profile = "Eco" | "Balanced" | "Performance";

const tabs: { name: Tab; icon: string; group: string }[] = [
  { name: "Home", icon: "⌂", group: "LIBRARY" },
  { name: "Instances", icon: "▦", group: "LIBRARY" },
  { name: "Mods", icon: "◇", group: "MANAGE" },
  { name: "Resource Packs", icon: "▧", group: "MANAGE" },
  { name: "Screenshots", icon: "▣", group: "MANAGE" },
  { name: "Settings", icon: "⚙", group: "PREFERENCES" },
];

function App() {
  const [tab, setTab] = useState<Tab>("Home");
  const [edition, setEdition] = useState<Edition>("Java");
  const [profile, setProfile] = useState<Profile>("Eco");
  const [instance, setInstance] = useState("Vanilla 1.21.x");

  return (
    <div className="launcher">
      <aside className="rail">
        <div className="brand-mark">N</div>
        <div className="brand-word">NEXORA<span>LAUNCHER</span></div>
        <div className="rail-divider" />
        {["LIBRARY", "MANAGE", "PREFERENCES"].map((group) => (
          <div className="nav-group" key={group}>
            <div className="nav-heading">{group}</div>
            {tabs.filter((item) => item.group === group).map((item) => (
              <button key={item.name} className={`rail-link ${tab === item.name ? "current" : ""}`} onClick={() => setTab(item.name)}>
                <span className="rail-icon">{item.icon}</span><span>{item.name}</span>
              </button>
            ))}
          </div>
        ))}
        <div className="rail-bottom"><span className="status-led" /> PREVIEW BUILD <b>0.1.0</b></div>
      </aside>

      <main className="workspace">
        <header className="appbar">
          <div className="crumb">NEXORA <span>/</span> {tab.toUpperCase()}</div>
          <div className="appbar-right"><span className="cloud-status"><i /> LOCAL GAME DIRECTORY</span><div className="user-avatar">P</div><span className="user-name">PLAYER</span></div>
        </header>

        {tab === "Home" ? (
          <>
            <section className="welcome">
              <div className="welcome-image" />
              <div className="welcome-overlay" />
              <div className="welcome-content">
                <div className="overline"><span className="tiny-spark">✦</span> ENTER THE NEXT REALM</div>
                <h1>MAKE THIS<br /><em>WORLD YOURS.</em></h1>
                <p>Your worlds, your mods, your rules. One carefully crafted home for Java Edition.</p>
                <button className="outline-button" onClick={() => setTab("Instances")}>EXPLORE YOUR LIBRARY <span>↗</span></button>
              </div>
              <div className="welcome-caption">NEXORA WORLDS <span>01 / 04</span></div>
            </section>

            <section className="quick-row">
              <div className="section-title"><div><span className="overline">READY WHEN YOU ARE</span><h2>Continue playing</h2></div><button className="text-button" onClick={() => setTab("Instances")}>ALL INSTANCES ↗</button></div>
              <article className="instance-feature">
                <div className="instance-thumb"><div className="thumb-sky" /><div className="thumb-mountain" /><div className="thumb-crystal" /></div>
                <div className="instance-info"><div className="instance-type">JAVA EDITION <span className="instance-dot" /> LOCAL PROFILE</div><h3>{instance}</h3><p>Vanilla environment · Separate game directory</p><div className="instance-tags"><span>JAVA</span><span>1.21.x</span><span>{profile.toUpperCase()}</span></div></div>
                <div className="instance-action"><span className="last-played">NOT LAUNCHED YET</span><button className="play-button" disabled title="Game launch integration is not implemented in this preview"><span>▶</span> PLAY</button></div>
              </article>
            </section>

            <section className="lower-grid">
              <div className="panel edition-panel"><div className="panel-head"><div><span className="overline">GAME EDITION</span><h2>Choose your platform</h2></div></div><div className="edition-switch"><button className={edition === "Java" ? "chosen" : ""} onClick={() => setEdition("Java")}><span className="edition-glyph java-glyph">J</span><span><b>Java Edition</b><small>Mods · Custom instances</small></span><i>{edition === "Java" ? "✓" : "↗"}</i></button><button className={edition === "Bedrock" ? "chosen" : ""} onClick={() => setEdition("Bedrock")}><span className="edition-glyph bedrock-glyph">B</span><span><b>Bedrock Edition</b><small>Open official installation</small></span><i>{edition === "Bedrock" ? "✓" : "↗"}</i></button></div></div>
              <div className="panel performance-panel"><div className="panel-head"><div><span className="overline">SYSTEM PRESET</span><h2>Performance profile</h2></div><span className="tune-icon">⌁</span></div><div className="profile-options">{(["Eco", "Balanced", "Performance"] as Profile[]).map((item) => <button key={item} className={profile === item ? "picked" : ""} onClick={() => setProfile(item)}>{item}<span>{profile === item ? "●" : "○"}</span></button>)}</div><p className="panel-footnote">Presets are UI selections only in this preview. Hardware results vary.</p></div>
            </section>

            <footer className="footer"><span>NEXORA LAUNCHER <b>·</b> INDEPENDENT COMMUNITY PROJECT</span><span>NOT AFFILIATED WITH MOJANG OR MICROSOFT</span></footer>
          </>
        ) : (
          <section className="module-view"><div className="overline">NEXORA WORKSPACE</div><h1>{tab}</h1><p>{tab === "Instances" ? "Your game profiles will live in the dedicated .nexora_minecraft directory." : "This management module is planned for the next launcher milestone."}</p>
            {tab === "Instances" && <div className="panel instance-manager"><div className="panel-head"><div><span className="overline">GAME PROFILES</span><h2>My instances</h2></div><span className="count-pill">01 PROFILE</span></div><button className="instance-row" onClick={() => setInstance("Vanilla 1.21.x")}><span className="instance-mini">V</span><span><b>Vanilla 1.21.x</b><small>Java Edition · Isolated profile</small></span><span className="row-selected">SELECTED ✓</span></button><button className="create-instance" disabled>＋ CREATE INSTANCE · COMING SOON</button></div>}
            {tab !== "Instances" && <div className="module-placeholder"><span className="placeholder-icon">✦</span><h2>COMING IN A FUTURE UPDATE</h2><p>We are building this module with safe, per-instance data management.</p></div>}
          </section>
        )}
      </main>
    </div>
  );
}
export default App;
