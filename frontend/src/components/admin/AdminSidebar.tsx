import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiViewGrid, HiFolder, HiLightningBolt, HiAcademicCap, HiInbox, HiUser, HiLogout, HiExternalLink } from 'react-icons/hi';
import { useAuth } from '../../context/AuthContext';
import { PROFILE_IMAGE } from '../../lib/utils';

const navItems = [
  { label: 'Dashboard', path: '/admin/dashboard', icon: HiViewGrid },
  { label: 'Projects', path: '/admin/projects', icon: HiFolder },
  { label: 'Skills', path: '/admin/skills', icon: HiLightningBolt },
  { label: 'Certifications', path: '/admin/certifications', icon: HiAcademicCap },
  { label: 'Messages', path: '/admin/messages', icon: HiInbox },
  { label: 'Profile', path: '/admin/profile', icon: HiUser },
];

export default function AdminSidebar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  return (
    <div className="fixed left-0 top-0 bottom-0 w-64 glass border-r border-black/5 flex flex-col z-40">
      {/* Logo */}
      <div className="p-6 border-b border-black/5">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-primary flex items-center justify-center font-bold text-white text-sm shadow-glow">
            KR
          </div>
          <div>
            <div className="font-display font-bold text-text-primary text-sm">Admin Panel</div>
            <div className="text-xs text-text-muted">Portfolio CMS</div>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {navItems.map(({ label, path, icon: Icon }) => {
          const active = location.pathname === path;
          return (
            <Link key={path} to={path}>
              <motion.div
                whileHover={{ x: 2 }}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all text-sm font-medium ${
                  active
                    ? 'bg-primary-500/20 text-primary-300 border border-primary-500/25'
                    : 'text-text-secondary hover:text-text-primary hover:bg-black/5'
                }`}
              >
                <Icon size={17} />
                {label}
                {active && (
                  <div className="ml-auto w-1.5 h-1.5 rounded-full bg-primary-400" />
                )}
              </motion.div>
            </Link>
          );
        })}
      </nav>

      {/* View Portfolio Link */}
      <div className="px-4 pb-2">
        <Link to="/" target="_blank"
          className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-text-muted hover:text-text-primary hover:bg-black/5 transition-all">
          <HiExternalLink size={17} />
          View Portfolio
        </Link>
      </div>

      {/* User Info */}
      <div className="p-4 border-t border-black/5">
        <div className="flex items-center gap-3 mb-3">
          <img
            src={user?.avatar || PROFILE_IMAGE}
            alt={user?.name}
            className="w-9 h-9 rounded-xl object-cover border border-primary-500/30"
            style={{ objectPosition: '50% 15%' }}
          />
          <div className="flex-1 min-w-0">
            <div className="text-sm font-medium text-text-primary truncate">{user?.name}</div>
            <div className="text-xs text-text-muted truncate">{user?.email}</div>
          </div>
        </div>
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm text-red-400 hover:bg-red-500/10 border border-red-500/10 hover:border-red-500/25 transition-all"
        >
          <HiLogout size={16} />
          Logout
        </button>
      </div>
    </div>
  );
}
