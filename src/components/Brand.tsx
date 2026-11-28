import { motion } from 'framer-motion';

export function Brand({ compact = false }: { compact?: boolean }) {
  return <motion.div className={`brand ${compact ? 'brand-compact' : ''}`} initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }}>
    <span className="brand-mark" aria-label="NUMO">
      <svg viewBox="0 0 48 48" role="img" aria-hidden="true">
        <path className="brand-mark-shell" d="M24 2.5c11.9 0 21.5 9.6 21.5 21.5S35.9 45.5 24 45.5 2.5 35.9 2.5 24 12.1 2.5 24 2.5Z" />
        <path className="brand-mark-n" d="M14 32V16h5v2.2c1.3-1.8 3.1-2.7 5.5-2.7 4.2 0 6.5 2.8 6.5 7.1V32h-5.3v-10c0-2.1-1-3.3-2.9-3.3-2.1 0-3.5 1.5-3.5 3.8V32H14Z" />
        <circle className="brand-mark-orbit" cx="35.5" cy="13" r="3.5" />
      </svg>
    </span>
    {!compact && <span className="brand-name">NUMO<span>·</span></span>}
  </motion.div>;
}

export function PageTitle({ eyebrow, children, right }: { eyebrow?: string; children: React.ReactNode; right?: React.ReactNode }) {
  return <div className="page-title-row"><div>{eyebrow && <div className="eyebrow">{eyebrow}</div>}<h1>{children}</h1></div>{right}</div>;
}
