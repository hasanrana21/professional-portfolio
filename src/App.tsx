import { useEffect, useRef, useState, type ReactNode, type MouseEvent } from "react";
import {
  profile, links, focus, skills, experience, projects,
  earlierProjects, solving, writing, education,
} from "./data";

type Theme = "dark" | "light";

function useTheme(): [Theme, () => void] {
  const [theme, setTheme] = useState<Theme>(() => {
    try {
      const saved = localStorage.getItem("theme");
      if (saved === "dark" || saved === "light") return saved;
    } catch { /* storage unavailable */ }
    return window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
  });
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem("theme", theme); } catch { /* ignore */ }
  }, [theme]);
  return [theme, () => setTheme((t) => (t === "dark" ? "light" : "dark"))];
}

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>(".reveal");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      }),
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}


const roles = ["Software Engineer (Frontend)", "Product-Focused Engineer", "Frontend Architect", "Turning Product Ideas into Digital Experiences"];
const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function useTyped(words: string[]) {
  const [text, setText] = useState(reduced() ? words[0] : "");
  useEffect(() => {
    if (reduced()) return;
    let w = 0, i = 0, del = false, t: number;
    const tick = () => {
      const word = words[w];
      i += del ? -1 : 1;
      setText(word.slice(0, i));
      let wait = del ? 35 : 75;
      if (!del && i === word.length) { del = true; wait = 1400; }
      else if (del && i === 0) { del = false; w = (w + 1) % words.length; wait = 300; }
      t = window.setTimeout(tick, wait);
    };
    t = window.setTimeout(tick, 400);
    return () => clearTimeout(t);
  }, [words]);
  return text;
}

