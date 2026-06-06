import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Link } from 'react-router-dom';
import { HiArrowRight } from 'react-icons/hi';
import { skillsAPI } from '../../lib/api';
import type { Skill } from '../../types';

const previewSkills = [
  { name: 'HTML', proficiency: 90, color: '#E34F26' },
  { name: 'CSS', proficiency: 88, color: '#1572B6' },
  { name: 'JavaScript', proficiency: 82, color: '#F7DF1E' },
  { name: 'React.js', proficiency: 80, color: '#61DAFB' },
  { name: 'Python', proficiency: 75, color: '#3776AB' },
  { name: 'Java', proficiency: 78, color: '#F89820' },
  { name: 'Prompt Engineering', proficiency: 85, color: '#8B5CF6' },
  { name: 'Git & GitHub', proficiency: 80, color: '#F05032' },
];

export default function SkillsPreview() {
  const [ref, inView] = useInView({ threshold: 0.2, triggerOnce: true });
  const [skills, setSkills] = useState<Skill[]>([]);

  useEffect(() => {
    skillsAPI.getAll().then(res => setSkills(res.data.data)).catch(() => {});
  }, []);

  const displaySkills = skills.length > 0
    ? skills.slice(0, 8).map(s => ({ name: s.name, proficiency: s.proficiency, color: s.color }))
    : previewSkills;

  return (
    <section className="py-24 px-6 lg:px-16 max-w-7xl mx-auto" ref={ref}>
      <div className="text-center mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 mb-4">
            <div className="glow-dot w-1.5 h-1.5" />
            <span className="text-xs font-medium text-primary-400 uppercase tracking-wider">MY SKILLS</span>
          </div>
          <h2 className="section-title mb-4">Technical Expertise</h2>
          <p className="text-text-secondary max-w-xl mx-auto">
            A curated set of skills I've developed through coursework, projects, and self-learning.
          </p>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
        {displaySkills.map((skill, index) => (
          <motion.div
            key={skill.name}
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: index * 0.08 }}
            className="glass rounded-2xl p-5 card-hover"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="font-medium text-text-primary text-sm">{skill.name}</span>
              <span className="text-xs font-bold" style={{ color: skill.color }}>{skill.proficiency}%</span>
            </div>
            <div className="progress-bar">
              <motion.div
                className="progress-fill"
                initial={{ width: 0 }}
                animate={inView ? { width: `${skill.proficiency}%` } : { width: 0 }}
                transition={{ duration: 1.2, delay: index * 0.08 + 0.3, ease: 'easeOut' }}
                style={{ background: `linear-gradient(90deg, ${skill.color}80, ${skill.color})` }}
              />
            </div>
          </motion.div>
        ))}
      </div>

      <div className="text-center">
        <Link to="/skills" className="btn-secondary inline-flex">
          <span>View All Skills</span>
          <HiArrowRight />
        </Link>
      </div>
    </section>
  );
}
