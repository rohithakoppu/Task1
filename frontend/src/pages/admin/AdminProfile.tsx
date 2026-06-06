import { useState } from 'react';
import { motion } from 'framer-motion';
import { HiSave, HiUser, HiLockClosed } from 'react-icons/hi';
import { userAPI } from '../../lib/api';
import { useAuth } from '../../context/AuthContext';
import { PROFILE_IMAGE } from '../../lib/utils';

export default function AdminProfile() {
  const { user } = useAuth();
  const [profile, setProfile] = useState({
    name: user?.name || 'Koppu Rohitha',
    bio: 'Computer Science Engineering student with 9.2 CGPA, passionate about AI and Full Stack Development.',
    location: 'Nandigama, Andhra Pradesh, India',
    title: 'CSE Student | AI Enthusiast | Full Stack Developer',
    resumeUrl: '',
    avatar: '',
  });
  const [passwords, setPasswords] = useState({ currentPassword: '', newPassword: '', confirm: '' });
  const [saving, setSaving] = useState(false);
  const [changingPass, setChangingPass] = useState(false);
  const [msg, setMsg] = useState('');
  const [passMsg, setPassMsg] = useState('');

  const handleProfileSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMsg('');
    try {
      await userAPI.updateProfile(profile);
      setMsg('Profile updated successfully!');
    } catch {
      setMsg('Failed to update profile.');
    } finally { setSaving(false); }
  };

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    if (passwords.newPassword !== passwords.confirm) {
      setPassMsg('Passwords do not match.');
      return;
    }
    setChangingPass(true); setPassMsg('');
    try {
      await userAPI.updatePassword({ currentPassword: passwords.currentPassword, newPassword: passwords.newPassword });
      setPassMsg('Password changed successfully!');
      setPasswords({ currentPassword: '', newPassword: '', confirm: '' });
    } catch {
      setPassMsg('Failed to change password. Check your current password.');
    } finally { setChangingPass(false); }
  };

  const inputClass = "w-full glass rounded-xl px-4 py-3 text-sm text-text-primary placeholder-text-muted border border-white/5 focus:border-primary-500/40 outline-none transition-all bg-transparent";

  return (
    <div className="max-w-3xl space-y-8">
      <div>
        <h1 className="font-display font-bold text-2xl text-text-primary">Profile Settings</h1>
        <p className="text-text-muted text-sm mt-1">Manage your portfolio owner information</p>
      </div>

      {/* Profile Photo Preview */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass rounded-2xl p-6">
        <div className="flex items-center gap-5">
          <img
            src={profile.avatar || PROFILE_IMAGE}
            alt="Profile"
            className="w-20 h-20 rounded-2xl object-cover object-top border-2 border-primary-500/30"
          />
          <div>
            <h3 className="font-semibold text-text-primary">{profile.name}</h3>
            <p className="text-text-muted text-sm">{profile.title}</p>
          </div>
        </div>
      </motion.div>

      {/* Profile Form */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass rounded-2xl p-6">
        <div className="flex items-center gap-2 mb-6">
          <HiUser className="text-primary-400" size={18} />
          <h2 className="font-semibold text-text-primary">Profile Information</h2>
        </div>
        <form onSubmit={handleProfileSave} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs text-text-muted mb-1.5 block">Full Name</label>
              <input className={inputClass} value={profile.name} onChange={e => setProfile(p => ({ ...p, name: e.target.value }))} />
            </div>
            <div>
              <label className="text-xs text-text-muted mb-1.5 block">Location</label>
              <input className={inputClass} value={profile.location} onChange={e => setProfile(p => ({ ...p, location: e.target.value }))} />
            </div>
          </div>
          <div>
            <label className="text-xs text-text-muted mb-1.5 block">Professional Title</label>
            <input className={inputClass} value={profile.title} onChange={e => setProfile(p => ({ ...p, title: e.target.value }))} />
          </div>
          <div>
            <label className="text-xs text-text-muted mb-1.5 block">Bio</label>
            <textarea className={`${inputClass} resize-none`} rows={3} value={profile.bio} onChange={e => setProfile(p => ({ ...p, bio: e.target.value }))} />
          </div>
          <div>
            <label className="text-xs text-text-muted mb-1.5 block">Resume URL (Google Drive)</label>
            <input type="url" className={inputClass} value={profile.resumeUrl} onChange={e => setProfile(p => ({ ...p, resumeUrl: e.target.value }))} placeholder="https://drive.google.com/file/d/..." />
          </div>
          <div>
            <label className="text-xs text-text-muted mb-1.5 block">Profile Photo URL</label>
            <input type="url" className={inputClass} value={profile.avatar} onChange={e => setProfile(p => ({ ...p, avatar: e.target.value }))} placeholder="https://..." />
          </div>
          {msg && <p className={`text-sm ${msg.includes('success') ? 'text-green-400' : 'text-red-400'}`}>{msg}</p>}
          <button type="submit" disabled={saving} className="btn-primary">
            <HiSave /> <span>{saving ? 'Saving...' : 'Save Changes'}</span>
          </button>
        </form>
      </motion.div>

      {/* Password Change */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass rounded-2xl p-6">
        <div className="flex items-center gap-2 mb-6">
          <HiLockClosed className="text-primary-400" size={18} />
          <h2 className="font-semibold text-text-primary">Change Password</h2>
        </div>
        <form onSubmit={handlePasswordChange} className="space-y-4">
          <div>
            <label className="text-xs text-text-muted mb-1.5 block">Current Password</label>
            <input type="password" className={inputClass} value={passwords.currentPassword} onChange={e => setPasswords(p => ({ ...p, currentPassword: e.target.value }))} required />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs text-text-muted mb-1.5 block">New Password</label>
              <input type="password" className={inputClass} value={passwords.newPassword} onChange={e => setPasswords(p => ({ ...p, newPassword: e.target.value }))} required minLength={6} />
            </div>
            <div>
              <label className="text-xs text-text-muted mb-1.5 block">Confirm Password</label>
              <input type="password" className={inputClass} value={passwords.confirm} onChange={e => setPasswords(p => ({ ...p, confirm: e.target.value }))} required />
            </div>
          </div>
          {passMsg && <p className={`text-sm ${passMsg.includes('success') ? 'text-green-400' : 'text-red-400'}`}>{passMsg}</p>}
          <button type="submit" disabled={changingPass} className="btn-primary">
            <HiLockClosed /> <span>{changingPass ? 'Updating...' : 'Change Password'}</span>
          </button>
        </form>
      </motion.div>
    </div>
  );
}
