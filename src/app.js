// ============================================================================
// VANILLA JAVASCRIPT - NO MODULES REQUIRED
// ============================================================================

// Wallet Button Component
function renderConnectWalletButton(options = {}) {
  const { label = 'Connect Wallet', className = '' } = options;
  const classes = ['btn-wallet', className].filter(Boolean).join(' ');
  return `<button type="button" class="${classes}" aria-label="${label}">${label}</button>`;
}

// Initialize Wallet button listeners
function initWallet() {
  const buttons = document.querySelectorAll('.btn-wallet');
  buttons.forEach((btn) => {
    btn.classList.remove('connected');
    btn.addEventListener('click', () => {
      console.log('Wallet button clicked');
      // Replace with actual wallet connection logic when needed
    });
  });
}

// Navbar Component
function renderNavbar() {
  return `
    <nav class="navbar glass-panel animate-in" aria-label="Main navigation">
      <div class="nav-content">
        <a href="#app" class="logo" aria-label="Neuro Mint Home">
          <div class="logo-mark" aria-hidden="true">◈</div>
          <div class="logo-copy">
            <span class="logo-name">NEURO MINT</span>
            <span class="logo-sub">Allocation Console</span>
          </div>
        </a>

        <div class="nav-actions">
          <span class="network-pill">Mainnet Ready</span>
          ${renderConnectWalletButton({ className: 'shadow-glow' })}
        </div>
      </div>
    </nav>
  `;
}

// Hero Section Component
function renderHero() {
  return `
    <section class="hero" aria-labelledby="hero-title">
      <!-- Background Ambient Setup -->
      <div class="hero-ambient" aria-hidden="true">
        <div class="glow-orb top-left"></div>
        <div class="glow-orb bottom-right"></div>
        <div class="grid-overlay"></div>
      </div>
      
      <div class="app-container">
        <div class="hero-content">
          
          <div class="hero-copy">
            <div class="hero-topbar animate-in delay-100">
              <div class="badge glow-badge">Live Distribution Window</div>
              <div class="hero-pulse" aria-label="Claim system is active">
                <span class="status-indicator"></span>
                <span>Claims processed in real-time</span>
              </div>
            </div>
            
            <h1 class="hero-title animate-in delay-200" id="hero-title">
              Verify your allocation
              <span class="gradient-text gradient-shift">with clarity.</span>
            </h1>
            
            <p class="hero-subtitle animate-in delay-300">
              Claim tokens securely with our audited dashboard. Built for transparent, zero-friction settlement.
            </p>

            <div class="hero-actions animate-in delay-400">
              ${renderConnectWalletButton({ className: 'primary-action hover-lift shadow-glow' })}
              <a href="#phases" class="btn-secondary hover-lift">Explore Roadmap</a>
            </div>

            <!-- Condensed Floating Metrics -->
            <div class="hero-metrics animate-in delay-500">
              <div class="metric-pill">
                <span class="metric-icon">✓</span>
                <span class="metric-text">99.9% Verified Settlement</span>
              </div>
              <div class="metric-pill">
                <span class="metric-icon">🛡</span>
                <span class="metric-text">Audited Modules</span>
              </div>
              <div class="metric-pill">
                <span class="metric-icon">⛽</span>
                <span class="metric-text">Gas-Aware Routing</span>
              </div>
            </div>
          </div>

          <div class="hero-visual-wrapper animate-in delay-300">
            <!-- Floating Abstract UI Dashboard representation -->
            <div class="abstract-dashboard glass-panel float-slow">
              
              <div class="dash-header">
                <div class="dash-dots"><span></span><span></span><span></span></div>
                <div class="dash-title-pill">Allocation Route Active</div>
              </div>
              
              <div class="dash-body">
                <div class="dash-row">
                  <div class="row-icon pulse-soft"></div>
                  <div class="row-content">
                    <div class="skeleton-line short"></div>
                    <div class="skeleton-line long"></div>
                  </div>
                  <div class="row-status success">Synced</div>
                </div>
                
                <div class="dash-row">
                  <div class="row-icon shield"></div>
                  <div class="row-content">
                    <div class="skeleton-line medium"></div>
                  </div>
                  <div class="row-status success">Passed</div>
                </div>

                <div class="dash-card">
                  <div class="card-title">Token Distribution</div>
                  <div class="progress-track" aria-hidden="true">
                    <div class="progress-fill shimmer-flow"></div>
                  </div>
                  <div class="dash-stats">
                    <span class="text-glow">120M+ Allocated</span>
                    <span class="gradient-text gradient-shift">48K+ Wallets</span>
                  </div>
                </div>
              </div>

              <!-- Floating Sub-cards / Badges outside the dashboard -->
              <div class="float-card card-tl float-delay-1">Snapshot Confirmed</div>
              <div class="float-card card-br float-delay-2">Risk Check Complete</div>
            </div>
            
          </div>
        </div>
      </div>
    </section>
  `;
}

