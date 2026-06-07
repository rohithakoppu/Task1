import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Link } from 'react-router-dom';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import { HiArrowRight } from 'react-icons/hi';
import { projectsAPI } from '../../lib/api';
import type { Project } from '../../types';
import { getCategoryColor } from '../../lib/utils';

const fallbackProjects: Partial<Project>[] = [
  {
    _id: '1',
    title: 'AI Chatbot Assistant',
    description: 'Intelligent chatbot using OpenAI API and React with context-aware conversations.',
    technologies: ['React', 'Node.js', 'OpenAI API'],
    category: 'AI/ML',
    tags: ['AI', 'Chatbot'],
    featured: true,
  },
  {
    _id: '2',
    title: 'Full Stack Portfolio',
    description: 'Premium portfolio with admin dashboard, MongoDB, React, and TypeScript.',
    technologies: ['React', 'TypeScript', 'MongoDB', 'Node.js'],
    category: 'Full Stack',
    tags: ['Portfolio', 'MERN'],
    featured: true,
  },
  {
    _id: '3',
    title: 'AirDraw Project',
    description: 'Drawing app using hand gesture recognition via webcam with Python & OpenCV.',
    technologies: ['Python', 'OpenCV', 'MediaPipe'],
    category: 'AI/ML',
    tags: ['Computer Vision', 'AI'],
    featured: true,
  },
];

export default function FeaturedProjects() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });
  const [projects, setProjects] = useState<Partial<Project>[]>([]);

  useEffect(() => {
    projectsAPI.getFeatured()
      .then(res => setProjects(res.data.data?.length > 0 ? res.data.data : fallbackProjects))
      .catch(() => setProjects(fallbackProjects));
  }, []);

  const displayProjects = projects.slice(0, 3);

  return (
    <section className="py-24 px-6 lg:px-16 max-w-7xl mx-auto" ref={ref}>
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-16 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 mb-4">
            <div className="glow-dot w-1.5 h-1.5" />
            <span className="text-xs font-medium text-primary-400 uppercase tracking-wider">FEATURED PROJECTS</span>
          </div>
          <h2 className="section-title">What I've Built</h2>
        </motion.div>
        <Link to="/projects" className="text-sm text-primary-400 hover:text-primary-300 flex items-center gap-1 transition-colors group whitespace-nowrap">
          View All Projects <HiArrowRight className="group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {displayProjects.map((project, index) => (
          <motion.div
            key={project._id}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: index * 0.15 }}
            className="glass rounded-2xl overflow-hidden card-hover group"
          >
            {/* Project Thumbnail */}
            <div className="relative h-44 overflow-hidden">
              <div
                className="absolute inset-0 flex items-center justify-center text-4xl font-bold opacity-10"
                style={{ background: `linear-gradient(135deg, ${getCategoryColor(project.category || '')}20, ${getCategoryColor(project.category || '')}05)` }}
              >
                {project.title?.[0]}
              </div>
              {project.thumbnail ? (
                <img src={project.thumbnail} alt={project.title} className="w-full h-full object-cover" />
              ) : (
                <div
                  className="w-full h-full flex items-center justify-center"
                  style={{ background: `linear-gradient(135deg, ${getCategoryColor(project.category || '')}15, transparent)` }}
                >
                  <span className="text-6xl font-black opacity-20 text-text-primary">
                    {project.title?.[0]}
                  </span>
                </div>
              )}
              {/* Category badge */}
              <div className="absolute top-3 left-3">
                <span
                  className="text-xs font-semibold px-2.5 py-1 rounded-full"
                  style={{
                    background: `${getCategoryColor(project.category || '')}20`,
                    color: getCategoryColor(project.category || ''),
                    border: `1px solid ${getCategoryColor(project.category || '')}30`,
                  }}
                >
                  {project.category}
                </span>
              </div>
            </div>

            <div className="p-5">
              <h3 className="font-display font-bold text-text-primary text-lg mb-2 group-hover:text-primary-400 transition-colors">
                {project.title}
              </h3>
              <p className="text-text-secondary text-sm leading-relaxed mb-4 line-clamp-2">
                {project.description}
              </p>

              {/* Tech Tags */}
              <div className="flex flex-wrap gap-1.5 mb-5">
                {project.technologies?.slice(0, 3).map(tech => (
                  <span key={tech} className="text-xs px-2 py-0.5 glass rounded-full text-text-muted border border-black/5">
                    {tech}
                  </span>
                ))}
              </div>

              {/* Links */}
              <div className="flex gap-3">
                {project.githubLink && (
                  <a
                    href={project.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-xs text-text-muted hover:text-primary-400 transition-colors"
                  >
                    <FaGithub size={13} /> Code
                  </a>
                )}
                {project.liveLink && (
                  <a
                    href={project.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-xs text-text-muted hover:text-accent-400 transition-colors"
                  >
                    <FaExternalLinkAlt size={11} /> Live Demo
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
