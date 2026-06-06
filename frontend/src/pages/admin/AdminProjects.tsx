import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiPlus, HiPencil, HiTrash, HiX, HiStar } from 'react-icons/hi';
import { projectsAPI } from '../../lib/api';
import type { Project } from '../../types';

type ProjectStatus = 'completed' | 'in-progress' | 'planned';
interface ProjectForm {
  title: string; description: string; longDescription: string; technologies: string;
  category: string; githubLink: string; liveLink: string; thumbnail: string;
  tags: string; featured: boolean; status: ProjectStatus; order: number;
}
const emptyForm: ProjectForm = {
  title: '', description: '', longDescription: '', technologies: '', category: 'Web Development',
  githubLink: '', liveLink: '', thumbnail: '', tags: '', featured: false, status: 'completed', order: 0,
};

const CATEGORIES = ['Web Development', 'Full Stack', 'Frontend', 'Backend', 'AI/ML', 'UI Design', 'Mobile', 'Other'];

export default function AdminProjects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState<Project | null>(null);
  const [form, setForm] = useState<ProjectForm>(emptyForm);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const fetchProjects = async () => {
    setLoading(true);
    try {
      const res = await projectsAPI.getAll({ limit: 50 });
      setProjects(res.data.data || []);
    } finally { setLoading(false); }
  };

  useEffect(() => { fetchProjects(); }, []);

  const openAdd = () => { setEditing(null); setForm(emptyForm); setShowModal(true); setError(''); };
  const openEdit = (p: Project) => {
    setEditing(p);
    setForm({
      title: p.title, description: p.description, longDescription: p.longDescription || '',
      technologies: p.technologies.join(', '), category: p.category, githubLink: p.githubLink || '',
      liveLink: p.liveLink || '', thumbnail: p.thumbnail || '', tags: p.tags.join(', '),
      featured: p.featured, status: p.status, order: p.order,
    });
    setShowModal(true); setError('');
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true); setError('');
    const data = {
      ...form,
      technologies: form.technologies.split(',').map(s => s.trim()).filter(Boolean),
      tags: form.tags.split(',').map(s => s.trim()).filter(Boolean),
    };
    try {
      if (editing) {
        await projectsAPI.update(editing._id, data);
      } else {
        await projectsAPI.create(data);
      }
      setShowModal(false);
      fetchProjects();
    } catch (err: unknown) {
      setError((err as { response?: { data?: { message?: string } } }).response?.data?.message || 'Failed to save project');
    } finally { setSaving(false); }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Delete this project?')) return;
    await projectsAPI.delete(id);
    fetchProjects();
  };

  const inputClass = "w-full glass rounded-xl px-4 py-3 text-sm text-text-primary placeholder-text-muted border border-white/5 focus:border-primary-500/40 outline-none transition-all bg-transparent";

  return (
    <div className="max-w-6xl">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display font-bold text-2xl text-text-primary">Projects</h1>
          <p className="text-text-muted text-sm mt-1">Manage your portfolio projects</p>
        </div>
        <button onClick={openAdd} className="btn-primary">
          <HiPlus /> <span>Add Project</span>
        </button>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[...Array(6)].map((_, i) => <div key={i} className="glass rounded-2xl h-44 animate-pulse" />)}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {projects.map(p => (
            <div key={p._id} className="glass rounded-2xl p-5 card-hover">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-text-primary truncate">{p.title}</h3>
                  <span className="text-xs text-primary-400">{p.category}</span>
                </div>
                <div className="flex gap-1 ml-2">
                  {p.featured && <HiStar className="text-yellow-400" size={16} />}
                  <button onClick={() => openEdit(p)} className="p-1.5 glass rounded-lg text-text-muted hover:text-primary-400 transition-colors">
                    <HiPencil size={14} />
                  </button>
                  <button onClick={() => handleDelete(p._id)} className="p-1.5 glass rounded-lg text-text-muted hover:text-red-400 transition-colors">
                    <HiTrash size={14} />
                  </button>
                </div>
              </div>
              <p className="text-text-secondary text-xs leading-relaxed line-clamp-2 mb-3">{p.description}</p>
              <div className="flex flex-wrap gap-1">
                {p.technologies.slice(0, 3).map(t => (
                  <span key={t} className="text-xs glass px-2 py-0.5 rounded-full text-text-muted">{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {projects.length === 0 && !loading && (
        <div className="text-center py-20">
          <div className="text-5xl mb-4">📁</div>
          <p className="text-text-muted mb-6">No projects yet. Add your first project!</p>
          <button onClick={openAdd} className="btn-primary"><HiPlus /> <span>Add Project</span></button>
        </div>
      )}

      {/* Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="glass-strong rounded-3xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
            >
              <div className="sticky top-0 glass border-b border-white/5 px-8 py-5 flex items-center justify-between rounded-t-3xl">
                <h2 className="font-display font-bold text-lg text-text-primary">
                  {editing ? 'Edit Project' : 'Add New Project'}
                </h2>
                <button onClick={() => setShowModal(false)} className="w-8 h-8 glass rounded-lg flex items-center justify-center text-text-muted hover:text-text-primary">
                  <HiX size={16} />
                </button>
              </div>
              <form onSubmit={handleSave} className="p-8 space-y-5">
                <div className="grid grid-cols-2 gap-4">
                  <div className="col-span-2">
                    <label className="text-xs text-text-muted mb-1.5 block">Project Title *</label>
                    <input className={inputClass} value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} required placeholder="My Awesome Project" />
                  </div>
                  <div className="col-span-2">
                    <label className="text-xs text-text-muted mb-1.5 block">Short Description *</label>
                    <textarea className={`${inputClass} resize-none`} rows={2} value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} required placeholder="Brief description..." />
                  </div>
                  <div className="col-span-2">
                    <label className="text-xs text-text-muted mb-1.5 block">Long Description</label>
                    <textarea className={`${inputClass} resize-none`} rows={3} value={form.longDescription} onChange={e => setForm(f => ({ ...f, longDescription: e.target.value }))} placeholder="Detailed description..." />
                  </div>
                  <div>
                    <label className="text-xs text-text-muted mb-1.5 block">Category *</label>
                    <select className={inputClass} value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value }))}>
                      {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="text-xs text-text-muted mb-1.5 block">Status</label>
                    <select className={inputClass} value={form.status} onChange={e => setForm(f => ({ ...f, status: e.target.value as ProjectStatus }))}>
                      <option value="completed">Completed</option>
                      <option value="in-progress">In Progress</option>
                      <option value="planned">Planned</option>
                    </select>
                  </div>
                  <div className="col-span-2">
                    <label className="text-xs text-text-muted mb-1.5 block">Technologies (comma separated) *</label>
                    <input className={inputClass} value={form.technologies} onChange={e => setForm(f => ({ ...f, technologies: e.target.value }))} placeholder="React, Node.js, MongoDB" />
                  </div>
                  <div className="col-span-2">
                    <label className="text-xs text-text-muted mb-1.5 block">Tags (comma separated)</label>
                    <input className={inputClass} value={form.tags} onChange={e => setForm(f => ({ ...f, tags: e.target.value }))} placeholder="AI, Full Stack, Portfolio" />
                  </div>
                  <div>
                    <label className="text-xs text-text-muted mb-1.5 block">GitHub Link</label>
                    <input className={inputClass} type="url" value={form.githubLink} onChange={e => setForm(f => ({ ...f, githubLink: e.target.value }))} placeholder="https://github.com/..." />
                  </div>
                  <div>
                    <label className="text-xs text-text-muted mb-1.5 block">Live Demo Link</label>
                    <input className={inputClass} type="url" value={form.liveLink} onChange={e => setForm(f => ({ ...f, liveLink: e.target.value }))} placeholder="https://myproject.vercel.app" />
                  </div>
                  <div className="col-span-2">
                    <label className="text-xs text-text-muted mb-1.5 block">Thumbnail Image URL</label>
                    <input className={inputClass} type="url" value={form.thumbnail} onChange={e => setForm(f => ({ ...f, thumbnail: e.target.value }))} placeholder="https://..." />
                  </div>
                  <div>
                    <label className="text-xs text-text-muted mb-1.5 block">Display Order</label>
                    <input className={inputClass} type="number" value={form.order} onChange={e => setForm(f => ({ ...f, order: parseInt(e.target.value) }))} />
                  </div>
                  <div className="flex items-center gap-3 pt-6">
                    <input type="checkbox" id="featured" checked={form.featured} onChange={e => setForm(f => ({ ...f, featured: e.target.checked }))} className="w-4 h-4 accent-violet-500" />
                    <label htmlFor="featured" className="text-sm text-text-secondary cursor-pointer">Featured Project</label>
                  </div>
                </div>
                {error && <p className="text-red-400 text-sm glass rounded-xl px-4 py-3 border border-red-500/20">{error}</p>}
                <div className="flex gap-3 pt-2">
                  <button type="submit" disabled={saving} className="btn-primary flex-1 justify-center">
                    <span>{saving ? 'Saving...' : editing ? 'Update Project' : 'Add Project'}</span>
                  </button>
                  <button type="button" onClick={() => setShowModal(false)} className="btn-secondary px-6">Cancel</button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
