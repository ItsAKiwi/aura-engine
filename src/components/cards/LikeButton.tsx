import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart } from 'lucide-react';

interface LikeButtonProps {
  liked: boolean;
  count: number;
  onToggle: () => void;
}

export function LikeButton({ liked, count, onToggle }: LikeButtonProps) {
  const [bursting, setBursting] = useState(false);

  const handleClick = () => {
    if (!liked) {
      setBursting(true);
      setTimeout(() => setBursting(false), 600);
    }
    onToggle();
  };

  return (
    <button onClick={handleClick} className="relative flex items-center gap-1.5 group cursor-pointer">
      <motion.div
        animate={liked ? { scale: [1, 1.3, 0.9, 1] } : { scale: 1 }}
        transition={{ duration: 0.3 }}
      >
        <Heart
          size={16}
          className={`transition-colors ${liked ? 'fill-red-500 text-red-500' : 'text-[#8F90A6] group-hover:text-red-400'}`}
        />
      </motion.div>
      <span className={`text-xs font-medium ${liked ? 'text-red-400' : 'text-[#8F90A6]'}`}>{count}</span>

      {/* Heart burst particles */}
      <AnimatePresence>
        {bursting && [...Array(5)].map((_, i) => (
          <motion.span
            key={i}
            initial={{ opacity: 1, scale: 0.5, x: 0, y: 0 }}
            animate={{
              opacity: 0,
              scale: 0,
              x: (Math.random() - 0.5) * 40,
              y: -20 - Math.random() * 20,
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="absolute text-[10px] pointer-events-none"
          >
            ❤️
          </motion.span>
        ))}
      </AnimatePresence>
    </button>
  );
}
