# Wallet DR - Smart Contract Starter

A clean full-stack starter using Solidity + Hardhat and React + ethers.js.

## Stack

- Smart Contracts: Solidity, Hardhat, TypeScript, OpenZeppelin
- Frontend: React, TypeScript, Vite, ethers.js, framer-motion
- Workspace: npm workspaces (`packages/contracts`, `packages/frontend`)

## Project Structure

```text
wallet-dr/
  packages/
    contracts/
      contracts/
      scripts/
      test/
      hardhat.config.ts
    frontend/
      src/
        components/ui/
        config/
        hooks/
        lib/
        sections/
```

## Quick Start

1. Install dependencies in each package:

```bash
cd packages/contracts && npm install
cd ../frontend && npm install
```

2. Configure environments:

```bash
cp packages/contracts/.env.example packages/contracts/.env
cp packages/frontend/.env.example packages/frontend/.env
```

3. Start local chain and deploy:

```bash
cd packages/contracts
npm run node
# open another terminal
npm run deploy:local
```

4. Put deployed contract address into `packages/frontend/.env`:

```env
VITE_CONTRACT_ADDRESS=0x...
VITE_SUPPORTED_CHAIN_ID=31337
```

5. Run frontend:

```bash
cd packages/frontend
npm run dev
```

## Useful Commands

From repository root:

```bash
npm run dev
npm run build
npm run contracts:compile
npm run contracts:test
npm run contracts:deploy:local
```

## Notes

- This starter ships with `MessageBoard.sol` so you can test reads/writes immediately.
- For Sepolia deployment, set `SEPOLIA_RPC_URL` and `PRIVATE_KEY` in `packages/contracts/.env`.
