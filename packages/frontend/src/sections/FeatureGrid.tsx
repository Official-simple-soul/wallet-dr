import { motion } from 'framer-motion';
import { Card } from '../components/ui/Card';

const features = [
  {
    title: 'Componentized Frontend',
    description:
      'Reusable buttons, cards, badges, and isolated contract/wallet hooks.',
  },
  {
    title: 'Secure Contract Setup',
    description:
      'Hardhat + TypeScript + OpenZeppelin foundation with deployment scripts.',
  },
  {
    title: 'Developer Ergonomics',
    description:
      'Workspaces and scripts for local chain, tests, compile, and deployment.',
  },
];

export function FeatureGrid() {
  return (
    <section className="feature-grid">
      {features.map((feature, index) => (
        <motion.div
          key={feature.title}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.45 }}
          transition={{ duration: 0.6, delay: index * 0.1 }}
        >
          <Card>
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
          </Card>
        </motion.div>
      ))}
    </section>
  );
}
