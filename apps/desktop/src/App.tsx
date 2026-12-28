import { useMemo, useState, type ReactNode } from "react";
import "./App.css";

type Page = "Home" | "Instances" | "Mods" | "Resource Packs" | "Screenshots" | "Settings";
type Profile = "Eco" | "Balanced" | "Performance";

const nav: { group: string; items: { name: Page; icon: string }[] }[] = [
  { group: "LIBRARY", items: [{ name: "Home", icon: "home" }, { name: "Instances", icon: "layers" }] },
  { group: "CONTENT", items: [{ name: "Mods", icon: "puzzle" }, { name: "Resource Packs", icon: "palette" }, { name: "Screenshots", icon: "image" }] },
  { group: "PREFERENCES", items: [{ name: "Settings", icon: "settings" }] },
];

function Glyph({ name, size = 18 }: { name: string; size?: number }) {
  const common = { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true as const };
  const paths: Record<string, ReactNode> = {
    home: <><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z" /></>,
    layers: <><path d="m12 3 9 5-9 5-9-5 9-5Z" /><path d="m3 12 9 5 9-5M3 16l9 5 9-5" /></>,
    puzzle: <><path d="M8 4a2 2 0 1 1 4 0v2h3a2 2 0 0 1 2 2v3h2a2 2 0 1 1 0 4h-2v3a2 2 0 0 1-2 2h-3v-2a2 2 0 1 0-4 0v2H5a2 2 0 0 1-2-2v-3h2a2 2 0 1 0 0-4H3V8a2 2 0 0 1 2-2h3z" /></>,
    palette: <><path d="M12 3a9 9 0 1 0 0 18h1.2a2 2 0 0 0 1.5-3.3 1.8 1.8 0 0 1 1.4-3h1.4A3.5 3.5 0 0 0 21 11.2 8.5 8.5 0 0 0 12 3Z" /><path d="M7.5 11h.01M10 7.5h.01M15 8h.01M17 11h.01" /></>,
    image: <><rect x="3" y="3" width="18" height="18" rx="2" /><circle cx="8.5" cy="8.5" r="1.5" /><path d="m21 15-5-5L5 21" /></>,
    settings: <><circle cx="12" cy="12" r="3" /><path d="m19.4 15 .1.1 1.1.9-1.1 1.9-1.4-.5a7.8 7.8 0 0 1-1.6.9l-.3 1.5h-2.2l-.3-1.5a7.8 7.8 0 0 1-1.6-.9l-1.4.5-1.1-1.9 1.1-.9a7 7 0 0 1 0-1.8l-1.1-.9 1.1-1.9 1.4.5a7.8 7.8 0 0 1 1.6-.9l.3-1.5h2.2l.3 1.5a7.8 7.8 0 0 1 1.6.9l1.4-.5 1.1 1.9-1.1.9a7 7 0 0 1 0 1.8Z" /></>,
    search: <><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 5 5" /></>,
    plus: <><path d="M12 5v14M5 12h14" /></>,
    chevron: <path d="m9 18 6-6-6-6" />,
    play: <path d="m8 5 12 7-12 7z" />,
    download: <><path d="M12 3v12m-5-5 5 5 5-5" /><path d="M4 17v3h16v-3" /></>,
    dots: <><circle cx="5" cy="12" r="1" /><circle cx="12" cy="12" r="1" /><circle cx="19" cy="12" r="1" /></>,
    spark: <><path d="m12 2 1.8 7.2L21 12l-7.2 1.8L12 21l-1.8-7.2L3 12l7.2-2.8L12 2Z" /></>,
  };
  return <svg {...common}>{paths[name] ?? paths.spark}</svg>;
}

