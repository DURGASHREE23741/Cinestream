import { motion } from 'framer-motion';

export function CardSkeleton() {
  return (
    <div className="flex gap-4 overflow-hidden">
      {[1, 2, 3, 4, 5].map((i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0.5 }}
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="h-[280px] w-[160px] shrink-0 rounded-xl bg-slate-800/60"
        />
      ))}
    </div>
  );
}

export function HeroSkeleton() {
  return (
    <div className="relative h-[50vh] min-h-[320px] w-full overflow-hidden rounded-2xl bg-slate-800/40">
      <motion.div
        animate={{ opacity: [0.4, 0.8, 0.4] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute inset-0 bg-gradient-to-r from-slate-800 to-slate-900"
      />
      <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-black/80 to-transparent" />
    </div>
  );
}

export function TableSkeleton({ rows = 5 }) {
  return (
    <div className="overflow-hidden rounded-xl border border-glassBorder bg-glass/50">
      <div className="h-12 border-b border-glassBorder bg-white/5" />
      {Array.from({ length: rows }).map((_, i) => (
        <motion.div
          key={i}
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1.2, delay: i * 0.1, repeat: Infinity }}
          className="flex h-14 border-b border-glassBorder last:border-0"
        >
          <div className="w-1/4 bg-slate-800/40" />
          <div className="w-1/4 bg-slate-800/30" />
          <div className="w-1/4 bg-slate-800/40" />
          <div className="w-1/4 bg-slate-800/30" />
        </motion.div>
      ))}
    </div>
  );
}
