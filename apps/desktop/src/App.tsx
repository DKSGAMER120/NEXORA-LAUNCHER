import { useState } from "react";
import "./App.css";

type Edition = "java" | "bedrock";
type Profile = "ultra-low" | "balanced" | "max-fps";
const navigation = ["Home", "Java Edition", "Bedrock", "Performance", "Settings"];
const profiles: { id: Profile; name: string; detail: string; note: string }[] = [
  { id: "ultra-low", name: "ECO MODE", detail: "For entry-level PCs", note: "Lower visual overhead" },
  { id: "balanced", name: "BALANCED", detail: "Everyday gameplay", note: "Visuals + responsiveness" },
  { id: "max-fps", name: "PERFORMANCE", detail: "Prioritise frame rate", note: "Reduced visual effects" },
];

function App() {
  const [edition, setEdition] = useState<Edition>("java");
  const [profile, setProfile] = useState<Profile>("ultra-low");
  const [page, setPage] = useState("Home");

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">N</div>
          <div><h2>NEXORA</h2><span>GAME LAUNCHER</span></div>
        </div>
        <div className="nav-label">WORKSPACE</div>
        <nav aria-label="Main navigation">
          {navigation.map((item) => (
            <button key={item} className={`nav-item ${page === item ? "active" : ""}`} onClick={() => setPage(item)}>
              <span className="nav-symbol" aria-hidden="true">{item === "Home" ? "⌂" : item === "Settings" ? "⚙" : item === "Performance" ? "⌁" : "◈"}</span>
              {item}
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom"><span className="online-dot" /><span>LOCAL PREVIEW · v0.1.0</span></div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div><span className="eyebrow">ENTER THE NEXT REALM</span><h1>{page}</h1></div>
          <div className="profile-chip"><div className="avatar">P</div><span>PLAYER</span></div>
        </header>

        {page === "Home" || page === "Java Edition" || page === "Bedrock" ? (
          <>
            <section className="hero">
              <img className="hero-art" src="/images/nexora-voxel-world.svg" alt="Original voxel fantasy landscape with a glowing portal" fetchPriority="high" />
              <div className="hero-shade" />
              <div className="hero-copy">
                <span className="eyebrow">WELCOME TO THE NEXT LEVEL</span>
                <h2>YOUR GAME.<br />YOUR REALM.</h2>
                <p>One launcher. Multiple editions. Built around your playstyle.</p>
                <span className="build-label"><span className="live-pip" /> NEXORA LAUNCHER · DEVELOPMENT PREVIEW</span>
              </div>
              <span className="hero-tag">EXPLORE THE UNKNOWN</span>
            </section>

            <section className="section">
              <div className="section-heading"><div><span className="eyebrow">GAME LIBRARY</span><h2>Choose your realm</h2></div><span className="section-note">SELECT AN EDITION</span></div>
              <div className="edition-grid">
                <button className={`edition-card java-card ${edition === "java" ? "selected" : ""}`} onClick={() => { setEdition("java"); setPage("Java Edition"); }}>
                  <span className="edition-art java-art" aria-hidden="true"><span className="art-sun" /><span className="art-mountain" /><span className="art-tree" /></span>
                  <span className="edition-content"><span className="edition-kicker">MODDING · SNAPSHOTS · SERVERS</span><span className="edition-name">JAVA EDITION</span><span className="edition-detail">Versions · Fabric · Forge · NeoForge</span><span className="selection">{edition === "java" ? "✓ SELECTED" : "OPEN EDITION"} <span>↗</span></span></span>
                </button>
                <button className={`edition-card bedrock-card ${edition === "bedrock" ? "selected" : ""}`} onClick={() => { setEdition("bedrock"); setPage("Bedrock"); }}>
                  <span className="edition-art bedrock-art" aria-hidden="true"><span className="bedrock-crystal" /><span className="bedrock-hill" /></span>
                  <span className="edition-content"><span className="edition-kicker">OFFICIAL INSTALLATION HANDOFF</span><span className="edition-name">BEDROCK EDITION</span><span className="edition-detail">Detect and open an installed copy</span><span className="selection">{edition === "bedrock" ? "✓ SELECTED" : "CHECK INSTALLATION"} <span>↗</span></span></span>
                </button>
              </div>
            </section>

            <section className="section">
              <div className="section-heading"><div><span className="eyebrow">PERFORMANCE ENGINE</span><h2>Pick your system profile</h2></div><span className="section-note">NO FPS PROMISES · HARDWARE DEPENDENT</span></div>
              <div className="profile-grid">
                {profiles.map((item, index) => (
                  <button key={item.id} className={`performance-card ${profile === item.id ? "selected" : ""}`} onClick={() => setProfile(item.id)}>
                    <span className="profile-index">0{index + 1}</span><span className="profile-name">{item.name}</span><span className="profile-detail">{item.detail}</span><span className="profile-note">{item.note}</span><span className="selection">{profile === item.id ? "✓ ACTIVE PROFILE" : "SELECT PROFILE"}</span>
                  </button>
                ))}
              </div>
            </section>

            <section className="launch-panel">
              <div><span className="eyebrow">YOUR NEXT SESSION</span><h2>{edition === "java" ? "JAVA" : "BEDROCK"} EDITION</h2><p>Profile: {profiles.find((item) => item.id === profile)?.name} · Engine integration is still in development.</p></div>
              <button className="launch-button" disabled title="Game engine integration is not available in this preview">ENGINE INTEGRATION IN PROGRESS</button>
            </section>
          </>
        ) : (
          <section className="placeholder-panel"><span className="eyebrow">NEXORA MODULE</span><h2>{page}</h2><p>This module is planned for a future development milestone.</p></section>
        )}
        <footer><span>NEXORA · ENTER THE NEXT REALM</span><span>INDEPENDENT COMMUNITY PROJECT · NOT AFFILIATED WITH MOJANG OR MICROSOFT</span></footer>
      </main>
    </div>
  );
}
export default App;
