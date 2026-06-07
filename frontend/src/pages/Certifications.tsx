import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaExternalLinkAlt, FaCertificate } from 'react-icons/fa';
import { certificationsAPI } from '../lib/api';
import type { Certification } from '../types';
import { formatMonthYear } from '../lib/utils';

const CATEGORIES = ['All', 'Course', 'AI', 'Programming', 'Hackathon', 'Internship', 'Achievement'];

const fallbackCerts: Certification[] = [
  { _id: '1', title: 'Python for Everybody', issuer: 'Coursera / University of Michigan', issueDate: '2024-01-01', category: 'Course', description: 'Comprehensive Python programming specialization covering data structures, web scraping, and databases.', featured: true, order: 1 },
  { _id: '2', title: 'Responsive Web Design', issuer: 'freeCodeCamp', issueDate: '2024-03-01', category: 'Course', description: '300 hours certification in HTML, CSS, Flexbox, Grid, and responsive design principles.', featured: true, order: 2 },
  { _id: '3', title: 'AI Fundamentals', issuer: 'Google / Coursera', issueDate: '2024-06-01', category: 'AI', description: 'Foundations of AI, Machine Learning, and Neural Networks with Google Cloud.', featured: true, order: 3 },
  { _id: '4', title: 'JavaScript Algorithms & Data Structures', issuer: 'freeCodeCamp', issueDate: '2024-02-01', category: 'Programming', description: 'Core JavaScript, ES6+, algorithms, OOP, and functional programming.', featured: false, order: 4 },
  { _id: '5', title: 'Prompt Engineering for Developers', issuer: 'DeepLearning.AI', issueDate: '2024-08-01', category: 'AI', description: 'Advanced prompt engineering techniques with ChatGPT and other LLMs.', featured: false, order: 5 },
];

const categoryColors: Record<string, string> = {
  'Course': '#3B82F6',
  'AI': '#D6447D',
  'Programming': '#F59E0B',
  'Hackathon': '#9C2F55',
  'Internship': '#10B981',
  'Achievement': '#F97316',
  'Other': '#9CA3AF',
};

export default function Certifications() {
  const [certs, setCerts] = useState<Certification[]>([]);
  const [category, setCategory] = useState('All');
  const [ref, inView] = useInView({ threshold: 0.05, triggerOnce: true });

  useEffect(() => {
    certificationsAPI.getAll()
      .then(res => setCerts(res.data.data?.length ? res.data.data : fallbackCerts))
      .catch(() => setCerts(fallbackCerts));
  }, []);

  const filtered = category === 'All' ? certs : certs.filter(c => c.category === category);

  return (
    <div className="pt-28 pb-24 px-6 lg:px-16 max-w-7xl mx-auto" ref={ref}>
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
        <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 mb-4">
          <FaCertificate className="text-primary-400" size={12} />
          <span className="text-xs font-medium text-primary-400 uppercase tracking-wider">ACHIEVEMENTS</span>
        </div>
        <h1 className="section-title text-4xl md:text-5xl mb-4">Certifications</h1>
        <p className="text-text-secondary max-w-xl mx-auto">
          Courses, programs, and achievements that mark my continuous learning journey.
        </p>
      </motion.div>

      {/* Filter */}
      <div className="flex flex-wrap justify-center gap-2 mb-12">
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

      {/* Grid */}
      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((cert, i) => {
          const color = categoryColors[cert.category] || '#9CA3AF';
          return (
            <motion.div
              key={cert._id}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.08 }}
              className="glass rounded-2xl p-6 card-hover group relative overflow-hidden"
            >
              {cert.featured && (
                <div className="absolute top-4 right-4">
                  <span className="text-xs bg-yellow-500/20 text-yellow-400 border border-yellow-500/30 px-2 py-0.5 rounded-full">★ Featured</span>
                </div>
              )}
              {/* Icon */}
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4"
                style={{ background: `${color}20`, border: `1px solid ${color}30` }}>
                <FaCertificate style={{ color }} size={22} />
              </div>

              {/* Category */}
              <span className="text-xs font-semibold px-2.5 py-1 rounded-full mb-3 inline-block"
                style={{ background: `${color}15`, color }}>
                {cert.category}
              </span>

              <h3 className="font-display font-bold text-text-primary mb-1.5 group-hover:text-primary-300 transition-colors leading-tight">
                {cert.title}
              </h3>
              <div className="text-secondary-400 text-sm font-medium mb-2">{cert.issuer}</div>
              <div className="text-text-muted text-xs mb-3">{formatMonthYear(cert.issueDate)}</div>

              {cert.description && (
                <p className="text-text-secondary text-sm leading-relaxed mb-4 line-clamp-2">{cert.description}</p>
              )}

              {cert.credentialUrl && (
                <a
                  href={cert.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs text-primary-400 hover:text-primary-300 transition-colors font-medium"
                >
                  <FaExternalLinkAlt size={10} /> View Credential
                </a>
              )}
            </motion.div>
          );
        })}
      </motion.div>

      {filtered.length === 0 && (
        <div className="text-center py-20 text-text-muted">
          <div className="text-5xl mb-4">📜</div>
          <p>No certifications in this category yet.</p>
        </div>
      )}

      {/* Quote */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ delay: 0.5 }}
        className="mt-20 text-center"
      >
        <div className="text-6xl text-primary-500/30 font-serif leading-none mb-4">"</div>
        <p className="text-xl text-text-secondary italic max-w-2xl mx-auto">
          The beautiful thing about learning is that no one can take it away from you.
        </p>
        <div className="text-text-muted text-sm mt-3">— B.B. King</div>
      </motion.div>
    </div>
  );
}
