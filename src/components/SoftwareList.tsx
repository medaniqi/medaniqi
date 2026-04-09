import { motion } from 'framer-motion';

export default function SoftwareList() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Empty container - Add new content here if needed */}
    </motion.div>
  );
}
