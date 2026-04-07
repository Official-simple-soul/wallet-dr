import { renderConnectWalletButton } from './wallet.js';

export function renderNavbar() {
  return `
    <nav class="navbar glass-panel animate-in">
      <div class="nav-content">
        <div class="logo">
          <span class="logo-mark" aria-hidden="true">◈</span>
          <div class="logo-copy">
            <span class="logo-name gradient-text">NEURO MINT</span>
            <span class="logo-sub">Allocation Console</span>
          </div>
        </div>

        <div class="nav-actions">
          <span class="network-pill">Mainnet Ready</span>
          ${renderConnectWalletButton({ className: 'shadow-glow' })}
        </div>
      </div>
    </nav>
  `;
}

// Scoped styles for Navbar
const style = document.createElement('style');
style.textContent = `
  .navbar {
    position: fixed;
    top: 24px;
    left: 50%;
    transform: translateX(-50%);
    width: calc(100% - 48px);
    max-width: 1200px;
    padding: 14px 22px;
    z-index: 100;
    border-radius: 999px;
  }

  .nav-content {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 12px;
  }

  .logo {
    display: inline-flex;
    align-items: center;
    gap: 10px;
  }

  .logo-mark {
    width: 34px;
    height: 34px;
    border-radius: 10px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    background: linear-gradient(135deg, rgba(90, 140, 255, 0.24), rgba(79, 214, 255, 0.24));
    border: 1px solid rgba(121, 158, 222, 0.42);
    font-size: 0.95rem;
  }

  .logo-copy {
    display: flex;
    flex-direction: column;
    line-height: 1.1;
  }

  .logo-name {
    font-size: 1.1rem;
    font-weight: 800;
    letter-spacing: 0.04em;
  }

  .logo-sub {
    font-size: 0.73rem;
    color: var(--text-muted);
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }

  .nav-actions {
    display: inline-flex;
    align-items: center;
    gap: 10px;
  }

  .network-pill {
    font-size: 0.74rem;
    font-weight: 600;
    color: var(--text-soft);
    letter-spacing: 0.06em;
    text-transform: uppercase;
    padding: 8px 12px;
    border-radius: 999px;
    background: rgba(90, 140, 255, 0.16);
    border: 1px solid rgba(136, 171, 232, 0.32);
  }

  @media (max-width: 600px) {
    .navbar { top: 12px; width: calc(100% - 24px); padding: 12px 14px; }
    .logo-sub, .network-pill { display: none; }
    .logo-name { font-size: 1rem; }
    .nav-actions .btn-wallet { padding: 10px 16px; font-size: 0.9rem; }
  }
`;
document.head.appendChild(style);
