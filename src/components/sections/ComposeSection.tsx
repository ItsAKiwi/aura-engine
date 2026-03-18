import { useState, useCallback } from 'react';
import { MapPin, Hash, AtSign } from 'lucide-react';
import { useApp } from '../../hooks/useApp';
import { useXP } from '../../hooks/useXP';
import { TextInput, RippleButton, Toast } from '../primitives';

const emojiOptions = ['🌅', '🎸', '💻', '🏃', '📚', '🎨', '✈️', '🎯', '💡', '🔥'];

export function ComposeSection() {
  const { state, dispatch } = useApp();
  const { awardXP } = useXP();
  const [text, setText] = useState('');
  const [emoji, setEmoji] = useState('🌅');
  const [showToast, setShowToast] = useState(false);

  const handlePost = useCallback(() => {
    if (!text.trim() || !state.currentUser) return;

    dispatch({
      type: 'ADD_MEMORY',
      payload: {
        authorId: state.currentUser.id,
        emoji,
        text: text.trim(),
        tags: extractTags(text),
        xpAwarded: 100,
      },
    });

    awardXP(100, 'Memory posted');

    dispatch({
      type: 'ADD_ACTIVITY',
      payload: {
        userId: state.currentUser.id,
        action: 'posted a new memory',
        targetId: null,
        avatar: state.currentUser.avatar,
      },
    });

    setText('');
    setShowToast(true);
  }, [text, emoji, state.currentUser, dispatch, awardXP]);

  return (
    <div className="rounded-3xl bg-[rgba(0,0,0,0.30)] backdrop-blur-[24px] saturate-[1.4] border border-white/[0.08] p-5"
      style={{ boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.06)' }}
    >
      <h3 className="text-sm font-semibold text-white mb-3">New Canon Event</h3>

      {/* Emoji picker */}
      <div className="flex gap-2 mb-3">
        {emojiOptions.map((e) => (
          <button
            key={e}
            onClick={() => setEmoji(e)}
            className={`text-lg transition-transform cursor-pointer ${emoji === e ? 'scale-125' : 'opacity-50 hover:opacity-80 hover:scale-110'}`}
          >
            {e}
          </button>
        ))}
      </div>

      {/* Text input */}
      <TextInput
        value={text}
        onChange={setText}
        placeholder="What's your canon event?"
        maxLength={280}
        multiline
      />

      {/* Actions */}
      <div className="flex items-center justify-between mt-3">
        <div className="flex gap-2">
          <button className="p-2 rounded-lg text-[#8F90A6] hover:text-white hover:bg-white/5 transition-colors cursor-pointer">
            <MapPin size={16} />
          </button>
          <button className="p-2 rounded-lg text-[#8F90A6] hover:text-white hover:bg-white/5 transition-colors cursor-pointer">
            <Hash size={16} />
          </button>
          <button className="p-2 rounded-lg text-[#8F90A6] hover:text-white hover:bg-white/5 transition-colors cursor-pointer">
            <AtSign size={16} />
          </button>
        </div>
        <RippleButton onClick={handlePost} disabled={!text.trim()}>
          Post Memory
        </RippleButton>
      </div>

      <Toast
        message="Memory posted!"
        subMessage="+100 XP"
        icon="✨"
        visible={showToast}
        onDismiss={() => setShowToast(false)}
      />
    </div>
  );
}

function extractTags(text: string): string[] {
  const matches = text.match(/#(\w+)/g);
  return matches ? matches.map((m) => m.slice(1)) : [];
}
