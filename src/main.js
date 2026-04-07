import './style.css';
import './animations.css';

import { initWallet, renderConnectWalletButton } from './components/wallet.js';
import { renderNavbar } from './components/navbar.js';
import { renderHero } from './components/hero.js';
import { renderPhases } from './components/phases.js';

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
    
    <footer class="site-footer app-container">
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

// Bootstrap Application
document.addEventListener('DOMContentLoaded', () => {
  renderApp();
  // Initialize wallet state manager bindings for newly rendered elements
  initWallet();
});
