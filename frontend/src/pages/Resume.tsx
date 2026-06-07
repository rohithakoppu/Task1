import { motion } from 'framer-motion';
import { HiDownload, HiAcademicCap, HiLightningBolt } from 'react-icons/hi';
import { RiCodeSSlashLine, RiBrainLine } from 'react-icons/ri';

const education = [
  {
    degree: 'B.Tech Computer Science Engineering',
    institution: 'Currently Pursuing — 2nd Year',
    period: '2023 — Present',
    grade: 'CGPA: 9.2',
    highlights: ['Data Structures & Algorithms', 'Database Management Systems', 'Operating Systems', 'Object Oriented Programming'],
    icon: '🎓',
  },
  {
    degree: 'Intermediate — MPC',
    institution: 'Akshara Junior College',
    period: '2021 — 2023',
    grade: 'Marks: 958/1000',
    highlights: ['Mathematics', 'Physics', 'Chemistry', 'State Topper Level Performance'],
    icon: '📚',
  },
];

const skillCategories = [
  {
    icon: RiCodeSSlashLine,
    title: 'Programming Languages',
    skills: ['Java', 'Python', 'C', 'C++'],
    color: '#D6447D',
  },
  {
    icon: HiLightningBolt,
    title: 'Web Development',
    skills: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design', 'React.js'],
    color: '#3B82F6',
  },
  {
    icon: RiBrainLine,
    title: 'AI & Tools',
    skills: ['Prompt Engineering', 'Claude AI', 'ChatGPT', 'Git', 'GitHub', 'VS Code'],
    color: '#9C2F55',
  },
  {
    icon: HiAcademicCap,
    title: 'Core CS Subjects',
    skills: ['Data Structures', 'DBMS', 'Operating Systems', 'OOP Concepts'],
    color: '#10B981',
  },
];

export default function Resume() {
  return (
    <div className="pt-28 pb-24 px-6 lg:px-16 max-w-5xl mx-auto">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
        <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 mb-4">
          <div className="glow-dot w-1.5 h-1.5" />
          <span className="text-xs font-medium text-primary-400 uppercase tracking-wider">RESUME</span>
        </div>
        <h1 className="section-title text-4xl md:text-5xl mb-4">Curriculum Vitae</h1>
        <p className="text-text-secondary mb-8">A summary of my academic background, technical skills, and career journey.</p>
        <a
          href="https://drive.google.com/file/d/YOUR_RESUME_ID/view"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary inline-flex"
        >
          <HiDownload />
          <span>Download PDF Resume</span>
        </a>
      </motion.div>

      {/* Profile Summary */}
      <motion.div
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
        className="glass rounded-3xl p-8 mb-8"
        style={{ background: 'linear-gradient(135deg, rgba(214,68,125,0.08), rgba(156,47,85,0.04))' }}
      >
        <div className="flex flex-col md:flex-row gap-6 items-start">
          <div className="w-20 h-20 rounded-2xl bg-gradient-primary flex-shrink-0 flex items-center justify-center font-bold text-white text-2xl shadow-glow">
            KR
          </div>
          <div>
            <h2 className="font-display font-bold text-2xl text-text-primary mb-1">Koppu Rohitha</h2>
            <div className="text-primary-400 font-medium mb-3">CSE Student · AI Enthusiast · Full Stack Developer</div>
            <p className="text-text-secondary leading-relaxed">
              Computer Science Engineering student with a CGPA of 9.2, from Nandigama, Andhra Pradesh. Passionate about
              Artificial Intelligence, Full Stack Web Development, and Data Science. Quick learner with strong analytical
              skills and a builder mindset. Aspiring to contribute to innovative products at leading tech companies.
            </p>
            <div className="flex flex-wrap gap-2 mt-4">
              <span className="glass text-xs px-3 py-1 rounded-full text-text-muted">📍 Nandigama, AP</span>
              <span className="glass text-xs px-3 py-1 rounded-full text-text-muted">📧 rohithakoppu2007@gmail.com</span>
              <span className="glass text-xs px-3 py-1 rounded-full text-text-muted">🎓 B.Tech CSE</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Education */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="mb-8">
        <div className="flex items-center gap-3 mb-6">
          <HiAcademicCap className="text-primary-400" size={20} />
          <h2 className="text-xl font-display font-bold text-text-primary">Education</h2>
          <div className="h-px flex-1 bg-black/5" />
        </div>
        <div className="space-y-4">
          {education.map((edu, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + i * 0.1 }}
              className="glass rounded-2xl p-6 card-hover"
            >
              <div className="flex flex-col md:flex-row md:items-start gap-4">
                <div className="text-3xl">{edu.icon}</div>
                <div className="flex-1">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                    <h3 className="font-semibold text-text-primary">{edu.degree}</h3>
                    <div className="flex gap-2">
                      <span className="text-xs glass px-3 py-1 rounded-full text-primary-300 font-medium border border-primary-500/20">{edu.grade}</span>
                    </div>
                  </div>
                  <div className="text-secondary-400 text-sm font-medium mb-1">{edu.institution}</div>
                  <div className="text-text-muted text-xs mb-3">{edu.period}</div>
                  <div className="flex flex-wrap gap-2">
                    {edu.highlights.map(h => (
                      <span key={h} className="text-xs glass px-2.5 py-1 rounded-full text-text-muted">{h}</span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Skills Summary */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="mb-8">
        <div className="flex items-center gap-3 mb-6">
          <RiCodeSSlashLine className="text-primary-400" size={20} />
          <h2 className="text-xl font-display font-bold text-text-primary">Technical Skills</h2>
          <div className="h-px flex-1 bg-black/5" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {skillCategories.map(({ icon: Icon, title, skills, color }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + i * 0.08 }}
              className="glass rounded-2xl p-5 card-hover"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: `${color}20` }}>
                  <Icon style={{ color }} size={16} />
                </div>
                <h4 className="font-semibold text-text-primary text-sm">{title}</h4>
              </div>
              <div className="flex flex-wrap gap-2">
                {skills.map(s => (
                  <span key={s} className="text-xs glass px-3 py-1 rounded-full text-text-secondary border border-black/5">{s}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Career Objective */}
      <motion.div
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}
        className="glass rounded-3xl p-8"
        style={{ background: 'linear-gradient(135deg, rgba(214,68,125,0.08), rgba(242,166,190,0.04))' }}
      >
        <div className="flex items-center gap-3 mb-4">
          <RiBrainLine className="text-primary-400" size={20} />
          <h2 className="text-xl font-display font-bold text-text-primary">Career Objective</h2>
        </div>
        <p className="text-text-secondary leading-relaxed">
          To leverage my strong foundation in Computer Science and passion for Artificial Intelligence to
          contribute to innovative, impact-driven technology projects. I aim to grow into a world-class AI Engineer
          and Full Stack Developer, building products that scale and create real value. I am eager to join dynamic
          teams where continuous learning, creativity, and execution are valued.
        </p>
      </motion.div>
    </div>
  );
}
