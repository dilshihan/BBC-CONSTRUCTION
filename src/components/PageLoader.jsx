import { motion } from "framer-motion";

export default function PageLoader() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center bg-gradient-mesh">
      <motion.div
        className="w-16 h-16 rounded-full"
        style={{
          background: "conic-gradient(from 0deg, transparent, var(--color-brand), var(--color-secondary), transparent)",
          maskImage: "radial-gradient(circle, transparent 60%, black 61%)",
          WebkitMaskImage: "radial-gradient(circle, transparent 60%, black 61%)",
        }}
        animate={{ rotate: 360 }}
        transition={{ duration: 1.2, repeat: Infinity, ease: "linear" }}
      />
      <p className="mt-4 text-gray text-sm">Loading experience...</p>
    </div>
  );
}
