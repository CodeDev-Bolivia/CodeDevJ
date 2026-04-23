import { motion } from 'framer-motion';
import { FaWhatsapp } from 'react-icons/fa';

export default function WhatsAppButton() {
  return (
    <motion.a
      href="https://wa.me/1234567890"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contactar por WhatsApp"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ delay: 1.5, type: 'spring', stiffness: 200 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full
        bg-green-500 hover:bg-green-600 text-white
        flex items-center justify-center shadow-lg
        shadow-green-500/30 hover:shadow-green-500/50
        transition-shadow duration-300"
    >
      <FaWhatsapp className="text-2xl" />
    </motion.a>
  );
}
