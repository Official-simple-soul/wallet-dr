import { motion } from 'framer-motion';
import { ContractPanel } from './sections/ContractPanel';
import { FeatureGrid } from './sections/FeatureGrid';
import { HeroSection } from './sections/HeroSection';

function App() {
  return (
    <main className="app-shell">
      <div className="bg-orb orb-1" aria-hidden="true" />
      <div className="bg-orb orb-2" aria-hidden="true" />

      <motion.div
        className="content-wrap"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7 }}
      >
        <HeroSection />
        <ContractPanel />
        <FeatureGrid />
      </motion.div>
    </main>
  );
}

export default App;
