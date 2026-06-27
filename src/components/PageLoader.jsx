import { motion } from "framer-motion";

export default function PageLoader() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center">
      <motion.div
        className="w-16 h-16 border-4 border-brand/20 border-t-brand rounded-full"
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
      />
      <p className="mt-4 text-gray text-sm">Loading experience...</p>
    </div>
  );
}
