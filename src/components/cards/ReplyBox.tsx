import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send } from 'lucide-react';

interface ReplyBoxProps {
  onSend: (content: string) => void;
}

const quickEmojis = ['🔥', '💯', '😂', '❤️', '🙌'];

export function ReplyBox({ onSend }: ReplyBoxProps) {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState('');

  const handleSend = () => {
    if (!text.trim()) return;
    onSend(text.trim());
    setText('');
    setOpen(false);
  };

  return (
    <div>
      {!open && (
        <button
          onClick={() => setOpen(true)}
          className="text-xs text-[#8F90A6] hover:text-white transition-colors cursor-pointer"
        >
          Reply
        </button>
      )}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="mt-3 rounded-xl bg-white/[0.04] border border-white/[0.06] p-3">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Write a reply..."
                  maxLength={280}
                  className="flex-1 bg-transparent text-white text-sm placeholder-[#4a4b5e] outline-none"
                />
                <button
                  onClick={handleSend}
                  disabled={!text.trim()}
                  className="flex items-center justify-center w-8 h-8 rounded-lg bg-[#7E3AF2] text-white disabled:opacity-30 hover:bg-[#6d2de0] transition-colors cursor-pointer"
                >
                  <Send size={14} />
                </button>
              </div>
              <div className="flex gap-2 mt-2">
                {quickEmojis.map((emoji) => (
                  <button
                    key={emoji}
                    onClick={() => setText((t) => t + emoji)}
                    className="text-base hover:scale-125 transition-transform cursor-pointer"
                  >
                    {emoji}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
