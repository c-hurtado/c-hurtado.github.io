const GOLD = '#d4af37';
const GOLD_DIM = '#8b6f2e';

// Intrinsic logo sizes (w, h) so the browser reserves space before the images load.
const LOGO_SIZES = {
  'dice-aias-logo.png': [240, 66], 'ign-logo.svg': [720, 217], 'navgtr-logo.png': [240, 50], 'nyx-awards-logo.png': [53, 80],
  'road-to-vr-logo.png': [272, 94], 'telly-awards-bronze.png': [317, 173], 'webby-awards-logo.png': [141, 80],
};

function AwardBadge({ org, category, logo, accent, muted, invert }) {
  return (
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 10,
      padding: '18px 16px', borderRadius: 8,
      background: 'rgba(0,0,0,0.35)',
      border: `1px solid ${muted ? 'rgba(212,175,55,0.15)' : 'rgba(212,175,55,0.25)'}`,
      opacity: muted ? 0.7 : 1,
    }}>
      <div style={{ height: 40, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {logo ? (
          <img src={logo} alt={`${org} logo`} width={LOGO_SIZES[logo.split('/').pop()]?.[0]} height={LOGO_SIZES[logo.split('/').pop()]?.[1]} loading="lazy" decoding="async" style={{
            height: '100%', maxWidth: 120, width: 'auto', objectFit: 'contain', display: 'block',
            filter: invert ? 'grayscale(1) invert(1) brightness(1.6)' : 'none',
          }} />
        ) : (
          <span style={{
            fontFamily: 'Space Grotesk', fontSize: 12, fontWeight: 700, letterSpacing: '0.04em',
            color: GOLD, border: `1px solid rgba(212,175,55,0.5)`, borderRadius: 4, padding: '4px 10px',
          }}>{org}</span>
        )}
      </div>
      <div>
        {logo && <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-dim)', letterSpacing: '0.04em', textTransform: 'uppercase', marginBottom: 3 }}>{org}</div>}
        <div style={{ fontSize: 12, lineHeight: 1.5, color: muted ? 'var(--text-dim)' : 'var(--text)' }}>
          {!muted && <span style={{ color: GOLD, marginRight: 4 }} aria-hidden="true">★</span>}
          {category}
        </div>
      </div>
    </div>
  );
}

function AwardsSection({ accentColor }) {
  const { accent, accent2 } = useAccent(accentColor);

  return (
    <section id="awards" data-screen-label="04 Awards" style={{ padding: '70px clamp(20px, 4vw, 56px) 56px', maxWidth: 1320, margin: '0 auto' }}>
      <Reveal><SectionCard corner1={GOLD} corner2={GOLD_DIM} style={{
        background: 'radial-gradient(ellipse at center, rgba(10,8,2,0.92) 0%, rgba(6,5,2,0.75) 55%, rgba(4,3,1,0.4) 100%)',
        border: '1px solid rgba(212,175,55,0.22)',
        boxShadow: '0 0 60px rgba(212,175,55,0.08), inset 0 1px 0 rgba(255,255,255,0.05)',
      }}>
        <div style={{ marginBottom: 48 }}>
          <SectionTag path="awards" accent={GOLD} />
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 12 }}>
            <div style={{ width: 3, height: 36, background: `linear-gradient(to bottom, ${GOLD}, ${GOLD_DIM})`, borderRadius: 2, boxShadow: `0 0 12px rgba(212,175,55,0.5)` }} />
            <h2 style={{ fontFamily: 'Space Grotesk', fontSize: 'clamp(28px, 4vw, 44px)', fontWeight: 700, letterSpacing: '-0.02em' }}>Awards & Recognition</h2>
          </div>
          <p style={{ color: 'var(--text-dim)', fontSize: 16, maxWidth: 600, marginLeft: 19 }}>
            Selected honors from Asgard's Wrath and Asgard's Wrath 2.
          </p>
        </div>

        {AWARDS_BY_GAME.map((group, gi) => (
          <React.Fragment key={group.game}>
            {gi > 0 && <GlowDivider color={GOLD} />}
            <div style={{ marginBottom: gi < AWARDS_BY_GAME.length - 1 ? 44 : 0 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 16 }}>
                <h3 style={{ fontFamily: 'Space Grotesk', fontSize: 17, fontWeight: 600, color: 'var(--text)' }}>{group.game}</h3>
                <span style={{ fontSize: 12, color: 'var(--text-dim)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>{group.year}</span>
              </div>
              <div className="awards-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(max(160px, calc((100% - 42px) / 4)), 1fr))', gap: 14 }}>
                {group.wins.map((award, i) => (
                  <AwardBadge key={i} {...award} accent={GOLD} />
                ))}
              </div>
            </div>
          </React.Fragment>
        ))}

        {AWARD_NOMINATIONS.length > 0 && (
          <>
            <GlowDivider color={GOLD} />
            <div style={{ marginTop: 44 }}>
              <h3 style={{ fontFamily: 'Space Grotesk', fontSize: 13, fontWeight: 600, color: 'var(--text-dim)', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: 16 }}>Nominations</h3>
              <div className="awards-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(max(160px, calc((100% - 42px) / 4)), 1fr))', gap: 14 }}>
                {AWARD_NOMINATIONS.map((award, i) => (
                  <AwardBadge key={i} {...award} accent={GOLD} muted />
                ))}
              </div>
            </div>
          </>
        )}
      </SectionCard></Reveal>
    </section>
  );
}

