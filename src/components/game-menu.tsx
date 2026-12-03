import { useEffect, useState } from "react";
import type { ReactElement } from "react";
import {
  Backpack,
  ChevronRight,
  Coins,
  Crosshair,
  Droplets,
  FlaskConical,
  Mail,
  Menu,
  Rabbit,
  Settings,
  Shield,
  Skull,
  Sparkles,
  Swords,
  Trophy,
  Users,
  Wine,
  X,
} from "lucide-react";
import { dawnLogoUrl, innSceneUrl, playerPortraitUrl } from "@/lib/dawn-assets";

const navigation = [
  { name: "The Inn", icon: Wine },
  { name: "Blood Arena", icon: Swords, note: "PVP" },
  { name: "Weapon Shop", icon: Crosshair },
  { name: "Magic Shop", icon: FlaskConical },
  { name: "The Stable", icon: Rabbit },
  { name: "Catacombs", icon: Skull },
  { name: "The Coven", icon: Users },
  { name: "Mail", icon: Mail, note: "2" },
  { name: "Hall of Fame", icon: Trophy },
];

const embers = ["one", "two", "three", "four", "five", "six"];

export function GameMenu(): ReactElement {
  const [selected, setSelected] = useState("The Inn");
  const [menuOpen, setMenuOpen] = useState(false);
  const [effectsOn, setEffectsOn] = useState(true);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, []);

  const chooseLocation = (name: string) => {
    setSelected(name);
    setMenuOpen(false);
  };

  return (
    <main className={`menu-shell ${effectsOn ? "" : "effects-off"}`}>
      <button
        className="mobile-menu-toggle"
        type="button"
        aria-label={menuOpen ? "Close game menu" : "Open game menu"}
        aria-expanded={menuOpen}
        onClick={() => {
          setMenuOpen((open) => !open);
        }}
      >
        {menuOpen ? <X /> : <Menu />}
        <span>{menuOpen ? "Close" : "Menu"}</span>
      </button>

      {menuOpen && (
        <button
          className="menu-scrim"
          type="button"
          aria-label="Close game menu"
          onClick={() => {
            setMenuOpen(false);
          }}
        />
      )}

      <aside className={`game-menu ${menuOpen ? "is-open" : ""}`} aria-label="Game menu">
        <div className="menu-ambient" aria-hidden="true">
          {embers.map((ember) => (
            <span className={`menu-ember ember-${ember}`} key={ember} />
          ))}
        </div>

        <header className="menu-brand">
          <div className="brand-sigil">
            <img src={dawnLogoUrl} alt="" />
          </div>
          <div className="brand-copy">
            <span className="brand-kicker">The eternal night</span>
            <strong>DAWN PATH</strong>
          </div>
          <span className="brand-rune" aria-hidden="true">ᛉ</span>
        </header>

        <div className="gothic-divider" aria-hidden="true">
          <span />
          <i>◆</i>
          <span />
        </div>

        <section className="player-card" aria-label="Current character">
          <div className="player-portrait">
            <img src={playerPortraitUrl} alt="Lefos, Shadow Assassin" />
            <span className="player-level">3</span>
          </div>
          <div className="player-info">
            <span className="player-overline">Shadow Assassin</span>
            <strong>LEFOS</strong>
            <div className="player-currencies">
              <span><Coins />78</span>
              <span><Droplets />258</span>
            </div>
          </div>
          <Backpack className="player-backpack" aria-hidden="true" />
        </section>

        <div className="nav-heading">
          <span>Realm navigation</span>
          <span className="nav-heading-line" />
        </div>

        <nav className="realm-nav" aria-label="Realm destinations">
          {navigation.map(({ name, icon: Icon, note }) => (
            <button
              className={`realm-link ${selected === name ? "selected" : ""}`}
              type="button"
              key={name}
              aria-current={selected === name ? "page" : undefined}
              onClick={() => {
                chooseLocation(name);
              }}
            >
              <span className="link-ornament" aria-hidden="true" />
              <Icon className="link-icon" aria-hidden="true" />
              <span className="link-label">{name}</span>
              {note !== undefined && <span className={`link-note ${name === "Mail" ? "mail-note" : ""}`}>{note}</span>}
              <ChevronRight className="link-arrow" aria-hidden="true" />
            </button>
          ))}
        </nav>

        <footer className="menu-footer">
          <div className="realm-status">
            <span className="status-rune" aria-hidden="true"><Shield /></span>
            <div>
              <strong>Realm I</strong>
              <span><i /> Nightfall online</span>
            </div>
          </div>
          <button
            className="effects-toggle"
            type="button"
            aria-label={effectsOn ? "Disable menu effects" : "Enable menu effects"}
            aria-pressed={effectsOn}
            title={effectsOn ? "Disable menu effects" : "Enable menu effects"}
            onClick={() => {
              setEffectsOn((enabled) => !enabled);
            }}
          >
            {effectsOn ? <Sparkles /> : <Settings />}
          </button>
        </footer>
      </aside>

      <section className="world-scene" aria-label={selected}>
        <img className="world-art" src={innSceneUrl} alt="The candlelit gothic inn of Dawn Path" />
        <div className="world-shade" aria-hidden="true" />
        <div className="scene-heading">
          <span className="scene-eyebrow"><i /> Dawn Path <i /></span>
          <h1>{selected}</h1>
          <p>{selected === "The Inn" ? "A warm hearth. A darker bargain." : "Your path through the eternal night awaits."}</p>
        </div>
        <div className="scene-vignette" aria-hidden="true" />
      </section>
    </main>
  );
}
