// Resitory — Hero with animated 3-step demo
const { useState, useEffect, useRef } = React;

const Logomark = ({ size = 22 }) => (
  <span className="logomark" style={{ width: size, height: size }}>
    <svg width={size} height={size} viewBox="0 0 1473.1 1473.1" fill="currentColor">
      <path d="M915.78 0l557.3 0 0 503.83 -746.86 0c-122.31,0 -222.39,100.07 -222.39,222.39l0 746.86 -503.83 0 0 -557.3 915.78 -915.78zm186.02 730.51c205.05,0 371.28,166.23 371.28,371.28 0,205.05 -166.23,371.28 -371.28,371.28 -205.05,0 -371.28,-166.23 -371.28,-371.28 0,-205.05 166.23,-371.28 371.28,-371.28z"/>
    </svg>
  </span>
);

const Logo = ({ size = 22 }) => (
  <a href="#" className="logo" aria-label="Resitory">
    <Logomark size={size} />
    <span>Resitory</span>
  </a>
);

const Check = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <polyline points="20 6 9 17 4 12"></polyline>
  </svg>
);

const ArrowRight = ({ className }) => (
  <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12"></line>
    <polyline points="12 5 19 12 12 19"></polyline>
  </svg>
);

// ============================================================
// HEADER
// ============================================================
function Header({ theme, setTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const t = useLang();
  const lang = React.useContext(LangContext);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`site-header${scrolled ? ' scrolled' : ''}`}>
      <div className="container">
        <nav className="nav">
          <Logo />
          <ul className="nav-links">
            <li><a href="#features">{t('nav_features')}</a></li>
            <li><a href="#how">{t('nav_how')}</a></li>
            <li><a href="#voices">{t('nav_voices')}</a></li>
            <li><a href="#pricing">{t('nav_pricing')}</a></li>
          </ul>
          <div className="nav-cta">
            <LangToggle />
            <ThemeToggle theme={theme} setTheme={setTheme} />
            <a href="#" className="btn btn-ghost btn-sm">{t('nav_login')}</a>
            <a href="#cta" className="btn btn-primary btn-sm">{t('nav_cta')}</a>
          </div>
        </nav>
      </div>
    </header>
  );
}

function LangToggle() {
  const lang = React.useContext(LangContext);
  // Fire a custom event so App can update the tweak
  const set = (v) => window.dispatchEvent(new CustomEvent('resitory:setlang', { detail: v }));
  return (
    <div className="theme-toggle" role="group" aria-label="Language">
      <button
        className={lang === 'en' ? 'active' : ''}
        onClick={() => set('en')}
        title="English"
        style={{ width: 'auto', borderRadius: 'var(--r-pill)', padding: '0 10px', fontSize: 12, fontWeight: 600, letterSpacing: '0.02em' }}
      >Eng</button>
      <button
        className={lang === 'ms' ? 'active' : ''}
        onClick={() => set('ms')}
        title="Bahasa Malaysia"
        style={{ width: 'auto', borderRadius: 'var(--r-pill)', padding: '0 10px', fontSize: 12, fontWeight: 600, letterSpacing: '0.02em' }}
      >Malay</button>
    </div>
  );
}

function ThemeToggle({ theme, setTheme }) {
  return (
    <div className="theme-toggle" role="group" aria-label="Theme">
      <button
        className={theme === 'light' ? 'active' : ''}
        onClick={() => setTheme('light')}
        aria-label="Light mode"
        title="Light mode"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="4"></circle>
          <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/>
        </svg>
      </button>
      <button
        className={theme === 'dark' ? 'active' : ''}
        onClick={() => setTheme('dark')}
        aria-label="Dark mode"
        title="Dark mode"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
        </svg>
      </button>
    </div>
  );
}

// ============================================================
// HERO
// ============================================================
function Hero() {
  const t = useLang();
  return (
    <section className="hero">
      <div className="hero-glow" aria-hidden="true"></div>
      <div className="container hero-inner">
        <div>
          <span className="pill pill-accent">
            <span className="pill-dot"></span>
            {t('hero_pill')}
          </span>
          <h1 style={{ marginTop: 20 }}>
            {t('hero_h1_line1')}<br/>
            <span className="accent">{t('hero_h1_line2')}</span> {t('hero_h1_line3')}
          </h1>
          <p className="hero-sub">{t('hero_sub')}</p>
          <div className="hero-ctas">
            <a href="#cta" className="btn btn-primary btn-lg">{t('hero_cta_primary')} <ArrowRight /></a>
            <a href="#how" className="btn btn-outline btn-lg">
              <PlayIcon /> {t('hero_cta_secondary')}
            </a>
          </div>
          <div className="hero-trust">
            <div className="trust-item"><Check /> {t('hero_trust_1')}</div>
            <div className="trust-item"><Check /> {t('hero_trust_2')}</div>
            <div className="trust-item"><Check /> {t('hero_trust_3')}</div>
          </div>
        </div>
        <HeroDemo />
      </div>
    </section>
  );
}

function PlayIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
      <polygon points="6 4 20 12 6 20 6 4"/>
    </svg>
  );
}

// ============================================================
// HERO DEMO — 3 step animated flow
// ============================================================
function HeroDemo() {
  const [step, setStep] = useState(0);
  const [auto, setAuto] = useState(true);
  const [scanState, setScanState] = useState('idle');
  const timerRef = useRef(null);
  const t = useLang();

  // Auto-advance
  useEffect(() => {
    if (!auto) return;
    timerRef.current = setTimeout(() => {
      setStep(s => (s + 1) % 3);
    }, step === 0 ? 5200 : 5000);
    return () => clearTimeout(timerRef.current);
  }, [step, auto]);

  // Scene 1 inner timing: scan → flash → reveal extracted
  useEffect(() => {
    if (step !== 0) { setScanState('idle'); return; }
    setScanState('scanning');
    const t1 = setTimeout(() => setScanState('flashing'), 2000);
    const t2 = setTimeout(() => setScanState('done'), 2400);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [step]);

  const goTo = (n) => {
    setAuto(false);
    setStep(n);
  };

  return (
    <div className="hero-demo">
      <div className="demo-stage">
        {/* Rail */}
        <div className="demo-rail" aria-hidden="true">
          <div className="demo-rail-fill" style={{ width: `${(step + 1) * 33.33}%` }}></div>
        </div>

        {/* Scene 1: Snap */}
        <div className={`demo-scene scene-snap ${scanState} ${step === 0 ? 'active' : ''}`}>
          <div className="demo-card phone" style={{ padding: 8, background: 'var(--midnight)' }}>
            <div className="phone-screen">
              <div className="camera-view">
                <div className="receipt">
                  <div className="receipt-title">POPULAR BOOKSTORE</div>
                  <div className="receipt-line short" style={{ alignSelf: 'center' }}></div>
                  <div className="receipt-line full"></div>
                  <div className="receipt-line med"></div>
                  <div className="receipt-line full"></div>
                  <div className="receipt-line short"></div>
                  <div className="receipt-line med"></div>
                  <div className="receipt-line full"></div>
                  <div className="receipt-total">
                    <span>TOTAL</span><span>RM 285.00</span>
                  </div>
                </div>
                <div className="scan-frame"><i></i></div>
                {scanState === 'scanning' && <div className="scan-line"></div>}
                <div className="flash"></div>
              </div>
              <div className="snap-btn"></div>
            </div>
          </div>

          {scanState === 'done' && (
            <div className="demo-card ai-extract delay-1">
              <span className="pill pill-accent" style={{ display: 'inline-flex' }}>
                <Sparkle /> AI extracted
              </span>
              <div className="row"><span className="label">Merchant</span><span className="val">Popular Bookstore</span></div>
              <div className="row"><span className="label">Amount</span><span className="val">RM 285.00</span></div>
              <div className="row"><span className="label">Date</span><span className="val">Today</span></div>
            </div>
          )}
        </div>

        {/* Scene 2: Categorize */}
        <div className={`demo-scene scene-cat ${step === 1 ? 'active' : ''}`}>
          <div className="cat-board demo-card">
            <h4>Relief categories <span style={{ fontSize: 12, color: 'var(--ink-subtle)', fontWeight: 500 }}>YA 2026</span></h4>
            <div className="small">Auto-tracked against LHDN limits</div>

            <CategoryRow icon="education" name="Education" cur="RM 1,485" max="RM 7,000" pct={step === 1 ? 21 : 0} color="violet" />
            <CategoryRow icon="medical" name="Medical" cur="RM 450" max="RM 10,000" pct={step === 1 ? 5 : 0} color="lavender" />
            <CategoryRow icon="lifestyle" name="Lifestyle" cur="RM 2,500" max="RM 2,500" pct={step === 1 ? 100 : 0} color="dark" />
          </div>

          {step === 1 && (
            <div className="route-receipt delay-1" style={{ top: 30, left: -10 }}>
              <div className="route-receipt-name">Popular Bookstore</div>
              <div className="route-receipt-amount">RM 285</div>
              <span className="route-tag">→ Education</span>
            </div>
          )}
        </div>

        {/* Scene 3: Report */}
        <div className={`demo-scene scene-rep ${step === 2 ? 'active' : ''}`}>
          <div className="report demo-card" style={{ padding: 0 }}>
            <div className="report-header">
              <div>
                <h4>2026 Tax Report</h4>
                <div className="sub">YA 2026 · 47 receipts · 8 categories</div>
              </div>
              <div className="stamp">e-Filing Ready</div>
            </div>
            <div className="report-stats">
              <div className="stat">
                <div className="label">Total reliefs</div>
                <div className="val">RM <Counter to={12450} active={step === 2} /></div>
              </div>
              <div className="stat">
                <div className="label">Est. savings</div>
                <div className="val">RM <Counter to={2864} active={step === 2} /></div>
              </div>
              <div className="stat">
                <div className="label">Receipts</div>
                <div className="val"><Counter to={47} active={step === 2} /></div>
              </div>
            </div>
            <div className="report-body">
              <ReportBar name="Education" amt="RM 4,485" pct={step === 2 ? 64 : 0} cls="d1" />
              <ReportBar name="Medical" amt="RM 5,465" pct={step === 2 ? 55 : 0} cls="lav d2" />
              <ReportBar name="Lifestyle" amt="RM 2,500" pct={step === 2 ? 100 : 0} cls="dark d3" />
            </div>
            <div className="report-actions">
              <span className="file-pill primary"><FileIcon /> Export PDF</span>
              <span className="file-pill"><FileIcon /> Excel</span>
              <span className="file-pill"><MailIcon /> Send to accountant</span>
            </div>
          </div>
        </div>

        {/* Step indicator */}
        <div className="demo-steps">
          <button className={`demo-step${step === 0 ? ' active' : ''}`} onClick={() => goTo(0)}>
            <span className="demo-step-num">1</span> {t('demo_step_1')}
          </button>
          <button className={`demo-step${step === 1 ? ' active' : ''}`} onClick={() => goTo(1)}>
            <span className="demo-step-num">2</span> {t('demo_step_2')}
          </button>
          <button className={`demo-step${step === 2 ? ' active' : ''}`} onClick={() => goTo(2)}>
            <span className="demo-step-num">3</span> {t('demo_step_3')}
          </button>
        </div>
      </div>
    </div>
  );
}

function CategoryRow({ name, cur, max, pct, color }) {
  const bg = {
    violet: { bg: 'var(--violet-50)', fg: 'var(--violet)' },
    lavender: { bg: 'var(--lavender-soft)', fg: 'var(--violet-700)' },
    dark: { bg: 'var(--linen-deep)', fg: 'var(--midnight)' },
  }[color];
  const [displayPct, setDisplayPct] = useState(0);
  const timerRef = useRef(null);
  useEffect(() => {
    clearTimeout(timerRef.current);
    if (pct > 0) {
      timerRef.current = setTimeout(() => setDisplayPct(pct), 520);
    } else {
      setDisplayPct(0);
    }
    return () => clearTimeout(timerRef.current);
  }, [pct]);
  return (
    <div className="cat-row">
      <div className="cat-icon" style={{ background: bg.bg, color: bg.fg }}>
        <CatIcon name={name} />
      </div>
      <div className="cat-meta">
        <div className="cat-name">{name}</div>
        <div className="cat-amounts"><span>{cur}</span><span>of {max}</span></div>
        <div className="cat-bar">
          <div className="cat-fill" style={{ width: `${displayPct}%`, background: bg.fg }}></div>
        </div>
      </div>
    </div>
  );
}

function CatIcon({ name }) {
  if (name === 'Education') return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>;
  if (name === 'Medical') return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 5v14M5 12h14"/></svg>;
  return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 010 18M12 3a14 14 0 000 18"/></svg>;
}

function ReportBar({ name, amt, pct, cls }) {
  const [displayPct, setDisplayPct] = useState(0);
  const timerRef = useRef(null);
  useEffect(() => {
    clearTimeout(timerRef.current);
    if (pct > 0) {
      timerRef.current = setTimeout(() => setDisplayPct(pct), 520);
    } else {
      setDisplayPct(0);
    }
    return () => clearTimeout(timerRef.current);
  }, [pct]);
  return (
    <div>
      <div className="row-bar"><span className="name">{name}</span><span className="amt" style={{ whiteSpace: 'nowrap' }}>{amt}</span></div>
      <div className="bar"><i className={cls} style={{ width: `${displayPct}%` }}></i></div>
    </div>
  );
}

function Counter({ to, active, duration = 1000, startDelay = 520 }) {
  const [n, setN] = useState(0);
  const rafRef = useRef(null);
  const timerRef = useRef(null);

  useEffect(() => {
    // Cancel anything in flight
    clearTimeout(timerRef.current);
    cancelAnimationFrame(rafRef.current);

    if (!active) {
      setN(0); // reset immediately so it's clean for next entry
      return;
    }
    // Wait for scene fade-in to complete before counting
    timerRef.current = setTimeout(() => {
      const start = performance.now();
      const tick = (t) => {
        const p = Math.min(1, (t - start) / duration);
        const eased = 1 - Math.pow(1 - p, 3);
        setN(Math.round(to * eased));
        if (p < 1) rafRef.current = requestAnimationFrame(tick);
      };
      rafRef.current = requestAnimationFrame(tick);
    }, startDelay);

    return () => {
      clearTimeout(timerRef.current);
      cancelAnimationFrame(rafRef.current);
    };
  }, [active, to]);
  return <span>{n.toLocaleString()}</span>;
}

function Sparkle() {
  return <span className="sparkle"></span>;
}
function FileIcon() {
  return <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>;
}
function MailIcon() {
  return <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M22 6l-10 7L2 6"/></svg>;
}

Object.assign(window, { Header, Hero, Logo, Logomark, Check, ArrowRight, Sparkle, FileIcon, MailIcon, Counter });
