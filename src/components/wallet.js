export function renderConnectWalletButton({
  label = 'Connect Wallet',
  className = '',
} = {}) {
  const classes = ['btn-wallet', className].filter(Boolean).join(' ');

  return `<button type="button" class="${classes}">${label}</button>`;
}

// Initialize on page load to just log button clicked
export function initWallet() {
  const buttons = document.querySelectorAll('.btn-wallet');

  buttons.forEach((btn) => {
    btn.classList.remove('connected');

    // Replace to avoid duplicate event listeners if called multiple times
    const newBtn = btn.cloneNode(true);
    btn.parentNode.replaceChild(newBtn, btn);

    newBtn.addEventListener('click', () => {
      console.log('button clicked');
    });
  });
}
