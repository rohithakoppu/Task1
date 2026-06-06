import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { skillsAPI } from '../lib/api';
import type { Skill } from '../types';

const categories = ['All', 'Programming Languages', 'Web Development', 'AI/ML', 'Tools', 'Core Subjects'];

const fallbackSkills: Skill[] = [
  { _id: '1', name: 'Java', category: 'Programming Languages', proficiency: 78, color: '#F89820', order: 1 },
  { _id: '2', name: 'Python', category: 'Programming Languages', proficiency: 75, color: '#3776AB', order: 2 },
  { _id: '3', name: 'C++', category: 'Programming Languages', proficiency: 72, color: '#00599C', order: 3 },
  { _id: '4', name: 'C', category: 'Programming Languages', proficiency: 70, color: '#A8B9CC', order: 4 },
  { _id: '5', name: 'HTML', category: 'Web Development', proficiency: 90, color: '#E34F26', order: 1 },
  { _id: '6', name: 'CSS', category: 'Web Development', proficiency: 88, color: '#1572B6', order: 2 },
  { _id: '7', name: 'JavaScript', category: 'Web Development', proficiency: 82, color: '#F7DF1E', order: 3 },
  { _id: '8', name: 'Responsive Design', category: 'Web Development', proficiency: 85, color: '#8B5CF6', order: 4 },
  { _id: '9', name: 'Prompt Engineering', category: 'AI/ML', proficiency: 85, color: '#8B5CF6', order: 1 },
  { _id: '10', name: 'AI Assisted Dev', category: 'AI/ML', proficiency: 88, color: '#EC4899', order: 2 },
  { _id: '11', name: 'AI Workflow Design', category: 'AI/ML', proficiency: 80, color: '#60A5FA', order: 3 },
  { _id: '12', name: 'VS Code', category: 'Tools', proficiency: 92, color: '#007ACC', order: 1 },
  { _id: '13', name: 'Git', category: 'Tools', proficiency: 80, color: '#F05032', order: 2 },
  { _id: '14', name: 'GitHub', category: 'Tools', proficiency: 82, color: '#6E40C9', order: 3 },
  { _id: '15', name: 'Data Structures', category: 'Core Subjects', proficiency: 80, color: '#10B981', order: 1 },
  { _id: '16', name: 'DBMS', category: 'Core Subjects', proficiency: 75, color: '#3B82F6', order: 2 },
  { _id: '17', name: 'Operating Systems', category: 'Core Subjects', proficiency: 72, color: '#EC4899', order: 3 },
];

const aiTools = [
  { name: 'Claude (Anthropic)', icon: '🤖', desc: 'Advanced AI assistant' },
  { name: 'ChatGPT (OpenAI)', icon: '💬', desc: 'Conversational AI' },
  { name: 'Gemini (Google)', icon: '✨', desc: 'Multimodal AI' },
  { name: 'Flow AI', icon: '🌊', desc: 'AI workflow tool' },
  { name: 'GitHub Copilot', icon: '👨‍💻', desc: 'AI code completion' },
  { name: 'Midjourney', icon: '🎨', desc: 'AI image generation' },
];

