import React from 'react';
import { HeartHandshake, PhoneCall, Plus } from 'lucide-react';

export const ChildSupportSection = ({
  childrenSupportedText,
  childrenCalledText,
  onChangeChildrenSupported,
  onChangeChildrenCalled
}) => {
  const exampleChips = [
    'Settled crying child',
    'Supported behaviour management',
    'Assisted with sharing/conflict resolution',
    'Parent discussion conducted',
    'Health/Safety concern addressed'
  ];

  const handleAddChip = (chipText) => {
    const formatted = `${chipText}`;
    if (!childrenSupportedText.trim()) {
      onChangeChildrenSupported(formatted);
    } else {
      onChangeChildrenSupported(`${childrenSupportedText}\n${formatted}`);
    }
  };

  return (
    <div className="glass-card p-6 md:p-7 mb-6 border border-slate-200/80 dark:border-slate-800/80 shadow-lg rounded-3xl">
      <div className="flex items-center gap-3 mb-5 pb-3 border-b border-slate-200/60 dark:border-slate-800/60">
        <span className="text-2xl">3️⃣</span>
        <div>
          <h3 className="text-xl font-bold text-main tracking-tight flex items-center gap-2">
            CHILD SUPPORT & INTERVENTIONS <span className="text-xl">🧑‍🦱</span>
          </h3>
          <p className="text-xs text-muted">Track individual child care, behavioral support & parent calls</p>
        </div>
      </div>

      {/* Quick Example Tags */}
      <div className="mb-4">
        <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-2">
          Quick Preset Interventions (Tap to add line):
        </label>
        <div className="flex flex-wrap gap-2">
          {exampleChips.map((chip) => (
            <button
              key={chip}
              type="button"
              onClick={() => handleAddChip(chip)}
              className="px-3 py-1.5 rounded-xl bg-teal-500/10 text-teal-700 dark:text-teal-300 text-xs font-semibold hover:bg-teal-500/20 btn-interactive flex items-center gap-1"
            >
              <Plus className="w-3.5 h-3.5 text-teal-500" /> {chip}
            </button>
          ))}
        </div>
      </div>

      {/* Children Supported Multi-line Text Area */}
      <div className="mb-4">
        <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-1.5 flex items-center gap-1.5">
          <HeartHandshake className="w-4 h-4 text-emerald-500" /> Children Supported:
        </label>
        <p className="text-xs text-subtle mb-2">Format: Name – Issue – Action Taken (One per line)</p>
        <textarea
          rows={4}
          value={childrenSupportedText}
          onChange={(e) => onChangeChildrenSupported(e.target.value)}
          placeholder={`Akshant- Bit by Pragyan -informed parent...\nShaurya - finger stuck in door latch - informed parents...`}
          className="w-full text-sm font-mono leading-relaxed"
        />
      </div>

      {/* Called Field */}
      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-1.5 flex items-center gap-1.5">
          <PhoneCall className="w-4 h-4 text-emerald-500" /> Parents Called (e.g. called- Anvay, Nihit):
        </label>
        <input
          type="text"
          value={childrenCalledText}
          onChange={(e) => onChangeChildrenCalled(e.target.value)}
          placeholder="e.g. Anvay, Nihit..."
          className="text-sm font-medium"
        />
      </div>
    </div>
  );
};
