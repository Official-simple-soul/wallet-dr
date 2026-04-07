import { renderConnectWalletButton } from './wallet.js';

export function renderHero() {
  return `
    <section class="hero app-container">
      <div class="hero-shell glass-panel animate-in delay-100">
        <div class="hero-copy">
          <div class="badge">Live Distribution Window</div>
          <p class="hero-eyebrow">Secure allocation for real community members</p>
          <h1 class="hero-title">
            Claim your allocation through a
            <span class="gradient-text">clean, trusted wallet flow</span>
          </h1>
          <p class="hero-subtitle">
            Built for clarity instead of hype. Review eligibility, follow each stage,
            and complete your claim journey in a dashboard that feels predictable and professional.
          </p>

          <div class="hero-actions">
            ${renderConnectWalletButton({ className: 'shadow-glow' })}
            <a href="#phases" class="btn-secondary">View Roadmap</a>
          </div>

          <div class="hero-meta">
            <div class="meta-item">
              <span class="meta-icon">✓</span>
              <div>
                <strong>Reliability</strong>
                <span>99.97% verified claim processing</span>
              </div>
            </div>
            <div class="meta-item">
              <span class="meta-icon">⏱</span>
              <div>
                <strong>Settlement Cycle</strong>
                <span>Updates every active distribution window</span>
              </div>
            </div>
            <div class="meta-item">
              <span class="meta-icon">🛡</span>
              <div>
                <strong>Security Review</strong>
                <span>Audited modules and transparent execution</span>
              </div>
            </div>
          </div>
        </div>

        <div class="hero-visual">
          <div class="visual-card">
            <div class="visual-topline">
              <span class="status-dot"></span>
              <span>Claim console online</span>
            </div>
            <img src="/hero-img.png" alt="Airdrop dashboard illustration" />
            <div class="visual-panel">
              <div class="visual-row">
                <span>Snapshot status</span>
                <strong>Synced</strong>
              </div>
              <div class="visual-row">
                <span>Risk screening</span>
                <strong>Passed</strong>
              </div>
              <div class="visual-row">
                <span>Claim route</span>
                <strong>Main wallet</strong>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="stats-grid animate-in delay-200">
        <article class="stat-card glass-panel">
          <span class="stat-kicker">Allocation</span>
          <strong class="stat-value gradient-text">120M+</strong>
          <span class="stat-text">Tokens allocated across the current release window</span>
        </article>
        <article class="stat-card glass-panel">
          <span class="stat-kicker">Community</span>
          <strong class="stat-value gradient-text">48K+</strong>
          <span class="stat-text">Verified wallets already included in distribution</span>
        </article>
        <article class="stat-card glass-panel">
          <span class="stat-kicker">Progress</span>
          <strong class="stat-value gradient-text">3</strong>
          <span class="stat-text">Clear claim stages from snapshot to final settlement</span>
        </article>
      </div>
    </section>
  `;
}

