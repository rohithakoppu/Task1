import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { TypeAnimation } from 'react-type-animation';
import { FaGithub, FaLinkedin, FaTwitter, FaInstagram, FaEnvelope } from 'react-icons/fa';
import { HiArrowRight, HiDownload } from 'react-icons/hi';
import { PROFILE_IMAGE } from '../../lib/utils';

const socialLinks = [
  { icon: FaGithub, href: 'https://github.com/rohithakoppu', label: 'GitHub' },
  { icon: FaLinkedin, href: 'https://linkedin.com/in/rohithakoppu', label: 'LinkedIn' },
  { icon: FaTwitter, href: 'https://twitter.com/rohithakoppu', label: 'Twitter' },
  { icon: FaInstagram, href: 'https://instagram.com/rohithakoppu', label: 'Instagram' },
  { icon: FaEnvelope, href: 'mailto:rohithakoppu2007@gmail.com', label: 'Email' },
];

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.2 } },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

export default function Hero() {
  return (
    <section className="min-h-[90vh] flex items-center px-6 lg:px-16 max-w-7xl mx-auto">
      <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

        {/* Left Content */}
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.div variants={item} className="flex items-center gap-3 mb-6">
            <div className="glow-dot" />
            <span className="text-sm font-medium text-primary-400 tracking-wider uppercase">
              Available for Opportunities
            </span>
          </motion.div>

          <motion.div variants={item}>
            <div className="text-text-secondary text-lg mb-2 font-medium">Hello, I'm</div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-bold leading-tight mb-4">
              <span className="text-text-primary">Koppu </span>
              <span className="gradient-text">Rohitha</span>
            </h1>
          </motion.div>

          <motion.div variants={item} className="text-xl md:text-2xl font-medium text-text-secondary mb-6 min-h-[2rem]">
            <TypeAnimation
              sequence={[
                'CSE Engineering Student', 2000,
                'AI Enthusiast', 2000,
                'Full Stack Developer', 2000,
                'Problem Solver', 2000,
                'Tech Innovator', 2000,
              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
              className="gradient-text-blue"
            />
          </motion.div>

          <motion.p variants={item} className="text-text-secondary leading-relaxed mb-8 max-w-lg">
            I build intelligent, responsive, and elegant web applications. Passionate about AI,
            Full Stack Development, and Data Science — with a strong academic foundation and a
            startup mindset.
          </motion.p>

          {/* Social Links */}
          <motion.div variants={item} className="flex gap-3 mb-8">
            {socialLinks.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="w-10 h-10 glass rounded-xl flex items-center justify-center text-text-muted hover:text-primary-400 hover:border-primary-500/30 transition-all hover:scale-110"
              >
                <Icon size={16} />
              </a>
            ))}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div variants={item} className="flex flex-wrap gap-4">
            <Link to="/contact" className="btn-primary">
              <span>Hire Me</span>
              <HiArrowRight />
            </Link>
            <Link to="/projects" className="btn-secondary">
              <span>View My Work</span>
            </Link>
            <a href="/resume" className="btn-secondary">
              <HiDownload />
              <span>Resume</span>
            </a>
          </motion.div>
        </motion.div>

        {/* Right Content - Profile Photo Only */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative flex items-center justify-center"
        >
          {/* Glow background */}
          <div className="absolute inset-0 bg-gradient-glow opacity-60" />

          {/* Outer rotating ring */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            className="absolute w-96 h-96 md:w-[420px] md:h-[420px] rounded-full border border-dashed border-primary-500/20"
          />

          {/* Inner rotating ring */}
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
            className="absolute w-80 h-80 md:w-[360px] md:h-[360px] rounded-full border border-dashed border-secondary-500/15"
          />

          {/* Profile Image — bigger */}
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            className="relative z-10 w-72 h-72 md:w-80 md:h-80 lg:w-[340px] lg:h-[340px] rounded-full overflow-hidden border-4 border-primary-500/40 shadow-glow-lg"
          >
            <img
              src={PROFILE_IMAGE}
              alt="Koppu Rohitha"
              className="w-full h-full object-cover"
              style={{ objectPosition: '50% 2%' }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary-900/20 to-transparent" />
          </motion.div>

          {/* Floating name badge below photo */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20"
          >
            <div className="glass-strong rounded-2xl px-6 py-3 text-center border border-primary-500/20 shadow-glow whitespace-nowrap">
              <div className="font-display font-bold text-text-primary text-sm">Koppu Rohitha</div>
              <div className="text-primary-400 text-xs">CSE Student · 2nd Year · CGPA 9.2</div>
            </div>
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
}