function useGlobalFx() {
  useEffect(() => {
    const root = document.documentElement;
    const onMove = (e: PointerEvent) => {
      root.style.setProperty("--px", e.clientX + "px");
      root.style.setProperty("--py", e.clientY + "px");
      const card = (e.target as HTMLElement).closest<HTMLElement>(".card");
      if (card) {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", e.clientX - r.left + "px");
        card.style.setProperty("--my", e.clientY - r.top + "px");
      }
    };
    const onScroll = () => {
      const max = root.scrollHeight - window.innerHeight;
      root.style.setProperty("--p", String(max > 0 ? window.scrollY / max : 0));
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => { window.removeEventListener("pointermove", onMove); window.removeEventListener("scroll", onScroll); };
  }, []);
}

function Counter({ to, suffix = "", decimals = 0 }: { to: number; suffix?: string; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current!;
    const show = (v: number) => { el.textContent = v.toFixed(decimals) + suffix; };
    if (reduced() || !("IntersectionObserver" in window)) { show(to); return; }
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const step = (t: number) => {
        const p = Math.min((t - t0) / 1500, 1);
        show(to * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
    io.observe(el);
    return () => io.disconnect();
  }, [to, suffix, decimals]);
  return <span ref={ref}>0{suffix}</span>;
}

function PhotoStage() {
  const ref = useRef<HTMLDivElement>(null);
  const move = (e: MouseEvent) => {
    const el = ref.current; if (!el || reduced()) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty("--ry", `${x * 14}deg`);
    el.style.setProperty("--rx", `${-y * 14}deg`);
  };
  const leave = () => { ref.current?.style.setProperty("--rx", "0deg"); ref.current?.style.setProperty("--ry", "0deg"); };
  return (
    <div className="stage" onMouseMove={move} onMouseLeave={leave}>
      <div className="ring" />
      <div className="tilt" ref={ref}>
        <div className="photo">
          <img src="/hasan.jpg" width={640} height={800} alt="Portrait of Hasan Rana at his workstation" />
        </div>
        <div className="plate"><strong>Hasan Rana</strong><span>Software Engineer (Frontend) · 4.5+ yrs</span></div>
        <span className="float f1">⚛ React</span>
        <span className="float f2">Vue</span>
        <span className="float f3">TypeScript</span>
        <span className="float f4">JavaScript</span>
        <span className="float f5">C++</span>
        <span className="float f6">DSA</span>
      </div>
    </div>
  );
}

function useLive() {
  const [v, setV] = useState<Record<string, string[]>>({});
  useEffect(() => {
    fetch("https://codeforces.com/api/user.info?handles=hasanrana_21")
      .then((r) => r.json())
      .then((d) => { const u = d?.result?.[0]; if (u) setV((p) => ({ ...p, Codeforces: [String(u.rating ?? "—"), String(u.maxRating ?? "—"), String(u.rank ?? "—")] })); })
      .catch(() => {});
    fetch("/api/stats")
      .then((r) => r.json())
      .then((d) => { const l = d?.leetcode; if (l) setV((p) => ({ ...p, LeetCode: [String(l.solved ?? "—"), l.rating ? String(l.rating) : "—", l.streak != null ? `${l.streak} days` : "—"] })); })
      .catch(() => {});
  }, []);
  return v;
}

function SolveCard({ s, live }: { s: (typeof solving)[number]; live: string[] | null }) {
  const tiles = s.stats.map(([label, val], i) => [label, live?.[i] ?? val] as const).filter(([, v]) => s.live || v);
  return (
    <Ext href={s.href} className="card tile reveal">
      <div className="tile-top"><h3>{s.name}</h3><span className="mono muted">{live && <b className="livedot" />}{s.handle}</span></div>
      {tiles.length > 0 && (
        <dl className="kpis" style={{ gridTemplateColumns: `repeat(${tiles.length},1fr)` }}>
          {tiles.map(([label, val]) => (<div key={label}><dd>{val ?? "—"}</dd><dt>{label}</dt></div>))}
        </dl>
      )}
      <span className="link">View profile ↗</span>
    </Ext>
  );
}

function Mockup({ v, url, image, remote, name }: { v: "fin" | "re" | "ngo"; url: string; image?: string; remote?: string; name: string }) {
  const W = "#fff";
  const srcs = [image, remote].filter(Boolean) as string[];
  const [i, setI] = useState(0);
  if (i < srcs.length) {
    return (
      <div className={`mock shot ${v}`}>
        <div className="bar"><i /><i /><i /><span>{url}</span></div>
        <img src={srcs[i]} alt={`${name} website preview`} loading="lazy" onError={() => setI(i + 1)} />
      </div>
    );
  }
  return (
    <div className={`mock ${v}`} aria-hidden="true">
      <div className="bar"><i /><i /><i /><span>{url}</span></div>
      <svg viewBox="0 0 320 170">
        {v === "fin" && <>
          <rect x="16" y="14" width="132" height="66" rx="10" fill={W} fillOpacity=".16" />
          <rect x="28" y="26" width="56" height="7" rx="3" fill={W} fillOpacity=".55" />
          <rect x="28" y="40" width="92" height="17" rx="4" fill={W} fillOpacity=".92" />
          <rect x="28" y="64" width="48" height="6" rx="3" fill={W} fillOpacity=".4" />
          <rect x="160" y="14" width="144" height="66" rx="10" fill={W} fillOpacity=".16" />
          {[0, 1, 2].map((i) => (<g key={i}><rect x="172" y={26 + i * 18} width="120" height="8" rx="4" fill={W} fillOpacity=".2" /><rect x="172" y={26 + i * 18} width={[96, 70, 48][i]} height="8" rx="4" fill={W} fillOpacity=".85" /></g>))}
          <path d="M16 158 L60 134 L104 144 L152 112 L202 120 L252 88 L304 66 L304 164 L16 164Z" fill={W} fillOpacity=".14" />
          <path d="M16 158 L60 134 L104 144 L152 112 L202 120 L252 88 L304 66" fill="none" stroke={W} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </>}
        {v === "re" && <>
          {[0, 1, 2, 3].map((i) => (<g key={i}><rect x={16 + i * 75} y="14" width="68" height="64" rx="9" fill={W} fillOpacity=".16" /><rect x={16 + i * 75} y="14" width="68" height="34" rx="9" fill={W} fillOpacity=".24" /><rect x={24 + i * 75} y="56" width="40" height="6" rx="3" fill={W} fillOpacity=".85" /><rect x={24 + i * 75} y="67" width="26" height="5" rx="2.5" fill={W} fillOpacity=".45" /></g>))}
          <rect x="16" y="90" width="288" height="68" rx="10" fill={W} fillOpacity=".14" />
          <path d="M30 140 Q80 100 130 126 T230 108 T292 120" fill="none" stroke={W} strokeOpacity=".5" strokeWidth="2" strokeDasharray="4 4" />
          {[[70, 112], [150, 128], [226, 108], [270, 122]].map(([x, y], i) => (<g key={i}><circle cx={x} cy={y} r="9" fill={W} fillOpacity=".95" /><circle cx={x} cy={y} r="3.5" fill="#1e3a8a" /></g>))}
        </>}
        {v === "ngo" && <>
          <rect x="16" y="14" width="170" height="144" rx="10" fill={W} fillOpacity=".14" />
          {[40, 64, 52, 86, 70, 104].map((h, i) => (<rect key={i} x={30 + i * 26} y={140 - h} width="16" height={h} rx="4" fill={W} fillOpacity={i === 5 ? 0.95 : 0.6} />))}
          <rect x="198" y="14" width="106" height="62" rx="10" fill={W} fillOpacity=".16" />
          <circle cx="251" cy="45" r="19" fill="none" stroke={W} strokeOpacity=".25" strokeWidth="8" />
          <circle cx="251" cy="45" r="19" fill="none" stroke={W} strokeWidth="8" strokeDasharray="78 120" strokeLinecap="round" transform="rotate(-90 251 45)" />
          {[0, 1, 2].map((i) => (<g key={i}><rect x="198" y={88 + i * 24} width="106" height="18" rx="6" fill={W} fillOpacity=".16" /><rect x="206" y={94 + i * 24} width={[54, 38, 66][i]} height="6" rx="3" fill={W} fillOpacity=".7" /></g>))}
        </>}
      </svg>
    </div>
  );
}

const Section = ({ id, title, kicker, children }: { id: string; title: string; kicker: string; children: ReactNode }) => (
  <section id={id} className="section">
    <div className="wrap">
      <p className="kicker reveal">{kicker}</p>
      <h2 className="reveal">{title}</h2>
      {children}
    </div>
  </section>
);

const Ext = ({ href, children, className }: { href: string; children: ReactNode; className?: string }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className={className}>{children}</a>
);

export default function App() {
  const [theme, toggle] = useTheme();
  useReveal();
  useGlobalFx();
  const typed = useTyped(roles);
  const live = useLive();
  const nav = ["about", "experience", "skills", "projects", "problem-solving", "contact"];

  return (
    <>
      <div className="progress" aria-hidden="true" /><div className="spot" aria-hidden="true" />
      <a className="skip" href="#main">Skip to content</a>
      <header className="nav">
        <div className="wrap nav-in">
          <a href="#top" className="logo" aria-label="Hasan Rana home">hasan<span>.dev</span></a>
          <nav aria-label="Primary" className="nav-links">
            {nav.map((n) => <a key={n} href={`#${n}`}>{n.replace("-", " ")}</a>)}
          </nav>
          <a className="btn nav-btn" href={profile.resume} target="_blank" rel="noopener noreferrer">Résumé</a>
          <button className="icon-btn" onClick={toggle} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}>
            {theme === "dark" ? "☀" : "☾"}
          </button>
        </div>
      </header>

      <main id="main">
        <section id="top" className="hero">
          <div className="wrap hero-grid">
            <div>
              <p className="status"><i /> Open to On-site, Remote &amp; International Opportunities</p>
              <h1>Hi, I'm <span className="grad">{profile.name}</span>.</h1>
              <p className="typed" aria-label={roles.join(", ")}><span aria-hidden="true">{typed}</span><b className="caret" aria-hidden="true" /></p>
              <p className="lead">{profile.summary}</p>
              <div className="cta">
                <a className="btn primary" href="#contact">Get in touch</a>
                <a className="btn" href="#projects">View work</a>
                <a className="btn" href={profile.resume} target="_blank" rel="noopener noreferrer">Download résumé</a>
                <Ext className="btn ghost" href={links.github}>GitHub</Ext>
                <Ext className="btn ghost" href={links.linkedin}>LinkedIn</Ext>
              </div>
            </div>
            <PhotoStage />
          </div>
          <div className="wrap stats">
            <div><strong><Counter to={4.5} decimals={1} suffix="+" /></strong><span>Years experience</span></div>
            <div><strong><Counter to={3} /></strong><span>Companies</span></div>
            <div><strong><Counter to={3} /></strong><span>Live products</span></div>
            <div><strong><Counter to={3} /></strong><span>Domains</span></div>
          </div>
        </section>

        <Section id="about" kicker="About" title="How I think about software">
          <div className="grid-4 principles">
            {focus.map((f) => (
              <article key={f.n} className="card principle reveal">
                <span className="num mono">{f.n}</span>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </article>
            ))}
          </div>
        </Section>

        <Section id="experience" kicker="Experience" title="Where I've worked">
          <ol className="timeline">
            {experience.map((e) => (
              <li key={e.company} className="reveal">
                <div className="when mono">{e.period}</div>
                <div className="card">
                  <h3>{e.role}</h3>
                  <p className="muted">{e.company} · {e.place}</p>
                  <ul className="bullets">{e.points.map((p) => <li key={p}>{p}</li>)}</ul>
                </div>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="skills" kicker="Skills" title="Tools I use day to day">
          <div className="skills">
            {skills.map((g) => (
              <div key={g.group} className="reveal">
                <h3 className="mono">{g.group}</h3>
                <ul className="chips">{g.items.map((i) => <li key={i}>{i}</li>)}</ul>
              </div>
            ))}
          </div>
        </Section>

        <Section id="projects" kicker="Work" title="Products I've helped build">
          <div className="grid-3">
            {projects.map((p) => (
              <article key={p.name} className="card project reveal">
                <Mockup v={p.variant} image={p.image} remote={`https://s.wordpress.com/mshots/v1/${encodeURIComponent(p.href)}?w=1200&h=750`} name={p.name} url={p.href.replace("https://", "").replace(/\/$/, "")} />
                <p className="mono muted">{p.kind}</p>
                <h3>{p.name}</h3>
                <p>{p.text}</p>
                <ul className="chips small">{p.stack.map((s) => <li key={s}>{s}</li>)}</ul>
                <Ext href={p.href} className="link">Visit live site ↗</Ext>
              </article>
            ))}
          </div>
          <h3 className="sub reveal">Earlier personal projects</h3>
          <div className="grid-3">
            {earlierProjects.map((p) => (
              <article key={p.name} className="card reveal">
                <h3>{p.name}</h3>
                <p>{p.text}</p>
              </article>
            ))}
          </div>
        </Section>

        <Section id="problem-solving" kicker="Fundamentals" title="Problem solving &amp; writing">
          <div className="grid-3">
            {solving.map((s) => <SolveCard key={s.name} s={s} live={live[s.name] ?? null} />)}
          </div>
          <h3 className="sub reveal">Writing on Medium</h3>
          <ul className="list reveal">
            {writing.map((w) => (<li key={w.href}><Ext href={w.href}>{w.title} ↗</Ext></li>))}
          </ul>
          <h3 className="sub reveal">Education &amp; certificates</h3>
          <div className="grid-3">
            {education.map((e) => (
              <article key={e.title} className="card reveal">
                <h3>{e.title}</h3>
                <p className="muted">{e.org} · {e.note}</p>
                {e.tags && <ul className="chips small">{e.tags.map((t) => <li key={t}>{t}</li>)}</ul>}
                {e.href && <Ext href={e.href} className="link">View certificate ↗</Ext>}
              </article>
            ))}
          </div>
        </Section>

        <Section id="contact" kicker="Contact" title="Let's build something good">
          <div className="card contact reveal">
            <p>I'm looking for software engineering roles (remote, hybrid or onsite) where I can own product features end to end. The fastest way to reach me is email.</p>
            <div className="cta">
              <a className="btn primary" href={links.email}>{profile.email}</a>
              <Ext className="btn" href={links.linkedin}>LinkedIn</Ext>
              <Ext className="btn" href={links.github}>GitHub</Ext>
              <Ext className="btn" href={links.medium}>Medium</Ext>
            </div>
          </div>
        </Section>
      </main>

      <footer className="footer">
        <div className="wrap">© {new Date().getFullYear()} {profile.name} · {profile.location}</div>
      </footer>
    </>
  );
}
