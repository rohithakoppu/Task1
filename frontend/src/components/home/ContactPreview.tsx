import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Link } from 'react-router-dom';
import { HiArrowRight, HiMail, HiLocationMarker } from 'react-icons/hi';
import { messagesAPI } from '../../lib/api';

export default function ContactPreview() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    try {
      await messagesAPI.send({ ...form, subject: 'Portfolio Contact' });
      setStatus('success');
      setForm({ name: '', email: '', message: '' });
    } catch {
      setStatus('error');
    }
  };

  return (
    <section className="py-24 px-6 lg:px-16 max-w-7xl mx-auto" ref={ref}>
      <div className="glass rounded-3xl overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          {/* Left Info */}
          <div className="p-10 lg:p-14" style={{ background: 'linear-gradient(135deg, rgba(139,92,246,0.1), rgba(236,72,153,0.05))' }}>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 mb-6">
                <div className="glow-dot w-1.5 h-1.5" />
                <span className="text-xs font-medium text-primary-400 uppercase tracking-wider">GET IN TOUCH</span>
              </div>
              <h2 className="section-title mb-4">Let's Build Something Together</h2>
              <p className="text-text-secondary leading-relaxed mb-8">
                Whether you have a project idea, want to collaborate, or just want to say hi — my inbox is always open.
              </p>

              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl glass flex items-center justify-center">
                    <HiMail className="text-primary-400" />
                  </div>
                  <div>
                    <div className="text-xs text-text-muted">Email</div>
                    <div className="text-text-primary text-sm font-medium">rohithakoppu2007@gmail.com</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl glass flex items-center justify-center">
                    <HiLocationMarker className="text-secondary-400" />
                  </div>
                  <div>
                    <div className="text-xs text-text-muted">Location</div>
                    <div className="text-text-primary text-sm font-medium">Nandigama, Andhra Pradesh, India</div>
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <Link to="/contact" className="btn-secondary inline-flex">
                  <span>Full Contact Page</span>
                  <HiArrowRight />
                </Link>
              </div>
            </motion.div>
          </div>

          {/* Right Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="p-10 lg:p-14"
          >
            {status === 'success' ? (
              <div className="flex flex-col items-center justify-center h-full text-center gap-4 py-8">
                <div className="w-16 h-16 rounded-full bg-green-500/20 border border-green-500/30 flex items-center justify-center text-3xl">
                  ✓
                </div>
                <h3 className="text-xl font-bold text-text-primary">Message Sent!</h3>
                <p className="text-text-secondary text-sm">Thank you! I'll get back to you as soon as possible.</p>
                <button onClick={() => setStatus('idle')} className="btn-secondary text-sm px-4 py-2">Send Another</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs text-text-muted mb-1.5 block">Your Name</label>
                    <input
                      type="text"
                      value={form.name}
                      onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                      required
                      placeholder="Ananya Sharma"
                      className="w-full glass rounded-xl px-4 py-3 text-sm text-text-primary placeholder-text-muted outline-none focus:border-primary-500/50 transition-all border border-white/5 focus:border-primary-500/40 bg-transparent"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-text-muted mb-1.5 block">Your Email</label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                      required
                      placeholder="you@example.com"
                      className="w-full glass rounded-xl px-4 py-3 text-sm text-text-primary placeholder-text-muted outline-none border border-white/5 focus:border-primary-500/40 transition-all bg-transparent"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-xs text-text-muted mb-1.5 block">Message</label>
                  <textarea
                    value={form.message}
                    onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                    required
                    rows={5}
                    placeholder="Hi Rohitha, I'd love to collaborate on..."
                    className="w-full glass rounded-xl px-4 py-3 text-sm text-text-primary placeholder-text-muted outline-none border border-white/5 focus:border-primary-500/40 transition-all resize-none bg-transparent"
                  />
                </div>
                {status === 'error' && (
                  <p className="text-red-400 text-sm">Something went wrong. Please try again.</p>
                )}
                <button type="submit" disabled={status === 'loading'} className="btn-primary w-full">
                  <span>{status === 'loading' ? 'Sending...' : 'Send Message'}</span>
                  {status !== 'loading' && <HiArrowRight />}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
