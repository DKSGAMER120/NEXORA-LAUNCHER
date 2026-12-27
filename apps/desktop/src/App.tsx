import { useState } from "react";
import "./App.css";

type Edition = "java" | "bedrock";
type Profile = "ultra-low" | "balanced" | "max-fps";

const navigation = ["Home", "Java Edition", "Bedrock", "Performance", "Settings"];

const profiles: { id: Profile; name: string; detail: string }[] = [
  { id: "ultra-low", name: "ULTRA LOW", detail: "Low-end hardware" },
  { id: "balanced", name: "BALANCED", detail: "Performance + visuals" },
  { id: "max-fps", name: "MAX FPS", detail: "Maximum compatible FPS" },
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
          <div>
            <h2>NEXORA</h2>
            <span>GAME LAUNCHER</span>
          </div>
        </div>

        <div className="nav-label">WORKSPACE</div>
        <nav>
          {navigation.map((item) => (
            <button
              key={item}
              className={`nav-item ${page === item ? "active" : ""}`}
              onClick={() => setPage(item)}
            >
              <span className="nav-symbol">
                {item === "Home" ? "⌂" : item === "Settings" ? "⚙" : "◈"}
              </span>
              {item}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <span className="online-dot" />
          <span>NEXORA CORE · PREVIEW</span>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <span className="eyebrow">ENTER THE NEXT REALM</span>
            <h1>{page}</h1>
          </div>
          <div className="profile-chip">
            <div className="avatar">P</div>
            <span>PLAYER</span>
          </div>
        </header>

        {page === "Home" || page === "Java Edition" || page === "Bedrock" ? (
          <>
            <section className="hero">
              <div className="hero-copy">
                <span className="eyebrow">WELCOME TO THE NEXT LEVEL</span>
                <h2>YOUR GAME.<br />YOUR REALM.</h2>
                <p>One launcher. Multiple editions. Built for performance.</p>
                <span className="build-label">NEXORA LAUNCHER · v0.1.0</span>
              </div>
              <div className="hero-mark" aria-hidden="true">N</div>
            </section>

            <section className="section">
              <div className="section-heading">
                <div>
                  <span className="eyebrow">GAME SELECTION</span>
                  <h2>Choose your edition</h2>
                </div>
              </div>

              <div className="edition-grid">
                <button
                  className={`edition-card ${edition === "java" ? "selected" : ""}`}
                  onClick={() => {
                    setEdition("java");
                    setPage("Java Edition");
                  }}
                >
                  <span className="edition-icon">☕</span>
                  <span className="edition-name">JAVA EDITION</span>
                  <span className="edition-detail">Versions · Fabric · Forge</span>
                  <span className="selection">{edition === "java" ? "SELECTED ✓" : "SELECT"}</span>
                </button>

                <button
                  className={`edition-card ${edition === "bedrock" ? "selected" : ""}`}
                  onClick={() => {
                    setEdition("bedrock");
                    setPage("Bedrock");
                  }}
                >
                  <span className="edition-icon">◆</span>
                  <span className="edition-name">BEDROCK EDITION</span>
                  <span className="edition-detail">Official game integration</span>
                  <span className="selection">{edition === "bedrock" ? "SELECTED ✓" : "SELECT"}</span>
                </button>
              </div>
            </section>

            <section className="section">
              <div className="section-heading">
                <div>
                  <span className="eyebrow">PERFORMANCE ENGINE</span>
                  <h2>Choose your profile</h2>
                </div>
              </div>
              <div className="profile-grid">
                {profiles.map((item) => (
                  <button
                    key={item.id}
                    className={`performance-card ${profile === item.id ? "selected" : ""}`}
                    onClick={() => setProfile(item.id)}
                  >
                    <span className="profile-name">{item.name}</span>
                    <span className="profile-detail">{item.detail}</span>
                    <span className="selection">
                      {profile === item.id ? "✓ ACTIVE" : "SELECT"}
                    </span>
                  </button>
                ))}
              </div>
            </section>

            <section className="launch-panel">
              <div>
                <span className="eyebrow">READY WHEN YOU ARE</span>
                <h2>{edition.toUpperCase()} EDITION</h2>
                <p>Selected profile: {profile.toUpperCase()}</p>
              </div>
              <button className="launch-button" disabled>
                GAME ENGINE NOT CONNECTED
              </button>
            </section>
          </>
        ) : (
          <section className="placeholder-panel">
            <span className="eyebrow">NEXORA MODULE</span>
            <h2>{page}</h2>
            <p>This module is planned for a future development milestone.</p>
          </section>
        )}

        <footer>
          <span>NEXORA © 2026 · ENTER THE NEXT REALM</span>
          <span>BUILD 0.1.0 · DEVELOPMENT PREVIEW</span>
        </footer>
      </main>
    </div>
  );
}

export default App;
