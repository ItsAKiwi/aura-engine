import { useState } from 'react';
import { useApp } from '../../hooks/useApp';
import { Modal, TextInput, RippleButton } from '../primitives';
import type { Quest } from '../../types';

const iconOptions = ['Plane', 'Dumbbell', 'BookOpen', 'Smartphone', 'ChefHat', 'Camera', 'Music', 'Palette', 'Mountain', 'Heart'];

interface CreateQuestModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CreateQuestModal({ isOpen, onClose }: CreateQuestModalProps) {
  const { dispatch } = useApp();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [xpReward, setXpReward] = useState(200);
  const [icon, setIcon] = useState('Plane');
  const [category, setCategory] = useState<Quest['category']>('daily');

  const handleCreate = () => {
    if (!title.trim()) return;
    dispatch({
      type: 'ADD_QUEST',
      payload: {
        title: title.trim(),
        description: description.trim(),
        xpReward,
        icon,
        category,
      },
    });
    setTitle('');
    setDescription('');
    setXpReward(200);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Post New Bounty">
      <div className="flex flex-col gap-4">
        <TextInput value={title} onChange={setTitle} placeholder="Quest title" maxLength={60} />
        <TextInput value={description} onChange={setDescription} placeholder="Description" maxLength={140} />

        {/* XP Slider */}
        <div>
          <label className="text-xs text-[#8F90A6] mb-1 block">XP Reward: {xpReward}</label>
          <input
            type="range"
            min={100}
            max={1000}
            step={50}
            value={xpReward}
            onChange={(e) => setXpReward(Number(e.target.value))}
            className="w-full accent-[#7E3AF2]"
          />
        </div>

        {/* Category */}
        <div className="flex gap-2">
          {(['daily', 'weekly', 'epic'] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                category === cat
                  ? 'bg-[#7E3AF2]/20 text-[#a78bfa] border border-[#7E3AF2]/30'
                  : 'bg-white/[0.04] text-[#8F90A6] border border-white/[0.06] hover:border-[#4C6EF5]/15'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Icon picker */}
        <div>
          <label className="text-xs text-[#8F90A6] mb-1 block">Icon</label>
          <div className="flex gap-2 flex-wrap">
            {iconOptions.map((ic) => (
              <button
                key={ic}
                onClick={() => setIcon(ic)}
                className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                  icon === ic
                    ? 'bg-[#4C6EF5]/20 text-[#4C6EF5] border border-[#4C6EF5]/30'
                    : 'bg-white/[0.04] text-[#8F90A6] border border-white/[0.06]'
                }`}
              >
                {ic}
              </button>
            ))}
          </div>
        </div>

        <div className="flex justify-end">
          <RippleButton onClick={handleCreate} disabled={!title.trim()}>
            Create Bounty
          </RippleButton>
        </div>
      </div>
    </Modal>
  );
}
