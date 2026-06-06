import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiPlus, HiPencil, HiTrash, HiX } from 'react-icons/hi';
import { FaCertificate } from 'react-icons/fa';
import { certificationsAPI } from '../../lib/api';
import type { Certification } from '../../types';
import { formatMonthYear } from '../../lib/utils';

const CATEGORIES = ['Course', 'Internship', 'Hackathon', 'AI', 'Programming', 'Achievement', 'Other'];
const emptyForm = { title: '', issuer: '', issueDate: '', credentialUrl: '', image: '', category: 'Course', description: '', featured: false, order: 0 };

export default function AdminCertifications() {
  const [certs, setCerts] = useState<Certification[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState<Certification | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const fetchCerts = async () => {
    const res = await certificationsAPI.getAll();
    setCerts(res.data.data || []);
  };

  useEffect(() => { fetchCerts(); }, []);

  const openAdd = () => { setEditing(null); setForm(emptyForm); setShowModal(true); setError(''); };
  const openEdit = (c: Certification) => {
    setEditing(c);
    setForm({
      title: c.title, issuer: c.issuer,
      issueDate: c.issueDate ? c.issueDate.slice(0, 10) : '',
      credentialUrl: c.credentialUrl || '', image: c.image || '',
      category: c.category, description: c.description || '',
      featured: c.featured, order: c.order,
    });
    setShowModal(true); setError('');
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true); setError('');
    try {
      if (editing) await certificationsAPI.update(editing._id, form);
      else await certificationsAPI.create(form);
      setShowModal(false);
      fetchCerts();
    } catch (err: unknown) {
      setError((err as { response?: { data?: { message?: string } } }).response?.data?.message || 'Failed to save');
    } finally { setSaving(false); }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Delete this certification?')) return;
    await certificationsAPI.delete(id);
    fetchCerts();
  };

  const inputClass = "w-full glass rounded-xl px-4 py-3 text-sm text-text-primary placeholder-text-muted border border-white/5 focus:border-primary-500/40 outline-none transition-all bg-transparent";

  return (
    <div className="max-w-5xl">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display font-bold text-2xl text-text-primary">Certifications</h1>
          <p className="text-text-muted text-sm mt-1">Manage your certificates and achievements</p>
        </div>
        <button onClick={openAdd} className="btn-primary"><HiPlus /> <span>Add Certificate</span></button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {certs.map(cert => (
          <div key={cert._id} className="glass rounded-2xl p-5 card-hover">
            <div className="flex items-start justify-between mb-3">
              <div className="w-10 h-10 rounded-xl bg-primary-500/20 flex items-center justify-center">
                <FaCertificate className="text-primary-400" size={18} />
              </div>
              <div className="flex gap-1">
                {cert.featured && <span className="text-xs text-yellow-400">★</span>}
                <button onClick={() => openEdit(cert)} className="p-1.5 glass rounded-lg text-text-muted hover:text-primary-400 transition-colors"><HiPencil size={14} /></button>
                <button onClick={() => handleDelete(cert._id)} className="p-1.5 glass rounded-lg text-text-muted hover:text-red-400 transition-colors"><HiTrash size={14} /></button>
              </div>
            </div>
            <span className="text-xs bg-primary-500/15 text-primary-300 px-2 py-0.5 rounded-full border border-primary-500/20 mb-2 inline-block">
              {cert.category}
            </span>
            <h3 className="font-semibold text-text-primary text-sm mb-1 leading-tight">{cert.title}</h3>
            <p className="text-secondary-400 text-xs mb-1">{cert.issuer}</p>
            <p className="text-text-muted text-xs">{formatMonthYear(cert.issueDate)}</p>
          </div>
        ))}
      </div>

      {certs.length === 0 && (
        <div className="text-center py-20">
          <div className="text-5xl mb-4">🏆</div>
          <p className="text-text-muted mb-6">No certifications yet. Add your first certificate!</p>
          <button onClick={openAdd} className="btn-primary"><HiPlus /> <span>Add Certificate</span></button>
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
              className="glass-strong rounded-3xl w-full max-w-lg max-h-[90vh] overflow-y-auto"
            >
              <div className="sticky top-0 glass border-b border-white/5 px-8 py-5 flex items-center justify-between rounded-t-3xl">
                <h2 className="font-display font-bold text-lg text-text-primary">{editing ? 'Edit Certificate' : 'Add Certificate'}</h2>
                <button onClick={() => setShowModal(false)} className="w-8 h-8 glass rounded-lg flex items-center justify-center text-text-muted hover:text-text-primary"><HiX size={16} /></button>
              </div>
              <form onSubmit={handleSave} className="p-8 space-y-4">
                <div>
                  <label className="text-xs text-text-muted mb-1.5 block">Title *</label>
                  <input className={inputClass} value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} required placeholder="Python for Everybody" />
                </div>
                <div>
                  <label className="text-xs text-text-muted mb-1.5 block">Issuer *</label>
                  <input className={inputClass} value={form.issuer} onChange={e => setForm(f => ({ ...f, issuer: e.target.value }))} required placeholder="Coursera / University of Michigan" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs text-text-muted mb-1.5 block">Issue Date *</label>
                    <input type="date" className={inputClass} value={form.issueDate} onChange={e => setForm(f => ({ ...f, issueDate: e.target.value }))} required />
                  </div>
                  <div>
                    <label className="text-xs text-text-muted mb-1.5 block">Category</label>
                    <select className={inputClass} value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value }))}>
                      {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>
                </div>
                <div>
                  <label className="text-xs text-text-muted mb-1.5 block">Credential URL</label>
                  <input type="url" className={inputClass} value={form.credentialUrl} onChange={e => setForm(f => ({ ...f, credentialUrl: e.target.value }))} placeholder="https://coursera.org/verify/..." />
                </div>
                <div>
                  <label className="text-xs text-text-muted mb-1.5 block">Certificate Image URL</label>
                  <input type="url" className={inputClass} value={form.image} onChange={e => setForm(f => ({ ...f, image: e.target.value }))} placeholder="https://..." />
                </div>
                <div>
                  <label className="text-xs text-text-muted mb-1.5 block">Description</label>
                  <textarea className={`${inputClass} resize-none`} rows={3} value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} placeholder="Brief description..." />
                </div>
                <div className="flex items-center gap-3">
                  <input type="checkbox" id="cert-featured" checked={form.featured} onChange={e => setForm(f => ({ ...f, featured: e.target.checked }))} className="w-4 h-4 accent-violet-500" />
                  <label htmlFor="cert-featured" className="text-sm text-text-secondary cursor-pointer">Featured Certificate</label>
                </div>
                {error && <p className="text-red-400 text-sm">{error}</p>}
                <div className="flex gap-3 pt-2">
                  <button type="submit" disabled={saving} className="btn-primary flex-1 justify-center">
                    <span>{saving ? 'Saving...' : editing ? 'Update' : 'Add Certificate'}</span>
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
