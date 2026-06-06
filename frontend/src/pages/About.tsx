import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Link } from 'react-router-dom';
import { HiDownload, HiAcademicCap, HiLightningBolt, HiHeart } from 'react-icons/hi';
import { RiBrainLine, RiCodeSSlashLine, RiRocketLine, RiTeamLine } from 'react-icons/ri';
import { PROFILE_IMAGE_FULL } from '../lib/utils';

const traits = [
  { icon: RiBrainLine, label: 'Analytical Thinker', desc: 'Strong logical reasoning and structured problem-solving approach.' },
  { icon: RiCodeSSlashLine, label: 'Fast Learner', desc: 'Quickly adapts to new technologies, frameworks, and paradigms.' },
  { icon: RiRocketLine, label: 'Builder Mindset', desc: 'Loves turning ideas into working, real-world applications.' },
  { icon: RiTeamLine, label: 'Team Player', desc: 'Collaborative spirit with strong communication skills.' },
];

const timeline = [
  {
    year: '2021',
    title: 'Intermediate — MPC',
    institution: 'Akshara Junior College',
    detail: 'Scored 958/1000 in Mathematics, Physics, and Chemistry.',
    icon: '🎓',
  },
  {
    year: '2023',
    title: 'B.Tech CSE — Started',
    institution: 'Currently 2nd Year',
    detail: 'Maintaining CGPA of 9.2. Diving deep into DSA, Web Dev, and AI.',
    icon: '💻',
  },
  {
    year: '2023',
    title: 'Started Web Development',
    institution: 'Self Learning',
    detail: 'Built first HTML/CSS/JS projects. Fell in love with creating for the web.',
    icon: '🌐',
  },
  {
    year: '2024',
    title: 'Discovered AI & Full Stack',
    institution: 'Personal Projects',
    detail: 'Started building with React, Node.js, and AI tools. Created 10+ projects.',
    icon: '🤖',
  },
  {
    year: '2025+',
    title: 'Building Future',
    institution: 'Aspiring AI Engineer',
    detail: 'Goal: Become a strong AI Engineer & Full Stack Developer at top tech companies.',
    icon: '🚀',
  },
];

export default function About() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <div className="pt-28 pb-24 px-6 lg:px-16 max-w-7xl mx-auto">
      {/* Hero About */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 mb-6">
            <div className="glow-dot w-1.5 h-1.5" />
            <span className="text-xs font-medium text-primary-400 uppercase tracking-wider">ABOUT ME</span>
          </div>
          <h1 className="section-title text-4xl md:text-5xl mb-6">
            Crafting Digital<br />
            <span className="gradient-text">Experiences</span>
          </h1>
          <div className="space-y-4 text-text-secondary leading-relaxed mb-8">
            <p>
              I'm <strong className="text-text-primary">Koppu Rohitha</strong>, a Computer Science Engineering student
              from Nandigama, Andhra Pradesh with a CGPA of <strong className="text-primary-400">9.2</strong>.
              My journey into programming started with curiosity — and quickly grew into passion.
            </p>
            <p>
              I'm deeply fascinated by <strong className="text-text-primary">Artificial Intelligence</strong> and its
              potential to transform industries. I love building full-stack web applications that are not just
              functional, but beautifully crafted and user-focused.
            </p>
            <p>
              Beyond code, I think like a <strong className="text-text-primary">startup founder</strong> — always
              asking "how can we solve this better?" and "what would make this product 10x more impactful?".
              I'm driven by innovation, continuous learning, and a strong desire to make a meaningful impact.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 mb-8">
            {['B.Tech CSE Student', '9.2 CGPA', 'AI Enthusiast', 'Full Stack Dev', 'Problem Solver'].map(tag => (
              <span key={tag} className="glass rounded-full px-4 py-1.5 text-xs font-medium text-primary-300 border border-primary-500/20">
                {tag}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap gap-4">
            <a href="/resume" className="btn-primary">
              <HiDownload />
              <span>Download Resume</span>
            </a>
            <Link to="/contact" className="btn-secondary">
              <span>Get In Touch</span>
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative"
        >
          <div className="relative w-full max-w-sm mx-auto">
            <div className="absolute inset-0 bg-gradient-glow opacity-50 blur-2xl" />
            <div className="relative glass rounded-3xl overflow-hidden border border-primary-500/20 shadow-glow">
              <img
                src={PROFILE_IMAGE_FULL}
                alt="Koppu Rohitha"
                className="w-full aspect-[3/4] object-cover"
                style={{ objectPosition: '50% 2%' }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <div className="glass rounded-2xl p-4">
                  <div className="font-display font-bold text-text-primary text-lg">Koppu Rohitha</div>
                  <div className="text-primary-400 text-sm">CSE Student · 2nd Year</div>
                  <div className="flex items-center gap-2 mt-2">
                    <div className="glow-dot w-2 h-2" />
                    <span className="text-xs text-text-muted">Available for internships</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Personality Traits */}
      <div className="mb-24" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-12"
        >
          <h2 className="section-title mb-3">Who I Am</h2>
          <p className="text-text-secondary">The qualities that define my approach to work and life</p>
        </motion.div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {traits.map(({ icon: Icon, label, desc }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1 }}
              className="glass rounded-2xl p-6 card-hover text-center"
            >
              <div className="w-12 h-12 rounded-2xl bg-gradient-primary mx-auto mb-4 flex items-center justify-center shadow-glow">
                <Icon size={22} className="text-white" />
              </div>
              <h3 className="font-semibold text-text-primary mb-2">{label}</h3>
              <p className="text-text-secondary text-sm leading-relaxed">{desc}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Education Timeline */}
      <div className="mb-24">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 mb-4">
            <HiAcademicCap className="text-primary-400" size={14} />
            <span className="text-xs font-medium text-primary-400 uppercase tracking-wider">MY JOURNEY</span>
          </div>
          <h2 className="section-title">Education & Milestones</h2>
        </div>
        <div className="relative max-w-3xl mx-auto">
          <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-primary-500/50 via-secondary-500/30 to-transparent" />
          <div className="space-y-8">
            {timeline.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: i * 0.12 }}
                className="flex gap-6 pl-0"
              >
                <div className="relative flex-shrink-0">
                  <div className="w-12 h-12 rounded-full glass border border-primary-500/30 flex items-center justify-center text-xl z-10 relative">
                    {item.icon}
                  </div>
                </div>
                <div className="glass rounded-2xl p-5 flex-1 card-hover">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-bold text-primary-400 font-mono">{item.year}</span>
                  </div>
                  <h3 className="font-semibold text-text-primary mb-1">{item.title}</h3>
                  <div className="text-secondary-400 text-xs font-medium mb-2">{item.institution}</div>
                  <p className="text-text-secondary text-sm">{item.detail}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Mission */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        className="glass rounded-3xl p-10 lg:p-14 text-center"
        style={{ background: 'linear-gradient(135deg, rgba(139,92,246,0.08), rgba(236,72,153,0.05))' }}
      >
        <div className="text-4xl mb-6">
          <HiHeart className="text-secondary-500 mx-auto" />
        </div>
        <h2 className="section-title mb-4">My Mission</h2>
        <p className="text-text-secondary leading-relaxed max-w-2xl mx-auto text-lg">
          To leverage technology — especially AI — to build solutions that matter. I want to grow into
          a world-class software engineer who creates products people love, solves problems at scale,
          and contributes meaningfully to the future of technology.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link to="/projects" className="btn-primary">
            <HiLightningBolt />
            <span>See My Work</span>
          </Link>
          <Link to="/skills" className="btn-secondary">
            <span>My Skills</span>
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
