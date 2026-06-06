import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { HiMail, HiMailOpen, HiTrash, HiRefresh } from 'react-icons/hi';
import { messagesAPI } from '../../lib/api';
import type { Message } from '../../types';
import { formatDate } from '../../lib/utils';

export default function AdminMessages() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<Message | null>(null);
  const [filter, setFilter] = useState<'all' | 'unread'>('all');

  const fetchMessages = async () => {
    setLoading(true);
    try {
      const params: Record<string, string | number> = filter === 'unread' ? { isRead: 'false' } : {};
      const res = await messagesAPI.getAll(params);
      setMessages(res.data.data || []);
    } finally { setLoading(false); }
  };

  useEffect(() => { fetchMessages(); }, [filter]);

  const handleRead = async (msg: Message) => {
    if (!msg.isRead) {
      await messagesAPI.markRead(msg._id);
      setMessages(ms => ms.map(m => m._id === msg._id ? { ...m, isRead: true } : m));
    }
    setSelected(msg);
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Delete this message?')) return;
    await messagesAPI.delete(id);
    setMessages(ms => ms.filter(m => m._id !== id));
    if (selected?._id === id) setSelected(null);
  };

  const unreadCount = messages.filter(m => !m.isRead).length;

  return (
    <div className="max-w-6xl">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display font-bold text-2xl text-text-primary">Messages</h1>
          <p className="text-text-muted text-sm mt-1">
            {unreadCount > 0 ? `${unreadCount} unread messages` : 'All messages read'}
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setFilter(f => f === 'all' ? 'unread' : 'all')}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${filter === 'unread' ? 'bg-gradient-primary text-white' : 'glass text-text-secondary'}`}
          >
            {filter === 'all' ? 'Show Unread' : 'Show All'}
          </button>
          <button onClick={fetchMessages} className="btn-secondary p-2.5">
            <HiRefresh size={18} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Message List */}
        <div className="lg:col-span-2 space-y-2">
          {loading ? (
            [...Array(5)].map((_, i) => <div key={i} className="glass rounded-2xl h-20 animate-pulse" />)
          ) : messages.length === 0 ? (
            <div className="text-center py-16 text-text-muted">
              <div className="text-4xl mb-3">📭</div>
              <p>No messages yet</p>
            </div>
          ) : (
            messages.map(msg => (
              <motion.div
                key={msg._id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className={`glass rounded-2xl p-4 cursor-pointer transition-all card-hover ${
                  selected?._id === msg._id ? 'border-primary-500/30 bg-primary-500/5' : ''
                } ${!msg.isRead ? 'border-l-2 border-l-primary-400' : ''}`}
                onClick={() => handleRead(msg)}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-start gap-2 flex-1 min-w-0">
                    {msg.isRead
                      ? <HiMailOpen className="text-text-muted flex-shrink-0 mt-0.5" size={16} />
                      : <HiMail className="text-primary-400 flex-shrink-0 mt-0.5" size={16} />
                    }
                    <div className="min-w-0">
                      <div className={`text-sm font-medium truncate ${!msg.isRead ? 'text-text-primary' : 'text-text-secondary'}`}>
                        {msg.name}
                      </div>
                      <div className="text-xs text-text-muted truncate">{msg.subject}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 flex-shrink-0">
                    <span className="text-xs text-text-muted whitespace-nowrap">{formatDate(msg.createdAt).split(',')[0]}</span>
                    <button
                      onClick={e => { e.stopPropagation(); handleDelete(msg._id); }}
                      className="p-1 text-text-muted hover:text-red-400 transition-colors"
                    >
                      <HiTrash size={13} />
                    </button>
                  </div>
                </div>
                <p className="text-xs text-text-muted line-clamp-1 mt-2 ml-6">{msg.message}</p>
              </motion.div>
            ))
          )}
        </div>

        {/* Message Detail */}
        <div className="lg:col-span-3">
          {selected ? (
            <motion.div
              key={selected._id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass rounded-3xl p-8"
            >
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h3 className="font-display font-bold text-xl text-text-primary mb-1">{selected.subject}</h3>
                  <div className="text-text-muted text-sm">{formatDate(selected.createdAt)}</div>
                </div>
                <button
                  onClick={() => handleDelete(selected._id)}
                  className="p-2 glass rounded-xl text-text-muted hover:text-red-400 transition-colors"
                >
                  <HiTrash size={16} />
                </button>
              </div>
              <div className="glass rounded-2xl p-5 mb-6">
                <div className="flex items-center gap-3 mb-1">
                  <div className="w-10 h-10 rounded-full bg-gradient-primary flex items-center justify-center font-bold text-white text-sm">
                    {selected.name[0]}
                  </div>
                  <div>
                    <div className="font-semibold text-text-primary">{selected.name}</div>
                    <a href={`mailto:${selected.email}`} className="text-primary-400 text-sm hover:underline">{selected.email}</a>
                  </div>
                </div>
              </div>
              <div className="text-text-secondary leading-relaxed whitespace-pre-wrap">{selected.message}</div>
              <div className="mt-6">
                <a
                  href={`mailto:${selected.email}?subject=Re: ${selected.subject}`}
                  className="btn-primary"
                >
                  <HiMail /> <span>Reply via Email</span>
                </a>
              </div>
            </motion.div>
          ) : (
            <div className="glass rounded-3xl p-8 flex flex-col items-center justify-center min-h-64 text-center text-text-muted">
              <HiMail size={40} className="mb-3 opacity-30" />
              <p>Select a message to read it</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
