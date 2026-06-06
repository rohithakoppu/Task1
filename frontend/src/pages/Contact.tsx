import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaGithub, FaLinkedin, FaTwitter, FaInstagram } from 'react-icons/fa';
import { HiMail, HiLocationMarker, HiArrowRight } from 'react-icons/hi';
import { messagesAPI } from '../lib/api';

const socials = [
  { icon: FaGithub, label: 'GitHub', href: 'https://github.com/rohithakoppu', color: '#6E40C9' },
  { icon: FaLinkedin, label: 'LinkedIn', href: 'https://linkedin.com/in/rohithakoppu', color: '#0A66C2' },
  { icon: FaTwitter, label: 'Twitter', href: 'https://twitter.com/rohithakoppu', color: '#1DA1F2' },
  { icon: FaInstagram, label: 'Instagram', href: 'https://instagram.com/rohithakoppu', color: '#E1306C' },
];

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export default function Contact() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });
  const [form, setForm] = useState<FormData>({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const update = (field: keyof FormData) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm(f => ({ ...f, [field]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMsg('');
    try {
      await messagesAPI.send(form);
      setStatus('success');
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch (err: unknown) {
      setStatus('error');
      setErrorMsg((err as { response?: { data?: { message?: string } } }).response?.data?.message || 'Something went wrong. Please try again.');
    }
  };

  const inputClass = "w-full glass rounded-xl px-4 py-3.5 text-sm text-text-primary placeholder-text-muted border border-white/5 focus:border-primary-500/40 outline-none transition-all bg-transparent";

  return (
    <div className="pt-28 pb-24 px-6 lg:px-16 max-w-7xl mx-auto" ref={ref}>
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
        <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 mb-4">
          <div className="glow-dot w-1.5 h-1.5" />
          <span className="text-xs font-medium text-primary-400 uppercase tracking-wider">CONTACT</span>
        </div>
        <h1 className="section-title text-4xl md:text-5xl mb-4">Let's Connect</h1>
        <p className="text-text-secondary max-w-lg mx-auto">
          Have a project, collaboration, or just want to say hi? I'm always open to new conversations.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        {/* Left - Info */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="lg:col-span-2 space-y-6"
        >
          {/* Contact Info Cards */}
          <div className="glass rounded-2xl p-6">
            <div className="flex items-center gap-4 mb-3">
              <div className="w-11 h-11 rounded-xl bg-primary-500/20 border border-primary-500/30 flex items-center justify-center">
                <HiMail className="text-primary-400" size={20} />
              </div>
              <div>
                <div className="text-xs text-text-muted mb-0.5">Email</div>
                <a href="mailto:rohithakoppu2007@gmail.com" className="text-text-primary text-sm font-medium hover:text-primary-400 transition-colors">
                  rohithakoppu2007@gmail.com
                </a>
              </div>
            </div>
          </div>

          <div className="glass rounded-2xl p-6">
            <div className="flex items-center gap-4">
              <div className="w-11 h-11 rounded-xl bg-secondary-500/20 border border-secondary-500/30 flex items-center justify-center">
                <HiLocationMarker className="text-secondary-400" size={20} />
              </div>
              <div>
                <div className="text-xs text-text-muted mb-0.5">Location</div>
                <div className="text-text-primary text-sm font-medium">Nandigama, Andhra Pradesh</div>
                <div className="text-text-muted text-xs">India 🇮🇳</div>
              </div>
            </div>
          </div>

          {/* Social Links */}
          <div className="glass rounded-2xl p-6">
            <h3 className="font-semibold text-text-primary mb-4">Follow Me</h3>
            <div className="grid grid-cols-2 gap-3">
              {socials.map(({ icon: Icon, label, href, color }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 glass rounded-xl p-3 card-hover"
                >
                  <Icon size={16} style={{ color }} />
                  <span className="text-sm text-text-secondary">{label}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Availability */}
          <div className="glass rounded-2xl p-6" style={{ background: 'linear-gradient(135deg, rgba(16,185,129,0.08), rgba(16,185,129,0.03))' }}>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-green-400 font-semibold text-sm">Available for Opportunities</span>
            </div>
            <p className="text-text-secondary text-sm">
              Open to internships, collaborations, and freelance projects. Response time: within 24 hours.
            </p>
          </div>
        </motion.div>

        {/* Right - Form */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="lg:col-span-3"
        >
          <div className="glass rounded-3xl p-8">
            {status === 'success' ? (
              <div className="flex flex-col items-center justify-center py-16 text-center gap-5">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="w-20 h-20 rounded-full bg-green-500/20 border-2 border-green-500/40 flex items-center justify-center text-4xl"
                >
                  ✅
                </motion.div>
                <h3 className="text-2xl font-bold text-text-primary">Message Sent!</h3>
                <p className="text-text-secondary max-w-sm">
                  Thank you for reaching out! I'll review your message and get back to you within 24 hours.
                </p>
                <button onClick={() => setStatus('idle')} className="btn-primary mt-2">
                  <span>Send Another Message</span>
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <h3 className="font-display font-bold text-xl text-text-primary mb-6">Send a Message</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs text-text-muted mb-1.5 block">Your Name *</label>
                    <input type="text" value={form.name} onChange={update('name')} required placeholder="John Doe" className={inputClass} />
                  </div>
                  <div>
                    <label className="text-xs text-text-muted mb-1.5 block">Your Email *</label>
                    <input type="email" value={form.email} onChange={update('email')} required placeholder="john@example.com" className={inputClass} />
                  </div>
                </div>
                <div>
                  <label className="text-xs text-text-muted mb-1.5 block">Subject *</label>
                  <select value={form.subject} onChange={update('subject')} required className={inputClass}>
                    <option value="">Select a topic...</option>
                    <option value="Project Collaboration">Project Collaboration</option>
                    <option value="Internship Opportunity">Internship Opportunity</option>
                    <option value="Freelance Work">Freelance Work</option>
                    <option value="Just Saying Hi">Just Saying Hi</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs text-text-muted mb-1.5 block">Message *</label>
                  <textarea
                    value={form.message}
                    onChange={update('message')}
                    required
                    rows={6}
                    placeholder="Hi Rohitha! I'd love to discuss..."
                    className={`${inputClass} resize-none`}
                  />
                </div>
                {status === 'error' && (
                  <p className="text-red-400 text-sm glass rounded-xl px-4 py-3 border border-red-500/20">{errorMsg}</p>
                )}
                <button type="submit" disabled={status === 'loading'} className="btn-primary w-full justify-center py-4">
                  <span>{status === 'loading' ? 'Sending Message...' : 'Send Message'}</span>
                  {status !== 'loading' && <HiArrowRight />}
                </button>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
