import { useState, useCallback } from 'react';
import { useApp } from '../../hooks/useApp';
import { useXP } from '../../hooks/useXP';
import { Modal, TextInput, RippleButton } from '../primitives';

const emojiOptions = ['🌅', '🎸', '💻', '🏃', '📚', '🎨', '✈️', '🎯', '💡', '🔥', '🌙', '⚡'];

interface CreateMemoryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CreateMemoryModal({ isOpen, onClose }: CreateMemoryModalProps) {
  const { state, dispatch } = useApp();
  const { awardXP } = useXP();
  const [text, setText] = useState('');
  const [emoji, setEmoji] = useState('🌅');

  const handlePost = useCallback(() => {
    if (!text.trim() || !state.currentUser) return;

    dispatch({
      type: 'ADD_MEMORY',
      payload: {
        authorId: state.currentUser.id,
        emoji,
        text: text.trim(),
        tags: text.match(/#(\w+)/g)?.map((m) => m.slice(1)) ?? [],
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
    setEmoji('🌅');
    onClose();
  }, [text, emoji, state.currentUser, dispatch, awardXP, onClose]);

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="New Canon Event">
      <div className="flex gap-2 mb-4 flex-wrap">
        {emojiOptions.map((e) => (
          <button
            key={e}
            onClick={() => setEmoji(e)}
            className={`text-xl p-1 rounded-lg transition-all cursor-pointer ${emoji === e ? 'bg-[#7E3AF2]/20 scale-110' : 'opacity-50 hover:opacity-80'}`}
          >
            {e}
          </button>
        ))}
      </div>
      <TextInput
        value={text}
        onChange={setText}
        placeholder="What's your canon event?"
        maxLength={280}
        multiline
      />
      <div className="flex justify-end mt-4">
        <RippleButton onClick={handlePost} disabled={!text.trim()}>
          Post Memory
        </RippleButton>
      </div>
    </Modal>
  );
}
