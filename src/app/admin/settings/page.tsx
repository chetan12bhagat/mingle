"use client";

import { useState } from "react";
import { MOCK_PROMPTS } from "@/lib/supabase/mock-data";
import { Plus, Trash2, CheckCircle2 } from "lucide-react";

export default function AdminSettingsPage() {
  const [prompts, setPrompts] = useState(MOCK_PROMPTS);
  const [newQuestion, setNewQuestion] = useState("");
  const [newCategory, setNewCategory] = useState("lifestyle");
  const [notice, setNotice] = useState<string | null>(null);

  const handleAddPrompt = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newQuestion.trim()) return;

    setPrompts([
      ...prompts,
      {
        id: `p_${Date.now()}`,
        question: newQuestion.trim(),
        category: newCategory,
        is_active: true
      }
    ]);
    setNewQuestion("");
    setNotice("New personality prompt added to the onboarding library.");
    setTimeout(() => setNotice(null), 2500);
  };

  const handleDelete = (id: string) => {
    setPrompts(prompts.filter(p => p.id !== id));
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="font-editorial text-3xl font-bold text-white">
          Personality Prompt Library
        </h1>
        <p className="text-xs text-charcoal-400 mt-0.5">
          Curate the thought-provoking prompts that members answer during onboarding and discovery.
        </p>
      </div>

      {notice && (
        <div className="p-3 bg-burgundy-900/60 border border-burgundy-700 text-rose-200 rounded-2xl text-xs font-semibold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4" />
          {notice}
        </div>
      )}

      {/* Add new prompt form */}
      <form onSubmit={handleAddPrompt} className="bg-charcoal-900 border border-charcoal-800 p-5 rounded-3xl space-y-4">
        <h3 className="font-editorial text-lg font-bold text-white">Add New Prompt</h3>
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            required
            value={newQuestion}
            onChange={(e) => setNewQuestion(e.target.value)}
            placeholder="e.g. My most cherished childhood memory is..."
            className="flex-1 px-4 py-2.5 bg-charcoal-950 border border-charcoal-700 rounded-xl text-xs text-white"
          />
          <select
            value={newCategory}
            onChange={(e) => setNewCategory(e.target.value)}
            className="px-3 py-2.5 bg-charcoal-950 border border-charcoal-700 rounded-xl text-xs text-white"
          >
            <option value="lifestyle">Lifestyle</option>
            <option value="romance">Romance</option>
            <option value="quirks">Quirks</option>
            <option value="dating">Dating</option>
          </select>
          <button
            type="submit"
            className="px-5 py-2.5 bg-burgundy-700 hover:bg-burgundy-800 text-white rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5"
          >
            <Plus className="w-4 h-4" /> Add
          </button>
        </div>
      </form>

      {/* Prompts list */}
      <div className="bg-charcoal-900 border border-charcoal-800 rounded-3xl p-6 space-y-3">
        <h3 className="font-editorial text-lg font-bold text-white mb-2">Active Prompts ({prompts.length})</h3>
        <div className="divide-y divide-charcoal-800">
          {prompts.map((p) => (
            <div key={p.id} className="py-3 flex items-center justify-between text-xs">
              <div>
                <p className="font-semibold text-white">"{p.question}"</p>
                <span className="text-[10px] text-rose-300 uppercase tracking-wide">{p.category}</span>
              </div>
              <button
                onClick={() => handleDelete(p.id)}
                className="p-2 text-charcoal-500 hover:text-red-400"
                title="Remove prompt"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
