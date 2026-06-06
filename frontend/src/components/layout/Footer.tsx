import { Link } from 'react-router-dom';
import { FaGithub, FaLinkedin, FaTwitter, FaInstagram, FaEnvelope } from 'react-icons/fa';
import { HiHeart } from 'react-icons/hi';

const socialLinks = [
  { icon: FaGithub, href: 'https://github.com/rohithakoppu', label: 'GitHub' },
  { icon: FaLinkedin, href: 'https://linkedin.com/in/rohithakoppu', label: 'LinkedIn' },
  { icon: FaTwitter, href: 'https://twitter.com/rohithakoppu', label: 'Twitter' },
  { icon: FaInstagram, href: 'https://instagram.com/rohithakoppu', label: 'Instagram' },
  { icon: FaEnvelope, href: 'mailto:rohithakoppu2007@gmail.com', label: 'Email' },
];

const footerLinks = [
  { label: 'About', path: '/about' },
  { label: 'Projects', path: '/projects' },
  { label: 'Skills', path: '/skills' },
  { label: 'Resume', path: '/resume' },
  { label: 'Contact', path: '/contact' },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5 bg-surface/30 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-6 lg:px-16 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-primary flex items-center justify-center font-bold text-white shadow-glow">
                KR
              </div>
              <div>
                <div className="font-display font-bold text-text-primary">Koppu Rohitha</div>
                <div className="text-xs text-text-muted">AI Engineer & Full Stack Dev</div>
              </div>
            </div>
            <p className="text-text-secondary text-sm leading-relaxed">
              CSE student with 9.2 CGPA, passionate about building intelligent systems and beautiful web experiences.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-text-primary mb-4">Quick Links</h4>
            <div className="flex flex-col gap-2">
              {footerLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="text-text-secondary hover:text-primary-400 text-sm transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-text-primary mb-4">Get in Touch</h4>
            <div className="space-y-2 text-sm text-text-secondary mb-6">
              <p>rohithakoppu2007@gmail.com</p>
              <p>Nandigama, Andhra Pradesh, India</p>
            </div>
            <div className="flex gap-3">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 glass rounded-xl flex items-center justify-center text-text-muted hover:text-primary-400 hover:border-primary-500/30 transition-all"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-text-muted text-sm">
            © {new Date().getFullYear()} Koppu Rohitha. All rights reserved.
          </p>
          <p className="text-text-muted text-sm flex items-center gap-1">
            Made with <HiHeart className="text-secondary-500" /> and lots of
            <span className="gradient-text font-medium ml-1">code</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
