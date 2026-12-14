import { motion } from "framer-motion";
import { useLocation } from "react-router-dom";

/**
 * Route-level transition wrapper. Uses a non-blocking enter transition keyed by
 * pathname so route changes always render immediately without AnimatePresence wait deadlocks.
 */
export default function PageTransition({ children, className }) {
  const { pathname } = useLocation();

  return (
    <motion.main
      key={pathname}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.main>
  );
}
