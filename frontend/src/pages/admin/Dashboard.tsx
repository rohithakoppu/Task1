import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { HiFolder, HiLightningBolt, HiAcademicCap, HiInbox, HiTrendingUp, HiArrowRight } from 'react-icons/hi';
import { projectsAPI, skillsAPI, certificationsAPI, messagesAPI } from '../../lib/api';

interface Stats {
  projects: number;
  skills: number;
  certifications: number;
  messages: number;
  unreadMessages: number;
}

export default function Dashboard() {
  const [stats, setStats] = useState<Stats>({ projects: 0, skills: 0, certifications: 0, messages: 0, unreadMessages: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.allSettled([
      projectsAPI.getAll(),
      skillsAPI.getAll(),
      certificationsAPI.getAll(),
      messagesAPI.getAll(),
    ]).then(([p, s, c, m]) => {
      setStats({
        projects: p.status === 'fulfilled' ? p.value.data.pagination?.total || 0 : 0,
        skills: s.status === 'fulfilled' ? s.value.data.data?.length || 0 : 0,
        certifications: c.status === 'fulfilled' ? c.value.data.data?.length || 0 : 0,
        messages: m.status === 'fulfilled' ? m.value.data.pagination?.total || 0 : 0,
        unreadMessages: m.status === 'fulfilled' ? m.value.data.unreadCount || 0 : 0,
      });
    }).finally(() => setLoading(false));
  }, []);

  const cards = [
    { label: 'Projects', value: stats.projects, icon: HiFolder, color: '#8B5CF6', path: '/admin/projects' },
    { label: 'Skills', value: stats.skills, icon: HiLightningBolt, color: '#3B82F6', path: '/admin/skills' },
    { label: 'Certifications', value: stats.certifications, icon: HiAcademicCap, color: '#10B981', path: '/admin/certifications' },
    { label: 'Messages', value: stats.messages, icon: HiInbox, color: '#EC4899', path: '/admin/messages', badge: stats.unreadMessages },
  ];

  const quickActions = [
    { label: 'Add New Project', path: '/admin/projects', desc: 'Upload project details & screenshots' },
    { label: 'Add Skill', path: '/admin/skills', desc: 'Add or update technical skills' },
    { label: 'Add Certification', path: '/admin/certifications', desc: 'Upload new certificates' },
    { label: 'View Messages', path: '/admin/messages', desc: `${stats.unreadMessages} unread messages` },
  ];

  return (
    <div className="max-w-6xl">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-10">
        <div className="flex items-center gap-3 mb-2">
          <HiTrendingUp className="text-primary-400" size={24} />
          <h1 className="font-display font-bold text-2xl text-text-primary">Dashboard</h1>
        </div>
        <p className="text-text-muted">Welcome back! Here's an overview of your portfolio.</p>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        {cards.map(({ label, value, icon: Icon, color, path, badge }, i) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
          >
            <Link to={path} className="glass rounded-2xl p-5 card-hover block group relative">
              {badge && badge > 0 ? (
                <div className="absolute top-3 right-3 w-5 h-5 rounded-full bg-secondary-500 flex items-center justify-center text-xs font-bold text-white">
                  {badge}
                </div>
              ) : null}
              <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4" style={{ background: `${color}20` }}>
                <Icon style={{ color }} size={20} />
              </div>
              {loading ? (
                <div className="h-8 w-12 bg-white/10 rounded animate-pulse mb-1" />
              ) : (
                <div className="text-3xl font-display font-black mb-1" style={{ color }}>{value}</div>
              )}
              <div className="text-text-muted text-sm">{label}</div>
            </Link>
          </motion.div>
        ))}
      </div>

      {/* Quick Actions */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
        <h2 className="font-semibold text-text-primary mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {quickActions.map((action) => (
            <Link key={action.label} to={action.path} className="glass rounded-2xl p-5 card-hover flex items-center justify-between group">
              <div>
                <div className="font-medium text-text-primary group-hover:text-primary-400 transition-colors">{action.label}</div>
                <div className="text-text-muted text-sm mt-0.5">{action.desc}</div>
              </div>
              <HiArrowRight className="text-text-muted group-hover:text-primary-400 group-hover:translate-x-1 transition-all flex-shrink-0" />
            </Link>
          ))}
        </div>
      </motion.div>

      {/* Portfolio Links */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="mt-10 glass rounded-2xl p-6"
        style={{ background: 'linear-gradient(135deg, rgba(139,92,246,0.08), rgba(236,72,153,0.04))' }}
      >
        <h3 className="font-semibold text-text-primary mb-2">Your Portfolio is Live</h3>
        <p className="text-text-muted text-sm mb-4">All changes made here are reflected on the public portfolio instantly.</p>
        <div className="flex gap-3">
          <Link to="/" target="_blank" className="btn-primary text-sm py-2 px-4">
            <span>View Portfolio</span>
          </Link>
          <Link to="/admin/projects" className="btn-secondary text-sm py-2 px-4">
            <span>Manage Content</span>
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