// Phases/Roadmap Component
function renderPhases() {
  return `
    <section id="phases" class="phases app-container" aria-labelledby="phases-title">
      <div class="section-header animate-in delay-200">
        <h2 id="phases-title">Claim <span class="gradient-text">Roadmap</span></h2>
        <p>Follow a simple, transparent process from snapshot to final token release.</p>
      </div>

      <div class="process-diagram glass-panel animate-in delay-200" role="doc-subtitle">
        <div class="diagram-node">
          <span aria-hidden="true">1</span>
          <p>Snapshot</p>
        </div>
        <div class="diagram-link" aria-hidden="true"></div>
        <div class="diagram-node">
          <span aria-hidden="true">2</span>
          <p>Verification</p>
        </div>
        <div class="diagram-link" aria-hidden="true"></div>
        <div class="diagram-node">
          <span aria-hidden="true">3</span>
          <p>Claim</p>
        </div>
      </div>
      
      <div class="phases-grid animate-in delay-300">
        <div class="phase-card glass-panel">
          <div class="phase-icon" aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><line x1="7" y1="8" x2="17" y2="8"/><line x1="7" y1="12" x2="13" y2="12"/></svg>
          </div>
          <h3>Genesis Snapshot</h3>
          <p>Historical balances are indexed and normalized to ensure an accurate eligibility baseline.</p>
          <ul class="phase-points">
            <li>On-chain balance proof</li>
            <li>Duplicate wallet filtering</li>
          </ul>
          <div class="phase-action">
            ${renderConnectWalletButton()}
          </div>
        </div>

        <div class="phase-card glass-panel">
          <div class="phase-icon" aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v20"/><path d="M2 12h20"/><circle cx="12" cy="12" r="8"/></svg>
          </div>
          <h3>Community Tasks</h3>
          <p>Members complete contribution tasks that increase trust score and reward multiplier.</p>
          <ul class="phase-points">
            <li>Quest completion scoring</li>
            <li>Fraud-resistant validation</li>
          </ul>
          <div class="phase-action">
            ${renderConnectWalletButton()}
          </div>
        </div>

        <div class="phase-card glass-panel">
          <div class="phase-icon" aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
          </div>
          <h3>Token Claim</h3>
          <p>The final distribution cycle signs and settles the claim directly to your destination wallet.</p>
          <ul class="phase-points">
            <li>Gas-aware execution</li>
            <li>Transparent claim receipts</li>
          </ul>
          <div class="phase-action">
            ${renderConnectWalletButton()}
          </div>
        </div>
      </div>
    </section>
  `;
}

// Footer Component
function renderFooter() {
  return `
    <footer class="site-footer app-container" aria-label="Footer">
      <div class="footer-panel glass-panel animate-in delay-300">
        <div class="footer-headline">
          <span class="footer-icon" aria-hidden="true">◆</span>
          <h3>Ready to Verify Your Allocation?</h3>
        </div>
        <p>Connect your wallet to check eligibility. No wallet popup will be shown here; clicks are logged for demo flow.</p>
        ${renderConnectWalletButton({ className: 'shadow-glow footer-cta' })}
      </div>
      <p class="footer-note">&copy; 2026 Neuro Mint. All rights reserved.</p>
    </footer>
  `;
}

// Main App Renderer
function renderApp() {
  const app = document.querySelector('#app');

  app.innerHTML = `
    <!-- Background Atmosphere -->
    <div class="bg-blobs">
      <div class="blob blob-1"></div>
      <div class="blob blob-2"></div>
      <div class="blob blob-3"></div>
    </div>
    
    ${renderNavbar()}
    
    <main>
      ${renderHero()}
      ${renderPhases()}
    </main>
    
    ${renderFooter()}
  `;
}

// Bootstrap Application when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  renderApp();
  initWallet();
});
