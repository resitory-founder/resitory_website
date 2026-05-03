// Resitory — Features explorer + Social proof + Pricing + CTA + Footer
const { useState: useS2, useEffect: useE2 } = React;

// ============================================================
// FEATURES — tabbed explorer
// ============================================================
const getFeatures = (t) => [
  {
    eyebrow: t('feat_1_eyebrow'),
    title: t('feat_1_title'),
    body: t('feat_1_body'),
    bullets: [t('feat_1_b1'), t('feat_1_b2'), t('feat_1_b3')],
    visual: 'scan',
    tab: t('feat_1_tab'),
  },
  {
    eyebrow: t('feat_2_eyebrow'),
    title: t('feat_2_title'),
    body: t('feat_2_body'),
    bullets: [t('feat_2_b1'), t('feat_2_b2'), t('feat_2_b3')],
    visual: 'cat',
    tab: t('feat_2_tab'),
  },
  {
    eyebrow: t('feat_3_eyebrow'),
    title: t('feat_3_title'),
    body: t('feat_3_body'),
    bullets: [t('feat_3_b1'), t('feat_3_b2'), t('feat_3_b3')],
    visual: 'report',
    tab: t('feat_3_tab'),
  },
  {
    eyebrow: t('feat_4_eyebrow'),
    title: t('feat_4_title'),
    body: t('feat_4_body'),
    bullets: [t('feat_4_b1'), t('feat_4_b2'), t('feat_4_b3')],
    visual: 'streak',
    tab: t('feat_4_tab'),
  },
];

function Features() {
  const [active, setActive] = useS2(0);
  const t = useLang();
  const FEATURES = getFeatures(t);
  const f = FEATURES[active];

  return (
    <section className="features" id="features">
      <div className="container">
        <div className="section-head">
          <span className="section-eyebrow">{t('feat_eyebrow')}</span>
          <h2>{t('feat_h2')}</h2>
          <p>{t('feat_sub')}</p>
        </div>

        <div className="features-tabs" role="tablist">
          {FEATURES.map((feat, i) => (
            <button
              key={i}
              role="tab"
              aria-selected={i === active}
              className={`feature-tab${i === active ? ' active' : ''}`}
              onClick={() => setActive(i)}
            >
              <span className="feature-tab-num">0{i + 1}</span>
              {feat.tab}
            </button>
          ))}
        </div>

        <div className="feature-stage">
          <div className="feature-panel" key={active}>
            <div className="feature-eyebrow">{f.eyebrow}</div>
            <h3>{f.title}</h3>
            <p>{f.body}</p>
            <ul className="feature-bullets">
              {f.bullets.map((b, i) => (
                <li key={i}><Check /> {b}</li>
              ))}
            </ul>
          </div>
          <div className="feature-visual" key={'v' + active}>
            <FeatureVisual which={f.visual} />
          </div>
        </div>
      </div>
    </section>
  );
}

