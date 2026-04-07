import { motion } from 'framer-motion';
import { Badge } from '../components/ui/Badge';

export function HeroSection() {
  return (
    <section className="hero-section">
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
      >
        <Badge label="Hardhat + ethers.js + React" tone="success" />
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.1, ease: 'easeOut' }}
      >
        Wallet DR
      </motion.h1>

      <motion.p
        className="hero-copy"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.2, ease: 'easeOut' }}
      >
        Production-style smart contract starter with reusable architecture,
        contract scripts, and a polished interaction layer for on-chain writes.
      </motion.p>
    </section>
  );
}
