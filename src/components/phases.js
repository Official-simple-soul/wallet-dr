import { renderConnectWalletButton } from './wallet.js';

export function renderPhases() {
  return `
    <section id="phases" class="phases app-container">
      <div class="section-header animate-in delay-200">
        <h2>Claim <span class="gradient-text">Roadmap</span></h2>
        <p>Follow a simple, transparent process from snapshot to final token release.</p>
      </div>

      <div class="process-diagram glass-panel animate-in delay-200">
        <div class="diagram-node">
          <span>1</span>
          <p>Snapshot</p>
        </div>
        <div class="diagram-link" aria-hidden="true"></div>
        <div class="diagram-node">
          <span>2</span>
          <p>Verification</p>
        </div>
        <div class="diagram-link" aria-hidden="true"></div>
        <div class="diagram-node">
          <span>3</span>
          <p>Claim</p>
        </div>
      </div>
      
      <div class="phases-grid animate-in delay-300">
        <div class="phase-card glass-panel">
          <div class="phase-icon">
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
          <div class="phase-icon">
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
          <div class="phase-icon">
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

const style = document.createElement('style');
style.textContent = `
  .phases {
    padding: 100px 0;
    z-index: 10;
    position: relative;
  }
  
  .section-header {
    text-align: center;
    margin-bottom: 24px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10px;
  }
  
  .section-header h2 {
    font-size: clamp(2.5rem, 5vw, 4rem);
  }
  
  .section-header p {
    color: var(--text-muted);
    font-size: 1.04rem;
    max-width: 60ch;
  }

  .process-diagram {
    margin: 0 auto 40px;
    max-width: 880px;
    padding: 16px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    flex-wrap: wrap;
  }

  .diagram-node {
    min-width: 170px;
    border-radius: 16px;
    padding: 10px 14px;
    background: rgba(11, 20, 33, 0.78);
    border: 1px solid rgba(127, 159, 205, 0.22);
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .diagram-node span {
    width: 26px;
    height: 26px;
    border-radius: 8px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-weight: 700;
    background: linear-gradient(120deg, rgba(90, 140, 255, 0.85), rgba(79, 214, 255, 0.85));
    color: #06101d;
  }

  .diagram-node p {
    font-size: 0.9rem;
    color: var(--text-soft);
  }

  .diagram-link {
    width: 44px;
    height: 1px;
    background: linear-gradient(to right, transparent, rgba(131, 161, 206, 0.7), transparent);
  }
  
  .phases-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 22px;
  }
  
  .phase-card {
    padding: 26px;
    display: flex;
    flex-direction: column;
    gap: 12px;
    transition: transform 0.3s ease, box-shadow 0.3s ease;
    align-items: flex-start;
  }
  
  .phase-card:hover {
    transform: translateY(-6px);
    box-shadow: 0 15px 35px rgba(31, 65, 113, 0.35);
  }
  
  .phase-icon {
    width: 52px;
    height: 52px;
    background: linear-gradient(135deg, rgba(90, 140, 255, 0.9), rgba(79, 214, 255, 0.9));
    border-radius: 14px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #041120;
    margin-bottom: 10px;
  }
  
  .phase-card h3 {
    font-size: 1.4rem;
  }
  
  .phase-card p {
    color: var(--text-soft);
    line-height: 1.6;
    font-size: 0.95rem;
  }

  .phase-points {
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 6px;
    color: var(--text-muted);
    font-size: 0.85rem;
    width: 100%;
  }

  .phase-points li::before {
    content: '•';
    color: var(--accent-cyan);
    margin-right: 8px;
  }
  
  .phase-action {
    margin-top: auto;
    width: 100%;
    padding-top: 10px;
  }
  
  .phase-action .btn-wallet {
    width: 100%;
  }

  @media (max-width: 700px) {
    .diagram-link { display: none; }
    .process-diagram { justify-content: stretch; }
    .diagram-node { width: 100%; }
  }
`;
document.head.appendChild(style);