function SkillBar({ skill, index, inView }: { skill: Skill; index: number; inView: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ delay: index * 0.06 }}
      className="glass rounded-2xl p-5 card-hover group"
    >
      <div className="flex items-center justify-between mb-3">
        <span className="font-medium text-text-primary group-hover:text-primary-300 transition-colors">
          {skill.name}
        </span>
        <span className="text-xs font-bold px-2 py-0.5 rounded-full" style={{ color: skill.color, background: `${skill.color}15` }}>
          {skill.proficiency}%
        </span>
      </div>
      <div className="progress-bar">
        <motion.div
          className="progress-fill"
          initial={{ width: 0 }}
          animate={inView ? { width: `${skill.proficiency}%` } : { width: 0 }}
          transition={{ duration: 1.2, delay: index * 0.06 + 0.2, ease: [0.4, 0, 0.2, 1] }}
          style={{ background: `linear-gradient(90deg, ${skill.color}80, ${skill.color})` }}
        />
      </div>
    </motion.div>
  );
}

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [skills, setSkills] = useState<Skill[]>([]);
  const [ref, inView] = useInView({ threshold: 0.05, triggerOnce: true });

  useEffect(() => {
    skillsAPI.getAll().then(res => setSkills(res.data.data?.length ? res.data.data : fallbackSkills)).catch(() => setSkills(fallbackSkills));
  }, []);

  const filtered = activeCategory === 'All' ? skills : skills.filter(s => s.category === activeCategory);
  const grouped = filtered.reduce((acc, skill) => {
    if (!acc[skill.category]) acc[skill.category] = [];
    acc[skill.category].push(skill);
    return acc;
  }, {} as Record<string, Skill[]>);

  return (
    <div className="pt-28 pb-24 px-6 lg:px-16 max-w-7xl mx-auto" ref={ref}>
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
        <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 mb-4">
          <div className="glow-dot w-1.5 h-1.5" />
          <span className="text-xs font-medium text-primary-400 uppercase tracking-wider">SKILLS & EXPERTISE</span>
        </div>
        <h1 className="section-title text-4xl md:text-5xl mb-4">Technical Arsenal</h1>
        <p className="text-text-secondary max-w-xl mx-auto">
          Technologies and tools I've mastered through academic study, personal projects, and continuous learning.
        </p>
      </motion.div>

      {/* Category Filter */}
      <div className="flex flex-wrap justify-center gap-2 mb-12">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
              activeCategory === cat
                ? 'bg-gradient-primary text-white shadow-glow'
                : 'glass text-text-secondary hover:text-text-primary hover:border-primary-500/20'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Skills Grid */}
      {activeCategory === 'All' ? (
        <div className="space-y-12">
          {Object.entries(grouped).map(([cat, catSkills]) => (
            <div key={cat}>
              <div className="flex items-center gap-3 mb-6">
                <div className="h-px flex-1 bg-white/5" />
                <h3 className="text-sm font-semibold text-text-muted uppercase tracking-wider">{cat}</h3>
                <div className="h-px flex-1 bg-white/5" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {catSkills.map((skill, i) => <SkillBar key={skill._id} skill={skill} index={i} inView={inView} />)}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((skill, i) => <SkillBar key={skill._id} skill={skill} index={i} inView={inView} />)}
        </div>
      )}

      {/* AI Tools Section */}
      <div className="mt-20">
        <div className="text-center mb-10">
          <h2 className="section-title mb-3">AI Tools Experience</h2>
          <p className="text-text-secondary">AI platforms I actively use to enhance productivity and learning</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {aiTools.map((tool, i) => (
            <motion.div
              key={tool.name}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: i * 0.08 }}
              className="glass rounded-2xl p-5 text-center card-hover"
            >
              <div className="text-3xl mb-3">{tool.icon}</div>
              <div className="text-sm font-medium text-text-primary leading-tight">{tool.name}</div>
              <div className="text-xs text-text-muted mt-1">{tool.desc}</div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        className="mt-20 glass rounded-3xl p-10"
        style={{ background: 'linear-gradient(135deg, rgba(139,92,246,0.08), rgba(236,72,153,0.05))' }}
      >
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { value: '9.2', label: 'CGPA', color: '#F59E0B' },
            { value: '10+', label: 'Projects Built', color: '#8B5CF6' },
            { value: '5+', label: 'AI Tools Used', color: '#EC4899' },
            { value: '2+', label: 'Years Coding', color: '#60A5FA' },
          ].map(stat => (
            <div key={stat.label}>
              <div className="text-4xl font-display font-black mb-2" style={{ color: stat.color }}>{stat.value}</div>
              <div className="text-text-muted text-sm">{stat.label}</div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