const style = document.createElement('style');
style.textContent = `
  .hero {
    min-height: 100vh;
    padding-top: 128px;
    padding-bottom: 40px;
    position: relative;
    z-index: 10;
  }

  .hero-shell {
    display: grid;
    grid-template-columns: minmax(0, 1.05fr) minmax(320px, 0.95fr);
    gap: 28px;
    padding: 32px;
    overflow: hidden;
  }

  .hero-copy {
    display: flex;
    flex-direction: column;
    gap: 18px;
    min-width: 0;
  }

  .badge {
    align-self: flex-start;
    padding: 8px 14px;
    border-radius: 999px;
    border: 1px solid rgba(127, 159, 205, 0.28);
    background: rgba(16, 26, 40, 0.64);
    color: var(--text-soft);
    font-size: 0.76rem;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }

  .hero-eyebrow {
    color: var(--accent-cyan);
    text-transform: uppercase;
    letter-spacing: 0.1em;
    font-size: 0.8rem;
    font-weight: 700;
  }

  .hero-title {
    font-size: clamp(2.4rem, 5.2vw, 4.8rem);
    line-height: 1.02;
    max-width: 12ch;
  }

  .hero-title .gradient-text {
    display: block;
  }

  .hero-subtitle {
    max-width: 58ch;
    color: var(--text-muted);
    font-size: clamp(1rem, 1.8vw, 1.12rem);
    line-height: 1.7;
  }

  .hero-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    padding-top: 4px;
  }

  .btn-secondary {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 12px 22px;
    border-radius: 999px;
    border: 1px solid rgba(127, 159, 205, 0.28);
    background: rgba(16, 26, 40, 0.62);
    color: var(--text-main);
    text-decoration: none;
    font-weight: 600;
    transition: transform 0.2s ease, border-color 0.2s ease, background 0.2s ease;
  }

  .btn-secondary:hover {
    transform: translateY(-2px);
    border-color: rgba(127, 159, 205, 0.48);
    background: rgba(20, 31, 47, 0.82);
  }

  .hero-meta {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 12px;
    padding-top: 8px;
  }

  .meta-item {
    display: flex;
    gap: 10px;
    align-items: flex-start;
    padding: 14px;
    border-radius: 18px;
    border: 1px solid rgba(127, 159, 205, 0.18);
    background: rgba(16, 26, 40, 0.5);
    min-width: 0;
  }

  .meta-icon {
    width: 30px;
    height: 30px;
    border-radius: 10px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex: 0 0 auto;
    background: rgba(90, 140, 255, 0.18);
    color: var(--text-main);
    font-size: 0.82rem;
  }

  .meta-item strong {
    display: block;
    font-size: 0.9rem;
    margin-bottom: 4px;
  }

  .meta-item span {
    color: var(--text-muted);
    font-size: 0.78rem;
    line-height: 1.5;
  }

  .hero-visual {
    min-width: 0;
  }

  .visual-card {
    height: 100%;
    padding: 18px;
    border-radius: 28px;
    border: 1px solid rgba(146, 177, 219, 0.22);
    background:
      linear-gradient(180deg, rgba(20, 31, 47, 0.96), rgba(10, 18, 30, 0.88)),
      rgba(17, 27, 41, 0.7);
    box-shadow: var(--shadow-strong);
  }

  .visual-topline {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 14px;
    color: var(--text-soft);
    font-size: 0.82rem;
    letter-spacing: 0.04em;
  }

  .status-dot {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: var(--accent-green);
    box-shadow: 0 0 12px rgba(105, 240, 178, 0.65);
  }

  .visual-card img {
    width: 100%;
    display: block;
    height: auto;
    border-radius: 20px;
    border: 1px solid rgba(127, 159, 205, 0.24);
  }

  .visual-panel {
    margin-top: 16px;
    display: grid;
    gap: 10px;
  }

  .visual-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 16px;
    padding: 12px 14px;
    border-radius: 14px;
    background: rgba(16, 26, 40, 0.76);
    border: 1px solid rgba(127, 159, 205, 0.16);
    color: var(--text-soft);
    font-size: 0.88rem;
  }

  .visual-row strong {
    color: var(--text-main);
    font-size: 0.84rem;
    text-transform: uppercase;
    letter-spacing: 0.06em;
  }

  .stats-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 16px;
    margin-top: 18px;
  }

  .stat-card {
    display: flex;
    flex-direction: column;
    gap: 10px;
    padding: 22px;
    min-width: 0;
  }

  .stat-kicker {
    color: var(--text-muted);
    font-size: 0.8rem;
    text-transform: uppercase;
    letter-spacing: 0.08em;
  }

  .stat-value {
    font-size: clamp(2rem, 4vw, 3rem);
    line-height: 1;
  }

  .stat-text {
    color: var(--text-soft);
    font-size: 0.92rem;
    line-height: 1.6;
  }

  @media (max-width: 1080px) {
    .hero-shell {
      grid-template-columns: 1fr;
    }

    .hero-meta,
    .stats-grid {
      grid-template-columns: 1fr;
    }

    .hero-title {
      max-width: 14ch;
    }
  }

  @media (max-width: 640px) {
    .hero {
      padding-top: 104px;
    }

    .hero-shell {
      padding: 20px;
      gap: 20px;
    }

    .hero-title {
      max-width: none;
      font-size: clamp(2.1rem, 10vw, 3.4rem);
    }

    .hero-actions {
      flex-direction: column;
    }

    .hero-actions > * {
      width: 100%;
    }

    .visual-row {
      flex-direction: column;
      align-items: flex-start;
    }
  }
`;
document.head.appendChild(style);