function FeatureVisual({ which }) {
  if (which === 'scan') {
    return (
      <div className="fv-scan">
        <div className="receipt-card">
          <div className="merchant">Starbucks KLCC</div>
          <div className="meta">04 May 2026 · 14:32</div>
          <div className="item-row"><span>Iced Latte (Grande)</span><span>RM 16.00</span></div>
          <div className="item-row"><span>Butter Croissant</span><span>RM 8.50</span></div>
          <div className="item-row"><span>SST 6%</span><span>RM 1.47</span></div>
          <div className="total"><span>TOTAL</span><span>RM 25.97</span></div>
        </div>
        <div className="ai-overlay">
          <div className="pill pill-accent" style={{ marginBottom: 10 }}><Sparkle /> Auto-detected</div>
          <div style={{ fontSize: 12, color: 'var(--ink-subtle)' }}>Category</div>
          <div style={{ fontWeight: 600, fontSize: 14, marginTop: 2 }}>Food &amp; Beverage</div>
          <div style={{ fontSize: 11, color: 'var(--ink-subtle)', marginTop: 8 }}>Not eligible for relief</div>
        </div>
      </div>
    );
  }
  if (which === 'cat') {
    return (
      <div className="fv-cat">
        <div className="cat-pill-card">
          <div className="icon" style={{ background: 'var(--violet-50)', color: 'var(--violet)' }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>
          </div>
          <div className="body">
            <div className="name">Education</div>
            <div className="progress-text"><span>RM 1,485</span><span>of RM 7,000</span></div>
            <div className="bar"><i style={{ width: '21%' }}></i></div>
          </div>
        </div>
        <div className="cat-pill-card">
          <div className="icon" style={{ background: 'var(--lavender-soft)', color: 'var(--violet-700)' }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 5v14M5 12h14"/></svg>
          </div>
          <div className="body">
            <div className="name">Medical</div>
            <div className="progress-text"><span>RM 450</span><span>of RM 10,000</span></div>
            <div className="bar"><i className="lav" style={{ width: '5%' }}></i></div>
          </div>
        </div>
        <div className="cat-pill-card">
          <div className="icon" style={{ background: 'var(--linen-deep)', color: 'var(--midnight)' }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="6" width="18" height="14" rx="2"/><path d="M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2"/></svg>
          </div>
          <div className="body">
            <div className="name">Lifestyle</div>
            <div className="progress-text"><span>RM 2,500</span><span>of RM 2,500 · maxed</span></div>
            <div className="bar"><i className="dark" style={{ width: '100%' }}></i></div>
          </div>
        </div>
        <div className="cat-pill-card">
          <div className="icon" style={{ background: 'var(--linen)', color: 'var(--ink-muted)' }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
          </div>
          <div className="body">
            <div className="name">Parental support</div>
            <div className="progress-text"><span>RM 0</span><span>of RM 9,000</span></div>
            <div className="bar"><i style={{ width: '0%' }}></i></div>
          </div>
        </div>
      </div>
    );
  }
  if (which === 'report') {
    return (
      <div className="fv-report">
        <div className="head">
          <div>
            <div className="title">2026 Tax Report</div>
            <div style={{ fontSize: 12, color: 'var(--ink-subtle)' }}>Generated · 04 May 2026</div>
          </div>
          <span className="badge">e-Filing Ready</span>
        </div>
        <div className="body">
          <div className="stat-row"><span>Receipts captured</span><span className="v">47</span></div>
          <div className="stat-row"><span>Categories used</span><span className="v">8</span></div>
          <div className="stat-row"><span>SST tracked</span><span className="v">RM 287.40</span></div>
          <div className="total-row"><span>Total reliefs claimed</span><span className="v">RM 12,450</span></div>
        </div>
        <div className="actions">
          <button className="btn btn-primary btn-sm" style={{ padding: '8px 14px' }}><FileIcon /> PDF</button>
          <button className="btn btn-outline btn-sm" style={{ padding: '8px 14px' }}><FileIcon /> Excel</button>
          <button className="btn btn-outline btn-sm" style={{ padding: '8px 14px' }}><MailIcon /> Email</button>
        </div>
      </div>
    );
  }
  // streak
  const t = useLang();
  return (
    <div className="fv-streak">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <div className="num">12</div>
          <div className="label">{t('feat_streak_label')}</div>
        </div>
        <span className="pill pill-accent"><Sparkle /> {t('feat_streak_pill')}</span>
      </div>
      <div className="week">
        {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => (
          <div key={i} className={`day${i < 5 ? ' done' : ''}`}>{d}</div>
        ))}
      </div>
      <div className="quote">{t('feat_streak_quote')}</div>
    </div>
  );
}

// ============================================================
// SOCIAL PROOF
// ============================================================
const TESTIMONIALS = [
  { name: 'Nur Izzati', handle: '@nurizzati_', quote: 'Finally an app that faham Malaysian tax. Now I max out Lifestyle relief every year, no more lupa.', tone: 'normal' },
  { name: 'Kevin Wong', handle: '@kevwong88', quote: 'The streak feature is lowkey addictive. Makes me actually want to track receipts. 30 days and counting.', tone: 'violet', tall: true },
  { name: 'Aisha Rahman', handle: '@aishar', quote: 'My tax agent was impressed with the year-end report. So organised. Saved me on consultation fees.', tone: 'linen' },
  { name: 'Daniel Khoo', handle: '@dkhoo_my', quote: 'As someone who memang malas track expenses, this is a game changer. Snap and forget.', tone: 'normal' },
  { name: 'Farah Aminah', handle: '@farah_a', quote: 'No more last-minute cari receipt before tax season. Semua dalam phone je.', tone: 'normal' },
  { name: 'Ahmad Hafiz', handle: '@hafizdev', quote: 'Snap je receipt, dia auto categorise. Confirm dapat max relief this year.', tone: 'linen' },
];

function Social() {
  const t = useLang();
  return (
    <section className="social" id="voices">
      <div className="container">
        <div className="section-head">
          <span className="section-eyebrow">{t('social_eyebrow')}</span>
          <h2>{t('social_h2')}</h2>
          <p>{t('social_sub')}</p>
        </div>
        <div className="social-grid">
          {TESTIMONIALS.map((t, i) => (
            <SocialCard key={i} {...t} />
          ))}
        </div>
      </div>
    </section>
  );
}

function SocialCard({ name, handle, quote, tone, tall }) {
  const cls = `social-card${tall ? ' tall' : ''}${tone === 'violet' ? ' violet' : ''}${tone === 'linen' ? ' linen' : ''}`;
  const initials = name.split(' ').map(s => s[0]).join('').slice(0, 2);
  const avatarBg = tone === 'violet' ? 'rgba(255,255,255,0.2)' : 'var(--violet-50)';
  const avatarFg = tone === 'violet' ? 'white' : 'var(--violet)';
  return (
    <div className={cls}>
      <div className="quote">"{quote}"</div>
      <div className="social-author">
        <div className="avatar" style={{ background: avatarBg, color: avatarFg }}>{initials}</div>
        <div>
          <div className="name">{name}</div>
          <div className="handle">{handle}</div>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// PRICING
// ============================================================
function Pricing() {
  const [yearly, setYearly] = useS2(true);
  const t = useLang();
  const monthlyRef = React.useRef(null);
  const yearlyRef = React.useRef(null);
  const [ind, setInd] = useS2({ left: 4, width: 0 });

  const measure = React.useCallback(() => {
    const btn = yearly ? yearlyRef.current : monthlyRef.current;
    if (!btn) return;
    setInd({ left: btn.offsetLeft, width: btn.offsetWidth });
  }, [yearly]);

  useE2(() => {
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [measure]);

  return (
    <section className="pricing" id="pricing">
      <div className="container">
        <div className="section-head">
          <span className="section-eyebrow">{t('pricing_eyebrow')}</span>
          <h2>{t('pricing_h2')}</h2>
          <p>{t('pricing_sub')}</p>
        </div>

        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <div className="pricing-toggle">
            <div
              className="indicator"
              style={{
                width: ind.width ? `${ind.width}px` : 0,
                transform: `translateX(${ind.left - 4}px)`,
              }}
            ></div>
            <button ref={monthlyRef} className={!yearly ? 'active' : ''} onClick={() => setYearly(false)}>{t('pricing_monthly')}</button>
            <button ref={yearlyRef} className={yearly ? 'active' : ''} onClick={() => setYearly(true)}>
              {t('pricing_yearly')} <span className="pricing-save">{t('pricing_save')}</span>
            </button>
          </div>
        </div>

        <div className="pricing-grid">
          <div className="price-card">
            <div className="price-header">
              <span className="price-tier-badge">{t('plan_free_badge')}</span>
              <div className="price-name">{t('plan_free_name')}</div>
              <div className="price-tag">{t('plan_free_tag')}</div>
            </div>
            <div className="price-amount-row">
              <span className="price-amt">RM 0</span>
              <span className="price-cents">{t('plan_free_forever')}</span>
            </div>
            <ul className="price-features">
              <li><Check /> {t('plan_free_f1')}</li>
              <li><Check /> {t('plan_free_f2')}</li>
              <li><Check /> {t('plan_free_f3')}</li>
              <li><Check /> {t('plan_free_f4')}</li>
            </ul>
            <a href="#cta" className="btn btn-outline">{t('plan_free_cta')}</a>
          </div>

          <div className="price-card featured">
            <div className="price-header">
              <span className="price-tier-badge">{t('plan_pro_badge')}</span>
              <div className="price-name">{t('plan_pro_name')}</div>
              <div className="price-tag">{t('plan_pro_tag')}</div>
            </div>
            <div className="price-amount-row">
              <span className="price-amt">RM {yearly ? '15' : '19'}</span>
              <span className="price-cents">{t('plan_pro_month')}{yearly ? t('plan_pro_billed') : ''}</span>
            </div>
            <ul className="price-features">
              <li><Check /> <strong>{t('plan_pro_f1')}</strong></li>
              <li><Check /> {t('plan_pro_f2')}</li>
              <li><Check /> {t('plan_pro_f3')}</li>
              <li><Check /> {t('plan_pro_f4')}</li>
              <li><Check /> {t('plan_pro_f5')}</li>
            </ul>
            <a href="#cta" className="btn btn-outline">{t('plan_pro_cta')}</a>
          </div>
        </div>
      </div>
    </section>
  );
}

// ============================================================
// FINAL CTA
// ============================================================
function CTA() {
  const t = useLang();
  return (
    <section className="cta" id="cta">
      <div className="container">
        <div className="cta-card">
          <h2>{t('cta_h2_1')} <span className="accent">{t('cta_h2_accent')}</span>{t('cta_h2_2')}</h2>
          <p>{t('cta_sub')}</p>
          <div className="ctas">
            <a href="#" className="btn btn-primary btn-lg">{t('cta_primary')} <ArrowRight /></a>
            <a href="#" className="btn btn-outline btn-lg">{t('cta_secondary')}</a>
          </div>
          <div className="cta-meta">
            <span>{t('cta_trust_1')}</span>
            <span>{t('cta_trust_2')}</span>
            <span>{t('cta_trust_3')}</span>
          </div>
        </div>
      </div>
    </section>
  );
}

// ============================================================
// FOOTER
// ============================================================
function Footer() {
  const t = useLang();
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand footer-col">
            <Logo size={24} />
            <p>{t('footer_tagline')}</p>
          </div>
          <div className="footer-col">
            <h4>{t('footer_product')}</h4>
            <ul>
              <li><a href="#features">{t('footer_f1')}</a></li>
              <li><a href="#how">{t('footer_f2')}</a></li>
              <li><a href="#pricing">{t('footer_f3')}</a></li>
              <li><a href="#">{t('footer_f4')}</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>{t('footer_support')}</h4>
            <ul>
              <li><a href="#">{t('footer_s1')}</a></li>
              <li><a href="#">{t('footer_s2')}</a></li>
              <li><a href="#">{t('footer_s3')}</a></li>
              <li><a href="#">{t('footer_s4')}</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>{t('footer_legal')}</h4>
            <ul>
              <li><a href="#">{t('footer_l1')}</a></li>
              <li><a href="#">{t('footer_l2')}</a></li>
              <li><a href="#">{t('footer_l3')}</a></li>
              <li><a href="#">{t('footer_l4')}</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>{t('footer_copy')}</span>
          <span>resitory.com · hello@resitory.ai</span>
        </div>
      </div>
    </footer>
  );
}

Object.assign(window, { Features, Social, Pricing, CTA, Footer });
