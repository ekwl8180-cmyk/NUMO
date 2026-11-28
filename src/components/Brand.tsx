import { motion } from 'framer-motion';

export function Brand({ compact = false }: { compact?: boolean }) {
  return <motion.div className={`brand ${compact ? 'brand-compact' : ''}`} initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }}>
    <span className="brand-mark">n<span>.</span></span>
    {!compact && <span className="brand-name">NUMO</span>}
  </motion.div>;
}

export function PageTitle({ eyebrow, children, right }: { eyebrow?: string; children: React.ReactNode; right?: React.ReactNode }) {
  return <div className="page-title-row"><div>{eyebrow && <div className="eyebrow">{eyebrow}</div>}<h1>{children}</h1></div>{right}</div>;
}
