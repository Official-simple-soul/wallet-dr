export const contractConfig = {
  address: import.meta.env.VITE_CONTRACT_ADDRESS || '',
  supportedChainId: Number(import.meta.env.VITE_SUPPORTED_CHAIN_ID || 31337),
};
