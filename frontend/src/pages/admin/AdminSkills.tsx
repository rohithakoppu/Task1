import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiPlus, HiPencil, HiTrash, HiX } from 'react-icons/hi';
import { skillsAPI } from '../../lib/api';
import type { Skill } from '../../types';

const CATEGORIES = ['Programming Languages', 'Web Development', 'Backend', 'Database', 'AI/ML', 'Tools', 'Core Subjects', 'Other'];
const emptyForm = { name: '', category: 'Programming Languages' as Skill['category'], proficiency: 80, color: '#8B5CF6', order: 0 };

export default function AdminSkills() {
  const [skills, setSkills] = useState<Skill[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState<Skill | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const fetch = async () => {
    const res = await skillsAPI.getAll();
    setSkills(res.data.data || []);
  };

  useEffect(() => { fetch(); }, []);

  const openAdd = () => { setEditing(null); setForm(emptyForm); setShowModal(true); setError(''); };
  const openEdit = (s: Skill) => {
    setEditing(s);
    setForm({ name: s.name, category: s.category, proficiency: s.proficiency, color: s.color, order: s.order });
    setShowModal(true); setError('');
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true); setError('');
    try {
      if (editing) await skillsAPI.update(editing._id, form);
      else await skillsAPI.create(form);
      setShowModal(false);
      fetch();
    } catch (err: unknown) {
      setError((err as { response?: { data?: { message?: string } } }).response?.data?.message || 'Failed to save');
    } finally { setSaving(false); }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Delete this skill?')) return;
    await skillsAPI.delete(id);
    fetch();
  };

  const grouped = CATEGORIES.reduce((acc, cat) => {
    const catSkills = skills.filter(s => s.category === cat);
    if (catSkills.length > 0) acc[cat] = catSkills;
    return acc;
  }, {} as Record<string, Skill[]>);

  const inputClass = "w-full glass rounded-xl px-4 py-3 text-sm text-text-primary placeholder-text-muted border border-white/5 focus:border-primary-500/40 outline-none transition-all bg-transparent";

  return (
    <div className="max-w-5xl">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display font-bold text-2xl text-text-primary">Skills</h1>
          <p className="text-text-muted text-sm mt-1">Manage your technical skills</p>
        </div>
        <button onClick={openAdd} className="btn-primary"><HiPlus /> <span>Add Skill</span></button>
      </div>

      {Object.entries(grouped).map(([cat, catSkills]) => (
        <div key={cat} className="mb-8">
          <h3 className="text-sm font-semibold text-text-muted uppercase tracking-wider mb-4">{cat}</h3>
          <div className="space-y-3">
            {catSkills.map(skill => (
              <div key={skill._id} className="glass rounded-xl p-4 flex items-center gap-4">
                <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ background: skill.color, boxShadow: `0 0 8px ${skill.color}60` }} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-sm font-medium text-text-primary">{skill.name}</span>
                    <span className="text-xs font-bold" style={{ color: skill.color }}>{skill.proficiency}%</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill transition-none" style={{ width: `${skill.proficiency}%`, background: `linear-gradient(90deg, ${skill.color}80, ${skill.color})` }} />
                  </div>
                </div>
                <div className="flex gap-1 flex-shrink-0">
                  <button onClick={() => openEdit(skill)} className="p-1.5 glass rounded-lg text-text-muted hover:text-primary-400 transition-colors"><HiPencil size={14} /></button>
                  <button onClick={() => handleDelete(skill._id)} className="p-1.5 glass rounded-lg text-text-muted hover:text-red-400 transition-colors"><HiTrash size={14} /></button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}

      {skills.length === 0 && (
        <div className="text-center py-20">
          <div className="text-5xl mb-4">⚡</div>
          <p className="text-text-muted mb-6">No skills yet. Add your first skill!</p>
          <button onClick={openAdd} className="btn-primary"><HiPlus /> <span>Add Skill</span></button>
        </div>
      )}

      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 20 }}
              className="glass-strong rounded-3xl w-full max-w-md p-8"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-display font-bold text-lg text-text-primary">{editing ? 'Edit Skill' : 'Add Skill'}</h2>
                <button onClick={() => setShowModal(false)} className="w-8 h-8 glass rounded-lg flex items-center justify-center text-text-muted hover:text-text-primary"><HiX size={16} /></button>
              </div>
              <form onSubmit={handleSave} className="space-y-4">
                <div>
                  <label className="text-xs text-text-muted mb-1.5 block">Skill Name *</label>
                  <input className={inputClass} value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} required placeholder="JavaScript" />
                </div>
                <div>
                  <label className="text-xs text-text-muted mb-1.5 block">Category *</label>
                  <select className={inputClass} value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value as Skill['category'] }))}>
                    {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-xs text-text-muted mb-1.5 block">Proficiency: {form.proficiency}%</label>
                  <input type="range" min={0} max={100} value={form.proficiency}
                    onChange={e => setForm(f => ({ ...f, proficiency: parseInt(e.target.value) }))}
                    className="w-full accent-violet-500" />
                </div>
                <div>
                  <label className="text-xs text-text-muted mb-1.5 block">Accent Color</label>
                  <div className="flex items-center gap-3">
                    <input type="color" value={form.color} onChange={e => setForm(f => ({ ...f, color: e.target.value }))} className="w-12 h-10 rounded-lg cursor-pointer bg-transparent border-0" />
                    <input className={`${inputClass} flex-1`} value={form.color} onChange={e => setForm(f => ({ ...f, color: e.target.value }))} placeholder="#8B5CF6" />
                  </div>
                </div>
                <div>
                  <label className="text-xs text-text-muted mb-1.5 block">Display Order</label>
                  <input type="number" className={inputClass} value={form.order} onChange={e => setForm(f => ({ ...f, order: parseInt(e.target.value) }))} />
                </div>
                {error && <p className="text-red-400 text-sm">{error}</p>}
                <div className="flex gap-3 pt-2">
                  <button type="submit" disabled={saving} className="btn-primary flex-1 justify-center">
                    <span>{saving ? 'Saving...' : editing ? 'Update' : 'Add Skill'}</span>
                  </button>
                  <button type="button" onClick={() => setShowModal(false)} className="btn-secondary px-5">Cancel</button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