function App() {
  const [page, setPage] = useState<Page>("Home");
  const [profile, setProfile] = useState<Profile>("Balanced");
  const [query, setQuery] = useState("");
  const [selectedInstance, setSelectedInstance] = useState("NEXORA Survival");
  const instances = useMemo(() => [
    { name: "NEXORA Survival", version: "1.21.11", loader: "Vanilla", status: "READY", art: "survival" },
    { name: "PvP Practice", version: "1.16.5", loader: "Fabric", status: "SETUP", art: "pvp" },
    { name: "Modded Realm", version: "1.20.1", loader: "Fabric", status: "SETUP", art: "modded" },
  ].filter(x => x.name.toLowerCase().includes(query.toLowerCase())), [query]);

  return (
    <div className="xm-shell">
      <aside className="sidebar">
        <div className="brand-lockup"><div className="brand-symbol">N</div><div><b>NEXORA</b><small>GAME LAUNCHER</small></div></div>
        <button className="profile-switch"><span className="profile-avatar">D</span><span className="profile-copy"><b>Player profile</b><small>Local account</small></span><span className="profile-chevron">⌄</span></button>
        {nav.map(section => <div className="nav-section" key={section.group}><div className="nav-label">{section.group}</div>{section.items.map(item => <button key={item.name} onClick={() => setPage(item.name)} className={`nav-item ${page === item.name ? "active" : ""}`}><Glyph name={item.icon} size={17}/><span>{item.name}</span>{item.name === "Mods" && <i className="nav-count">0</i>}</button>)}</div>)}
        <div className="sidebar-bottom"><div className="online-state"><i/> Launcher ready</div><div className="sidebar-version">NEXORA <span>0.1.0 PREVIEW</span></div></div>
      </aside>

      <main className="main-panel">
        <header className="topbar"><div className="breadcrumbs"><span>WORKSPACE</span><Glyph name="chevron" size={13}/><b>{page.toUpperCase()}</b></div><div className="topbar-actions"><button className="icon-button" aria-label="Search" onClick={() => setPage("Instances")}><Glyph name="search"/></button><div className="topbar-divider"/><span className="topbar-user">DKS</span><span className="topbar-avatar">D</span></div></header>

        {page === "Home" && <>
          <section className="hero-panel">
            <img className="hero-art" src="/images/nexora-voxel-world.svg" alt="Original NEXORA voxel world artwork"/>
            <div className="hero-shade"/>
            <div className="hero-copy"><div className="eyebrow"><span className="eyebrow-line"/> YOUR NEXT ADVENTURE STARTS HERE</div><h1>THE WORLD<br/><em>IS YOURS.</em></h1><p>One launcher. Every world. Your own way to play.</p><button className="hero-cta" onClick={() => setPage("Instances")}>OPEN GAME LIBRARY <Glyph name="chevron" size={15}/></button></div>
            <div className="hero-index"><span>01</span><i/> NEXORA REALMS</div>
            <div className="hero-glass"><span className="glass-icon"><Glyph name="spark" size={16}/></span><div><b>ENTER THE NEXT REALM</b><small>Built for your next session</small></div></div>
          </section>

          <section className="library-section">
            <div className="section-heading"><div><div className="eyebrow">YOUR COLLECTION</div><h2>Recently played</h2></div><button className="link-button" onClick={() => setPage("Instances")}>VIEW ALL <Glyph name="chevron" size={14}/></button></div>
            <div className="instance-grid">
              <article className="featured-instance">
                <div className="featured-cover cover-survival"><div className="cover-top"><span>JAVA EDITION</span><button aria-label="More options"><Glyph name="dots" size={17}/></button></div><div className="cover-title"><small>YOUR MAIN WORLD</small><b>NEXORA<br/>SURVIVAL</b></div><div className="cover-bottom"><span>1.21.11</span><span>VANILLA</span></div></div>
                <div className="featured-details"><div><b>NEXORA Survival</b><small>Last played · Not launched yet</small></div><button className="small-play" onClick={() => { setSelectedInstance("NEXORA Survival"); setPage("Instances"); }}><Glyph name="play" size={13}/> SELECT</button></div>
              </article>
              <article className="mini-instance"><div className="mini-cover cover-pvp"><span className="cover-chip">FABRIC</span><div className="mini-art-title">PVP<br/>PRACTICE</div><div className="cover-bottom"><span>1.16.5</span><span>JAVA</span></div></div><div className="mini-details"><b>PvP Practice</b><small>Combat profile</small></div></article>
              <article className="mini-instance"><div className="mini-cover cover-modded"><span className="cover-chip">MODDED</span><div className="mini-art-title">MODDED<br/>REALM</div><div className="cover-bottom"><span>1.20.1</span><span>FABRIC</span></div></div><div className="mini-details"><b>Modded Realm</b><small>Custom profile</small></div></article>
              <button className="add-instance-card" onClick={() => setPage("Instances")}><span><Glyph name="plus" size={22}/></span><b>New instance</b><small>Create a separate game profile</small></button>
            </div>
          </section>

          <section className="bottom-panels">
            <div className="content-panel quick-settings"><div className="panel-heading"><div><div className="eyebrow">TUNE YOUR GAME</div><h3>Performance preset</h3></div><span className="panel-icon"><Glyph name="spark"/></span></div><div className="preset-row">{(["Eco","Balanced","Performance"] as Profile[]).map(p => <button key={p} onClick={() => setProfile(p)} className={profile === p ? "preset active" : "preset"}><span className="preset-dot"/>{p}</button>)}</div><small className="panel-note">Preset selection is a UI preview; game settings are not applied yet.</small></div>
            <div className="content-panel news-panel"><div className="panel-heading"><div><div className="eyebrow">NEXORA NETWORK</div><h3>Stay in the loop</h3></div><span className="news-badge">COMMUNITY</span></div><p>Updates, events and announcements from the NEXORA universe.</p><button className="link-button" onClick={() => setPage("Settings")}>LAUNCHER INFO <Glyph name="chevron" size={14}/></button></div>
          </section>
          <footer className="app-footer"><span>NEXORA LAUNCHER · INDEPENDENT COMMUNITY PROJECT</span><span>NOT AFFILIATED WITH MOJANG OR MICROSOFT</span></footer>
        </>}

        {page === "Instances" && <section className="page-content"><div className="page-title-row"><div><div className="eyebrow">YOUR GAME LIBRARY</div><h1>Instances</h1><p>Keep every version, mod setup and world in its own profile.</p></div><button className="primary-action" disabled><Glyph name="plus" size={16}/> CREATE INSTANCE</button></div><div className="toolbar"><div className="search-field"><Glyph name="search" size={17}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search your instances..."/></div><span className="result-count">{instances.length} PROFILES</span></div><div className="instance-list">{instances.map(item => <button key={item.name} onClick={() => setSelectedInstance(item.name)} className={`instance-list-row ${selectedInstance === item.name ? "selected" : ""}`}><span className={`list-cover ${item.art}`}/><span className="list-main"><b>{item.name}</b><small>{item.loader} · Minecraft {item.version}</small></span><span className={item.status === "READY" ? "status-pill ready" : "status-pill"}>{item.status}</span><Glyph name="chevron" size={17}/></button>)}</div><div className="directory-note"><Glyph name="layers" size={18}/><span><b>Separate game directory</b><small>%APPDATA%\.nexora_minecraft</small></span></div></section>}

        {page !== "Home" && page !== "Instances" && <section className="page-content"><div className="eyebrow">NEXORA WORKSPACE</div><h1>{page}</h1><p className="page-description">{page === "Settings" ? "Configure your launcher experience and game directory." : `Manage your ${page.toLowerCase()} from one organized workspace.`}</p><div className="empty-state"><div className="empty-art"><Glyph name={page === "Mods" ? "puzzle" : page === "Resource Packs" ? "palette" : page === "Screenshots" ? "image" : "settings"} size={32}/></div><h2>{page === "Settings" ? "Launcher preferences" : `${page} library`}</h2><p>{page === "Settings" ? "Custom game directory and performance controls will be connected in a future build." : "This section is part of the launcher layout preview. Its management features are not connected yet."}</p></div></section>}
      </main>
    </div>
  );
}
export default App;
