import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt, FaTimes } from 'react-icons/fa';
import { HiSearch } from 'react-icons/hi';
import { projectsAPI } from '../lib/api';
import type { Project } from '../types';
import { getCategoryColor } from '../lib/utils';

const CATEGORIES = ['All', 'Web Development', 'Full Stack', 'Frontend', 'Backend', 'AI/ML', 'UI Design', 'Other'];

const fallbackProjects: Project[] = [
  {
    _id: '1', title: 'AI Chatbot Assistant', description: 'Intelligent chatbot using OpenAI API and React with context-aware conversations and streaming responses.',
    longDescription: 'A full-featured AI chatbot application using React frontend and Node.js backend with OpenAI GPT integration.',
    technologies: ['React', 'Node.js', 'OpenAI API', 'Express'], category: 'AI/ML', tags: ['AI', 'Chatbot'], featured: true, status: 'completed', order: 1, images: [], createdAt: '', updatedAt: ''
  },
  {
    _id: '2', title: 'Full Stack Portfolio', description: 'Premium portfolio with admin dashboard, MongoDB, React TypeScript, and Framer Motion animations.',
    technologies: ['React', 'TypeScript', 'Node.js', 'MongoDB'], category: 'Full Stack', tags: ['Portfolio', 'MERN'], featured: true, status: 'completed', order: 2, images: [], createdAt: '', updatedAt: ''
  },
  {
    _id: '3', title: 'E-Commerce Platform', description: 'Full-stack MERN e-commerce with cart, authentication, payment flow, and admin panel.',
    technologies: ['React', 'Express', 'MongoDB'], category: 'Full Stack', tags: ['E-Commerce', 'MERN'], featured: true, status: 'completed', order: 3, images: [], createdAt: '', updatedAt: ''
  },
  {
    _id: '4', title: 'AirDraw Project', description: 'Creative drawing app using hand gesture recognition via webcam with Python and OpenCV.',
    technologies: ['Python', 'OpenCV', 'MediaPipe'], category: 'AI/ML', tags: ['Computer Vision', 'AI'], featured: false, status: 'completed', order: 4, images: [], createdAt: '', updatedAt: ''
  },
  {
    _id: '5', title: 'Interest Calculator', description: 'Clean web app to calculate simple and compound interest with real-time visual charts.',
    technologies: ['HTML', 'CSS', 'JavaScript'], category: 'Frontend', tags: ['Calculator', 'Finance'], featured: false, status: 'completed', order: 5, images: [], createdAt: '', updatedAt: ''
  },
  {
    _id: '6', title: 'College Mini Website', description: 'Responsive college information website with modern design and smooth navigation.',
    technologies: ['HTML', 'CSS', 'JavaScript'], category: 'Web Development', tags: ['College', 'Responsive'], featured: false, status: 'completed', order: 6, images: [], createdAt: '', updatedAt: ''
  },
];

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-md"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        className="glass-strong rounded-3xl p-8 max-w-2xl w-full max-h-[85vh] overflow-y-auto"
        onClick={e => e.stopPropagation()}
      >
        <div className="flex items-start justify-between mb-6">
          <div>
            <span className="text-xs font-semibold px-2.5 py-1 rounded-full mb-3 inline-block"
              style={{ background: `${getCategoryColor(project.category)}20`, color: getCategoryColor(project.category) }}>
              {project.category}
            </span>
            <h2 className="font-display font-bold text-2xl text-text-primary">{project.title}</h2>
          </div>
          <button onClick={onClose} className="w-8 h-8 glass rounded-lg flex items-center justify-center text-text-muted hover:text-text-primary">
            <FaTimes size={14} />
          </button>
        </div>
        <p className="text-text-secondary leading-relaxed mb-6">{project.longDescription || project.description}</p>
        <div className="mb-6">
          <h4 className="text-sm font-semibold text-text-muted uppercase tracking-wider mb-3">Technologies</h4>
          <div className="flex flex-wrap gap-2">
            {project.technologies.map(t => (
              <span key={t} className="glass text-xs px-3 py-1.5 rounded-full text-primary-300 border border-primary-500/20">{t}</span>
            ))}
          </div>
        </div>
        <div className="flex gap-4">
          {project.githubLink && (
            <a href={project.githubLink} target="_blank" rel="noopener noreferrer" className="btn-secondary text-sm py-2 px-5">
              <FaGithub /> <span>View Code</span>
            </a>
          )}
          {project.liveLink && (
            <a href={project.liveLink} target="_blank" rel="noopener noreferrer" className="btn-primary text-sm py-2 px-5">
              <FaExternalLinkAlt size={12} /> <span>Live Demo</span>
            </a>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Projects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    projectsAPI.getAll()
      .then(res => setProjects(res.data.data?.length ? res.data.data : fallbackProjects))
      .catch(() => setProjects(fallbackProjects))
      .finally(() => setLoading(false));
  }, []);

  const filtered = projects.filter(p => {
    const matchCat = category === 'All' || p.category === category;
    const q = search.toLowerCase();
    const matchSearch = !q || p.title.toLowerCase().includes(q) || p.description.toLowerCase().includes(q) || p.technologies.some(t => t.toLowerCase().includes(q));
    return matchCat && matchSearch;
  });

  return (
    <div className="pt-28 pb-24 px-6 lg:px-16 max-w-7xl mx-auto">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
        <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 mb-4">
          <div className="glow-dot w-1.5 h-1.5" />
          <span className="text-xs font-medium text-primary-400 uppercase tracking-wider">MY WORK</span>
        </div>
        <h1 className="section-title text-4xl md:text-5xl mb-4">Projects</h1>
        <p className="text-text-secondary max-w-xl mx-auto">Real projects built to solve real problems — from web apps to AI systems.</p>
      </motion.div>

      {/* Search & Filter */}
      <div className="mb-10 flex flex-col md:flex-row gap-4">
        <div className="relative flex-1 max-w-md">
          <HiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" size={16} />
          <input
            type="text"
            placeholder="Search projects..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full glass rounded-xl pl-10 pr-4 py-3 text-sm text-text-primary placeholder-text-muted border border-black/5 focus:border-primary-500/40 outline-none transition-all bg-transparent"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                category === cat ? 'bg-gradient-primary text-white shadow-glow' : 'glass text-text-secondary hover:text-text-primary'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Projects Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="glass rounded-2xl h-64 animate-pulse" />
          ))}
        </div>
      ) : (
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filtered.map((project, i) => (
              <motion.div
                key={project._id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ delay: i * 0.05 }}
                className="glass rounded-2xl overflow-hidden card-hover group cursor-pointer"
                onClick={() => setSelected(project)}
              >
                <div className="relative h-48 overflow-hidden"
                  style={{ background: `linear-gradient(135deg, ${getCategoryColor(project.category)}15, ${getCategoryColor(project.category)}05)` }}>
                  {project.thumbnail ? (
                    <img src={project.thumbnail} alt={project.title} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <span className="text-8xl font-black opacity-10 text-text-primary">{project.title[0]}</span>
                    </div>
                  )}
                  <div className="absolute top-3 left-3 flex gap-2">
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-full"
                      style={{ background: `${getCategoryColor(project.category)}25`, color: getCategoryColor(project.category), border: `1px solid ${getCategoryColor(project.category)}30` }}>
                      {project.category}
                    </span>
                    {project.featured && (
                      <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-yellow-500/20 text-yellow-400 border border-yellow-500/30">
                        ★ Featured
                      </span>
                    )}
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-display font-bold text-text-primary mb-2 group-hover:text-primary-400 transition-colors">{project.title}</h3>
                  <p className="text-text-secondary text-sm leading-relaxed mb-4 line-clamp-2">{project.description}</p>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.technologies.slice(0, 4).map(t => (
                      <span key={t} className="text-xs px-2 py-0.5 glass rounded-full text-text-muted border border-black/5">{t}</span>
                    ))}
                  </div>
                  <div className="flex gap-3 text-xs text-text-muted">
                    {project.githubLink && <span className="flex items-center gap-1"><FaGithub size={11} /> Code</span>}
                    {project.liveLink && <span className="flex items-center gap-1"><FaExternalLinkAlt size={10} /> Demo</span>}
                    <span className="ml-auto text-primary-400">Click to view →</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}

      {filtered.length === 0 && !loading && (
        <div className="text-center py-20 text-text-muted">
          <div className="text-5xl mb-4">🔍</div>
          <p>No projects found matching your criteria.</p>
        </div>
      )}

      <AnimatePresence>
        {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </div>
  );
}
