import React, { useState, useEffect } from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  Link,
  useNavigate,
  useLocation
} from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import {
  Activity, Plus, Trash2, LogOut, DollarSign, BarChart4,
  TrendingUp, TrendingDown, ChevronLeft, ChevronRight,
  LayoutDashboard, BookOpen, Calendar, PieChart,
  Settings, Bell, Search, Edit3, X, Check, Target,
  Zap, Award, AlertTriangle, Filter, Download
} from 'lucide-react';
import axios from 'axios';
import toast from 'react-hot-toast';
import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, Tooltip,
  ResponsiveContainer, CartesianGrid, Cell, AreaChart, Area
} from 'recharts';

const API = 'http://127.0.0.1:8000';

// ─────────────────────────────────────────────
// AUTH HELPERS
// ─────────────────────────────────────────────
const getToken = () => localStorage.getItem('token');
const authHeaders = () => ({ Authorization: `Bearer ${getToken()}` });

const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const token = getToken();
  if (!token) return <Navigate to="/login" replace />;
  return <>{children}</>;
};

// ─────────────────────────────────────────────
// LOGIN
// ─────────────────────────────────────────────
const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post(`${API}/api/v1/auth/login`, { email, password });
      localStorage.setItem('token', res.data.access_token);
      toast.success('Welcome back!');
      navigate('/');
    } catch (err: any) {
      toast.error(err.response?.data?.detail || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: 'linear-gradient(135deg, #0a0e1a 0%, #0d1628 50%, #091020 100%)',
      fontFamily: "'DM Sans', sans-serif"
    }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&family=Space+Mono:wght@400;700&display=swap');`}</style>
      <div style={{
        background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)',
        borderRadius: 20, padding: 48, width: 420, backdropFilter: 'blur(20px)'
      }}>
        <div style={{ textAlign: 'center', marginBottom: 36 }}>
          <div style={{
            width: 52, height: 52, borderRadius: 14,
            background: 'linear-gradient(135deg, #3b82f6, #06b6d4)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            margin: '0 auto 16px', fontSize: 24
          }}>📈</div>
          <h1 style={{ color: '#fff', fontSize: 26, fontWeight: 700, margin: 0 }}>Quant Journal</h1>
          <p style={{ color: '#64748b', margin: '8px 0 0', fontSize: 14 }}>Sign in to your trading journal</p>
        </div>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <input
            style={{
              background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: 10, padding: '12px 16px', color: '#fff', fontSize: 14, outline: 'none'
            }}
            placeholder="Email address" value={email}
            onChange={e => setEmail(e.target.value)} type="email" required
          />
          <input
            style={{
              background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: 10, padding: '12px 16px', color: '#fff', fontSize: 14, outline: 'none'
            }}
            placeholder="Password" value={password}
            onChange={e => setPassword(e.target.value)} type="password" required
          />
          <button type="submit" style={{
            background: 'linear-gradient(135deg, #3b82f6, #06b6d4)',
            border: 'none', borderRadius: 10, padding: '13px',
            color: '#fff', fontWeight: 600, fontSize: 15, cursor: 'pointer', marginTop: 4
          }}>
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>
        <p style={{ textAlign: 'center', marginTop: 24, color: '#64748b', fontSize: 14 }}>
          No account? <Link to="/register" style={{ color: '#3b82f6', textDecoration: 'none' }}>Create one</Link>
        </p>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────
// REGISTER
// ─────────────────────────────────────────────
const Register: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post(`${API}/api/v1/auth/register`, { email, password, full_name: fullName });
      toast.success('Account created! Please sign in.');
      navigate('/login');
    } catch (err: any) {
      toast.error(err.response?.data?.detail || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: 'linear-gradient(135deg, #0a0e1a 0%, #0d1628 50%, #091020 100%)',
      fontFamily: "'DM Sans', sans-serif"
    }}>
      <div style={{
        background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)',
        borderRadius: 20, padding: 48, width: 420, backdropFilter: 'blur(20px)'
      }}>
        <div style={{ textAlign: 'center', marginBottom: 36 }}>
          <div style={{
            width: 52, height: 52, borderRadius: 14,
            background: 'linear-gradient(135deg, #3b82f6, #06b6d4)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            margin: '0 auto 16px', fontSize: 24
          }}>📈</div>
          <h1 style={{ color: '#fff', fontSize: 26, fontWeight: 700, margin: 0 }}>Create Account</h1>
          <p style={{ color: '#64748b', margin: '8px 0 0', fontSize: 14 }}>Start tracking your trades today</p>
        </div>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <input
            style={{
              background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: 10, padding: '12px 16px', color: '#fff', fontSize: 14, outline: 'none'
            }}
            placeholder="Full name" value={fullName}
            onChange={e => setFullName(e.target.value)} required
          />
          <input
            style={{
              background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: 10, padding: '12px 16px', color: '#fff', fontSize: 14, outline: 'none'
            }}
            placeholder="Email address" value={email}
            onChange={e => setEmail(e.target.value)} type="email" required
          />
          <input
            style={{
              background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: 10, padding: '12px 16px', color: '#fff', fontSize: 14, outline: 'none'
            }}
            placeholder="Password" value={password}
            onChange={e => setPassword(e.target.value)} type="password" required
          />
          <button type="submit" style={{
            background: 'linear-gradient(135deg, #3b82f6, #06b6d4)',
            border: 'none', borderRadius: 10, padding: '13px',
            color: '#fff', fontWeight: 600, fontSize: 15, cursor: 'pointer', marginTop: 4
          }}>
            {loading ? 'Creating account...' : 'Create Account'}
          </button>
        </form>
        <p style={{ textAlign: 'center', marginTop: 24, color: '#64748b', fontSize: 14 }}>
          Have an account? <Link to="/login" style={{ color: '#3b82f6', textDecoration: 'none' }}>Sign in</Link>
        </p>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────
// SIDEBAR
// ─────────────────────────────────────────────
const Sidebar: React.FC<{ collapsed: boolean; setCollapsed: (v: boolean) => void }> = ({ collapsed, setCollapsed }) => {
  const location = useLocation();
  const navigate = useNavigate();

  const navItems = [
    { icon: <LayoutDashboard size={18} />, label: 'Dashboard', path: '/' },
    { icon: <BookOpen size={18} />, label: 'Trade Log', path: '/trades' },
    { icon: <BarChart4 size={18} />, label: 'Analytics', path: '/analytics' },
    { icon: <Calendar size={18} />, label: 'Calendar', path: '/calendar' },
  ];

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <div style={{
      width: collapsed ? 64 : 220, minHeight: '100vh',
      background: '#080d1a', borderRight: '1px solid rgba(255,255,255,0.06)',
      display: 'flex', flexDirection: 'column', transition: 'width 0.2s ease',
      fontFamily: "'DM Sans', sans-serif", flexShrink: 0
    }}>
      {/* Logo */}
      <div style={{
        padding: collapsed ? '20px 0' : '20px 20px',
        display: 'flex', alignItems: 'center', gap: 10,
        borderBottom: '1px solid rgba(255,255,255,0.06)',
        justifyContent: collapsed ? 'center' : 'space-between'
      }}>
        {!collapsed && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{
              width: 34, height: 34, borderRadius: 10,
              background: 'linear-gradient(135deg, #3b82f6, #06b6d4)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16
            }}>📈</div>
            <span style={{ color: '#fff', fontWeight: 700, fontSize: 15 }}>Quant Journal</span>
          </div>
        )}
        {collapsed && (
          <div style={{
            width: 34, height: 34, borderRadius: 10,
            background: 'linear-gradient(135deg, #3b82f6, #06b6d4)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16
          }}>📈</div>
        )}
        <button onClick={() => setCollapsed(!collapsed)} style={{
          background: 'none', border: 'none', color: '#475569', cursor: 'pointer',
          display: 'flex', alignItems: 'center'
        }}>
          {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
        </button>
      </div>

      {/* Add Trade Button */}
      <div style={{ padding: collapsed ? '16px 8px' : '16px' }}>
        <Link to="/trades" style={{ textDecoration: 'none' }}>
          <button style={{
            width: '100%', background: 'linear-gradient(135deg, #3b82f6, #06b6d4)',
            border: 'none', borderRadius: 10, padding: collapsed ? '10px' : '10px 16px',
            color: '#fff', fontWeight: 600, fontSize: 13, cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6
          }}>
            <Plus size={16} />
            {!collapsed && 'Add Trade'}
          </button>
        </Link>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: '8px' }}>
        {navItems.map(item => {
          const active = location.pathname === item.path;
          return (
            <Link key={item.path} to={item.path} style={{ textDecoration: 'none' }}>
              <div style={{
                display: 'flex', alignItems: 'center', gap: 12,
                padding: collapsed ? '11px' : '11px 14px',
                borderRadius: 10, marginBottom: 2, cursor: 'pointer',
                justifyContent: collapsed ? 'center' : 'flex-start',
                background: active ? 'rgba(59,130,246,0.15)' : 'transparent',
                color: active ? '#3b82f6' : '#64748b',
                transition: 'all 0.15s'
              }}>
                {item.icon}
                {!collapsed && <span style={{ fontSize: 14, fontWeight: active ? 600 : 400 }}>{item.label}</span>}
              </div>
            </Link>
          );
        })}
      </nav>

      {/* Logout */}
      <div style={{ padding: '16px 8px', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <button onClick={handleLogout} style={{
          width: '100%', background: 'none', border: 'none',
          display: 'flex', alignItems: 'center', gap: 12,
          padding: collapsed ? '11px' : '11px 14px',
          borderRadius: 10, color: '#ef4444', cursor: 'pointer',
          justifyContent: collapsed ? 'center' : 'flex-start'
        }}>
          <LogOut size={18} />
          {!collapsed && <span style={{ fontSize: 14 }}>Logout</span>}
        </button>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────
// STAT CARD
// ─────────────────────────────────────────────
const StatCard: React.FC<{
  label: string; value: string; sub?: string;
  color: string; icon: React.ReactNode; bg?: string;
}> = ({ label, value, sub, color, icon, bg }) => (
  <div style={{
    background: bg || 'rgba(255,255,255,0.03)',
    border: '1px solid rgba(255,255,255,0.07)',
    borderRadius: 16, padding: '20px 24px',
    display: 'flex', alignItems: 'center', gap: 16
  }}>
    <div style={{
      width: 44, height: 44, borderRadius: 12,
      background: `${color}18`, display: 'flex',
      alignItems: 'center', justifyContent: 'center', color, flexShrink: 0
    }}>{icon}</div>
    <div>
      <p style={{ color: '#64748b', fontSize: 12, margin: 0, fontWeight: 500, letterSpacing: '0.05em', textTransform: 'uppercase' }}>{label}</p>
      <p style={{ color, fontSize: 22, fontWeight: 700, margin: '4px 0 0', fontFamily: "'Space Mono', monospace" }}>{value}</p>
      {sub && <p style={{ color: '#475569', fontSize: 12, margin: '2px 0 0' }}>{sub}</p>}
    </div>
  </div>
);

// ─────────────────────────────────────────────
// DASHBOARD
// ─────────────────────────────────────────────
const Dashboard: React.FC<{ trades: any[] }> = ({ trades }) => {
  const totalPnl = trades.reduce((a, b) => a + (b.pnl || 0), 0);
  const wins = trades.filter(t => (t.pnl || 0) > 0);
  const losses = trades.filter(t => (t.pnl || 0) < 0);
  const winRate = trades.length ? ((wins.length / trades.length) * 100).toFixed(1) : '0';
  const avgWin = wins.length ? (wins.reduce((a, b) => a + b.pnl, 0) / wins.length).toFixed(2) : '0';
  const avgLoss = losses.length ? (losses.reduce((a, b) => a + b.pnl, 0) / losses.length).toFixed(2) : '0';
  const bestTrade = trades.length ? Math.max(...trades.map(t => t.pnl || 0)).toFixed(2) : '0';
  const worstTrade = trades.length ? Math.min(...trades.map(t => t.pnl || 0)).toFixed(2) : '0';

  const sorted = [...trades].sort((a, b) => new Date(a.trade_date).getTime() - new Date(b.trade_date).getTime());

  const equityData = sorted.reduce((acc: any[], t) => {
    const prev = acc.length ? acc[acc.length - 1].equity : 0;
    acc.push({
      date: t.trade_date ? new Date(t.trade_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) : 'N/A',
      equity: parseFloat((prev + (t.pnl || 0)).toFixed(2))
    });
    return acc;
  }, []);

  const pnlData = sorted.map((t, i) => ({
    name: t.symbol || `#${i + 1}`,
    pnl: parseFloat((t.pnl || 0).toFixed(2)),
  }));

  // Win by day of week
  const dayMap: any = { 0: 'Sun', 1: 'Mon', 2: 'Tue', 3: 'Wed', 4: 'Thu', 5: 'Fri', 6: 'Sat' };
  const dayStats: any = {};
  trades.forEach(t => {
    if (!t.trade_date) return;
    const d = new Date(t.trade_date).getDay();
    const key = dayMap[d];
    if (!dayStats[key]) dayStats[key] = { wins: 0, total: 0 };
    dayStats[key].total++;
    if ((t.pnl || 0) > 0) dayStats[key].wins++;
  });
  const dayData = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map(d => ({
    day: d,
    rate: dayStats[d] ? Math.round((dayStats[d].wins / dayStats[d].total) * 100) : 0
  }));

  return (
    <div style={{ padding: '28px 32px', overflowY: 'auto', flex: 1 }}>
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ color: '#fff', fontSize: 22, fontWeight: 700, margin: 0 }}>Portfolio Overview</h1>
        <p style={{ color: '#475569', fontSize: 14, margin: '4px 0 0' }}>Real-time performance summary</p>
      </div>

      {/* Stats Row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 24 }}>
        <StatCard label="Net P&L" value={`$${totalPnl.toFixed(2)}`} color={totalPnl >= 0 ? '#22c55e' : '#ef4444'} icon={<DollarSign size={20} />} />
        <StatCard label="Win Rate" value={`${winRate}%`} color="#3b82f6" icon={<Target size={20} />} sub={`${wins.length}W / ${losses.length}L`} />
        <StatCard label="Total Trades" value={`${trades.length}`} color="#a855f7" icon={<BarChart4 size={20} />} />
        <StatCard label="Best Trade" value={`$${bestTrade}`} color="#06b6d4" icon={<Award size={20} />} sub={`Worst: $${worstTrade}`} />
      </div>

      {/* Secondary stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, marginBottom: 24 }}>
        <StatCard label="Avg Winning Trade" value={`$${avgWin}`} color="#22c55e" icon={<TrendingUp size={20} />} />
        <StatCard label="Avg Losing Trade" value={`$${avgLoss}`} color="#ef4444" icon={<TrendingDown size={20} />} />
        <StatCard label="Profit Factor" value={
          losses.length && wins.length
            ? (wins.reduce((a, b) => a + b.pnl, 0) / Math.abs(losses.reduce((a, b) => a + b.pnl, 0))).toFixed(2)
            : '—'
        } color="#f59e0b" icon={<Zap size={20} />} />
      </div>

      {/* Charts */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 24 }}>
        {/* Equity Curve */}
        <div style={{
          background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)',
          borderRadius: 16, padding: 24
        }}>
          <h3 style={{ color: '#fff', fontSize: 14, fontWeight: 600, margin: '0 0 20px' }}>Equity Curve</h3>
          {equityData.length === 0 ? (
            <div style={{ height: 200, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#334155' }}>No data yet</div>
          ) : (
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={equityData}>
                <defs>
                  <linearGradient id="eqGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="date" tick={{ fill: '#475569', fontSize: 11 }} tickLine={false} axisLine={false} />
                <YAxis tick={{ fill: '#475569', fontSize: 11 }} tickLine={false} axisLine={false} tickFormatter={v => `$${v}`} />
                <Tooltip contentStyle={{ background: '#0f172a', border: '1px solid #1e293b', borderRadius: 8 }} labelStyle={{ color: '#94a3b8' }} itemStyle={{ color: '#3b82f6' }} formatter={(v: any) => [`$${v}`, 'Equity']} />
                <Area type="monotone" dataKey="equity" stroke="#3b82f6" strokeWidth={2} fill="url(#eqGrad)" dot={false} activeDot={{ r: 4, fill: '#3b82f6' }} />
              </AreaChart>
            </ResponsiveContainer>
          )}
        </div>

        {/* P&L Bar */}
        <div style={{
          background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)',
          borderRadius: 16, padding: 24
        }}>
          <h3 style={{ color: '#fff', fontSize: 14, fontWeight: 600, margin: '0 0 20px' }}>P&L Per Trade</h3>
          {pnlData.length === 0 ? (
            <div style={{ height: 200, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#334155' }}>No data yet</div>
          ) : (
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={pnlData} barSize={24}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="name" tick={{ fill: '#475569', fontSize: 11 }} tickLine={false} axisLine={false} />
                <YAxis tick={{ fill: '#475569', fontSize: 11 }} tickLine={false} axisLine={false} tickFormatter={v => `$${v}`} />
                <Tooltip contentStyle={{ background: '#0f172a', border: '1px solid #1e293b', borderRadius: 8 }} labelStyle={{ color: '#94a3b8' }} formatter={(v: any) => [`$${v}`, 'P&L']} />
                <Bar dataKey="pnl" radius={[4, 4, 0, 0]}>
                  {pnlData.map((e, i) => <Cell key={i} fill={e.pnl >= 0 ? '#22c55e' : '#ef4444'} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>

      {/* Win Rate by Day */}
      <div style={{
        background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)',
        borderRadius: 16, padding: 24
      }}>
        <h3 style={{ color: '#fff', fontSize: 14, fontWeight: 600, margin: '0 0 20px' }}>Win Rate by Day of Week</h3>
        <div style={{ display: 'flex', gap: 12 }}>
          {dayData.map(d => (
            <div key={d.day} style={{ flex: 1, textAlign: 'center' }}>
              <div style={{ color: '#64748b', fontSize: 12, marginBottom: 8 }}>{d.day}</div>
              <div style={{
                height: 6, borderRadius: 3,
                background: `linear-gradient(90deg, #3b82f6 ${d.rate}%, #1e293b ${d.rate}%)`,
                marginBottom: 6
              }} />
              <div style={{ color: d.rate > 50 ? '#22c55e' : d.rate > 0 ? '#f59e0b' : '#475569', fontWeight: 600, fontSize: 13 }}>
                {d.rate}%
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────
// TRADE LOG
// ─────────────────────────────────────────────
const TradeLog: React.FC<{ trades: any[]; onRefresh: () => void }> = ({ trades, onRefresh }) => {
  const [symbol, setSymbol] = useState('');
  const [side, setSide] = useState('LONG');
  const [quantity, setQuantity] = useState('');
  const [entryPrice, setEntryPrice] = useState('');
  const [exitPrice, setExitPrice] = useState('');
  const [notes, setNotes] = useState('');
  const [tradeDate, setTradeDate] = useState(new Date().toISOString().split('T')[0]);
  const [showForm, setShowForm] = useState(false);
  const [filterSide, setFilterSide] = useState('ALL');
  const [search, setSearch] = useState('');

  const addTrade = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await axios.post(`${API}/api/v1/trades/`, {
        symbol: symbol.toUpperCase(),
        side,
        quantity: Number(quantity),
        entry_price: Number(entryPrice),
        exit_price: exitPrice ? Number(exitPrice) : null,
        notes,
        trade_date: tradeDate
      }, { headers: authHeaders() });
      toast.success('Trade added!');
      setSymbol(''); setQuantity(''); setEntryPrice(''); setExitPrice(''); setNotes('');
      setShowForm(false);
      onRefresh();
    } catch {
      toast.error('Error adding trade');
    }
  };

  const deleteTrade = async (id: string) => {
    await axios.delete(`${API}/api/v1/trades/${id}`, { headers: authHeaders() });
    onRefresh();
    toast.success('Trade deleted');
  };

  const filtered = trades.filter(t => {
    const matchSide = filterSide === 'ALL' || t.side === filterSide;
    const matchSearch = !search || t.symbol?.toLowerCase().includes(search.toLowerCase());
    return matchSide && matchSearch;
  });

  const inputStyle: React.CSSProperties = {
    background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: 8, padding: '10px 14px', color: '#fff', fontSize: 13, outline: 'none', width: '100%', boxSizing: 'border-box'
  };

  return (
    <div style={{ padding: '28px 32px', overflowY: 'auto', flex: 1 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 28 }}>
        <div>
          <h1 style={{ color: '#fff', fontSize: 22, fontWeight: 700, margin: 0 }}>Trade Log</h1>
          <p style={{ color: '#475569', fontSize: 14, margin: '4px 0 0' }}>{trades.length} total trades</p>
        </div>
        <button onClick={() => setShowForm(!showForm)} style={{
          background: 'linear-gradient(135deg, #3b82f6, #06b6d4)',
          border: 'none', borderRadius: 10, padding: '10px 20px',
          color: '#fff', fontWeight: 600, fontSize: 14, cursor: 'pointer',
          display: 'flex', alignItems: 'center', gap: 8
        }}>
          <Plus size={16} /> Add Trade
        </button>
      </div>

      {/* Add Trade Form */}
      {showForm && (
        <div style={{
          background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(59,130,246,0.3)',
          borderRadius: 16, padding: 24, marginBottom: 24
        }}>
          <h3 style={{ color: '#3b82f6', fontSize: 15, fontWeight: 600, margin: '0 0 20px', display: 'flex', alignItems: 'center', gap: 8 }}>
            <Plus size={16} /> New Trade
          </h3>
          <form onSubmit={addTrade}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, marginBottom: 12 }}>
              <div>
                <label style={{ color: '#64748b', fontSize: 12, display: 'block', marginBottom: 6 }}>Symbol</label>
                <input style={inputStyle} placeholder="AAPL" value={symbol} onChange={e => setSymbol(e.target.value)} required />
              </div>
              <div>
                <label style={{ color: '#64748b', fontSize: 12, display: 'block', marginBottom: 6 }}>Side</label>
                <select style={{ ...inputStyle, cursor: 'pointer' }} value={side} onChange={e => setSide(e.target.value)}>
                  <option value="LONG">LONG</option>
                  <option value="SHORT">SHORT</option>
                </select>
              </div>
              <div>
                <label style={{ color: '#64748b', fontSize: 12, display: 'block', marginBottom: 6 }}>Date</label>
                <input style={inputStyle} type="date" value={tradeDate} onChange={e => setTradeDate(e.target.value)} />
              </div>
              <div>
                <label style={{ color: '#64748b', fontSize: 12, display: 'block', marginBottom: 6 }}>Quantity</label>
                <input style={inputStyle} type="number" placeholder="100" value={quantity} onChange={e => setQuantity(e.target.value)} required />
              </div>
              <div>
                <label style={{ color: '#64748b', fontSize: 12, display: 'block', marginBottom: 6 }}>Entry Price</label>
                <input style={inputStyle} type="number" placeholder="150.00" value={entryPrice} onChange={e => setEntryPrice(e.target.value)} required />
              </div>
              <div>
                <label style={{ color: '#64748b', fontSize: 12, display: 'block', marginBottom: 6 }}>Exit Price</label>
                <input style={inputStyle} type="number" placeholder="160.00 (optional)" value={exitPrice} onChange={e => setExitPrice(e.target.value)} />
              </div>
            </div>
            <div style={{ marginBottom: 16 }}>
              <label style={{ color: '#64748b', fontSize: 12, display: 'block', marginBottom: 6 }}>Notes / Journal Entry</label>
              <textarea
                style={{ ...inputStyle, minHeight: 80, resize: 'vertical', fontFamily: 'inherit' }}
                placeholder="What was your setup? How did you feel? What would you do differently?"
                value={notes} onChange={e => setNotes(e.target.value)}
              />
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              <button type="submit" style={{
                background: 'linear-gradient(135deg, #3b82f6, #06b6d4)',
                border: 'none', borderRadius: 8, padding: '10px 24px',
                color: '#fff', fontWeight: 600, fontSize: 14, cursor: 'pointer'
              }}>Save Trade</button>
              <button type="button" onClick={() => setShowForm(false)} style={{
                background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: 8, padding: '10px 24px', color: '#64748b', fontSize: 14, cursor: 'pointer'
              }}>Cancel</button>
            </div>
          </form>
        </div>
      )}

      {/* Filters */}
      <div style={{ display: 'flex', gap: 12, marginBottom: 20, alignItems: 'center' }}>
        <div style={{ position: 'relative', flex: 1 }}>
          <Search size={14} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: '#475569' }} />
          <input
            style={{ ...inputStyle, paddingLeft: 34 }}
            placeholder="Search by symbol..."
            value={search} onChange={e => setSearch(e.target.value)}
          />
        </div>
        {['ALL', 'LONG', 'SHORT'].map(s => (
          <button key={s} onClick={() => setFilterSide(s)} style={{
            padding: '9px 18px', borderRadius: 8, border: 'none', cursor: 'pointer', fontSize: 13, fontWeight: 500,
            background: filterSide === s ? 'rgba(59,130,246,0.2)' : 'rgba(255,255,255,0.04)',
            color: filterSide === s ? '#3b82f6' : '#64748b'
          }}>{s}</button>
        ))}
      </div>

      {/* Table */}
      <div style={{
        background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)',
        borderRadius: 16, overflow: 'hidden'
      }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
          <thead>
            <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
              {['Symbol', 'Side', 'Qty', 'Entry', 'Exit', 'P&L', 'Date', 'Notes', ''].map(h => (
                <th key={h} style={{ padding: '14px 16px', textAlign: 'left', color: '#475569', fontWeight: 500, fontSize: 12, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr><td colSpan={9} style={{ padding: '40px', textAlign: 'center', color: '#334155' }}>No trades found</td></tr>
            ) : filtered.map(t => (
              <tr key={t.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                <td style={{ padding: '14px 16px', color: '#fff', fontWeight: 600 }}>{t.symbol}</td>
                <td style={{ padding: '14px 16px' }}>
                  <span style={{
                    padding: '3px 10px', borderRadius: 6, fontSize: 11, fontWeight: 700,
                    background: t.side === 'LONG' ? 'rgba(34,197,94,0.15)' : 'rgba(239,68,68,0.15)',
                    color: t.side === 'LONG' ? '#22c55e' : '#ef4444'
                  }}>{t.side}</span>
                </td>
                <td style={{ padding: '14px 16px', color: '#94a3b8' }}>{t.quantity}</td>
                <td style={{ padding: '14px 16px', color: '#94a3b8' }}>${t.entry_price}</td>
                <td style={{ padding: '14px 16px', color: '#94a3b8' }}>
                  {t.exit_price ? `$${t.exit_price}` : <span style={{ color: '#334155' }}>Open</span>}
                </td>
                <td style={{ padding: '14px 16px', fontWeight: 700, fontFamily: "'Space Mono', monospace", color: (t.pnl || 0) >= 0 ? '#22c55e' : '#ef4444' }}>
                  {t.pnl != null ? `$${t.pnl.toFixed(2)}` : '—'}
                </td>
                <td style={{ padding: '14px 16px', color: '#475569' }}>
                  {t.trade_date ? new Date(t.trade_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: '2-digit' }) : '—'}
                </td>
                <td style={{ padding: '14px 16px', color: '#475569', maxWidth: 180 }}>
                  <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', display: 'block' }}>
                    {t.notes || <span style={{ color: '#1e293b' }}>—</span>}
                  </span>
                </td>
                <td style={{ padding: '14px 16px' }}>
                  <button onClick={() => deleteTrade(t.id)} style={{
                    background: 'none', border: 'none', color: '#475569',
                    cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4, fontSize: 12
                  }}>
                    <Trash2 size={14} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────
// ANALYTICS
// ─────────────────────────────────────────────
const Analytics: React.FC<{ trades: any[] }> = ({ trades }) => {
  const wins = trades.filter(t => (t.pnl || 0) > 0);
  const losses = trades.filter(t => (t.pnl || 0) < 0);
  const breakeven = trades.filter(t => (t.pnl || 0) === 0);
  const totalPnl = trades.reduce((a, b) => a + (b.pnl || 0), 0);
  const grossWins = wins.reduce((a, b) => a + b.pnl, 0);
  const grossLosses = Math.abs(losses.reduce((a, b) => a + b.pnl, 0));
  const profitFactor = grossLosses > 0 ? (grossWins / grossLosses).toFixed(2) : '—';
  const avgWin = wins.length ? (grossWins / wins.length).toFixed(2) : '0';
  const avgLoss = losses.length ? (grossLosses / losses.length).toFixed(2) : '0';
  const largestWin = wins.length ? Math.max(...wins.map(t => t.pnl)).toFixed(2) : '0';
  const largestLoss = losses.length ? Math.min(...losses.map(t => t.pnl)).toFixed(2) : '0';

  // Consecutive wins/losses
  const sorted = [...trades].sort((a, b) => new Date(a.trade_date).getTime() - new Date(b.trade_date).getTime());
  let maxConsecWins = 0, maxConsecLosses = 0, curW = 0, curL = 0;
  sorted.forEach(t => {
    if ((t.pnl || 0) > 0) { curW++; curL = 0; maxConsecWins = Math.max(maxConsecWins, curW); }
    else if ((t.pnl || 0) < 0) { curL++; curW = 0; maxConsecLosses = Math.max(maxConsecLosses, curL); }
  });

  // Symbol breakdown
  const symbolMap: any = {};
  trades.forEach(t => {
    if (!symbolMap[t.symbol]) symbolMap[t.symbol] = { trades: 0, pnl: 0, wins: 0 };
    symbolMap[t.symbol].trades++;
    symbolMap[t.symbol].pnl += (t.pnl || 0);
    if ((t.pnl || 0) > 0) symbolMap[t.symbol].wins++;
  });
  const symbolData = Object.entries(symbolMap).map(([sym, v]: any) => ({
    symbol: sym, trades: v.trades, pnl: parseFloat(v.pnl.toFixed(2)),
    winRate: Math.round((v.wins / v.trades) * 100)
  })).sort((a, b) => b.pnl - a.pnl);

  const card = (label: string, value: string, color = '#94a3b8') => (
    <div style={{
      background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)',
      borderRadius: 12, padding: '16px 20px'
    }}>
      <p style={{ color: '#475569', fontSize: 11, margin: 0, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{label}</p>
      <p style={{ color, fontSize: 20, fontWeight: 700, margin: '6px 0 0', fontFamily: "'Space Mono', monospace" }}>{value}</p>
    </div>
  );

  return (
    <div style={{ padding: '28px 32px', overflowY: 'auto', flex: 1 }}>
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ color: '#fff', fontSize: 22, fontWeight: 700, margin: 0 }}>Analytics</h1>
        <p style={{ color: '#475569', fontSize: 14, margin: '4px 0 0' }}>Deep performance breakdown</p>
      </div>

      {/* Trade Distribution */}
      <div style={{
        background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)',
        borderRadius: 16, padding: 24, marginBottom: 20
      }}>
        <h3 style={{ color: '#fff', fontSize: 14, fontWeight: 600, margin: '0 0 20px' }}>Trade Distribution</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14 }}>
          {card('Total Trades', `${trades.length}`)}
          {card('Winning Trades', `${wins.length}`, '#22c55e')}
          {card('Losing Trades', `${losses.length}`, '#ef4444')}
          {card('Break Even', `${breakeven.length}`, '#f59e0b')}
        </div>
      </div>

      {/* Performance Metrics */}
      <div style={{
        background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)',
        borderRadius: 16, padding: 24, marginBottom: 20
      }}>
        <h3 style={{ color: '#fff', fontSize: 14, fontWeight: 600, margin: '0 0 20px' }}>Performance Metrics</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14 }}>
          {card('Total P&L', `$${totalPnl.toFixed(2)}`, totalPnl >= 0 ? '#22c55e' : '#ef4444')}
          {card('Profit Factor', `${profitFactor}`, '#3b82f6')}
          {card('Win Rate', `${trades.length ? ((wins.length / trades.length) * 100).toFixed(1) : 0}%`, '#a855f7')}
          {card('Avg Winning Trade', `$${avgWin}`, '#22c55e')}
          {card('Avg Losing Trade', `-$${avgLoss}`, '#ef4444')}
          {card('Largest Win', `$${largestWin}`, '#06b6d4')}
          {card('Largest Loss', `$${largestLoss}`, '#ef4444')}
          {card('Max Consec. Wins', `${maxConsecWins}`, '#22c55e')}
          {card('Max Consec. Losses', `${maxConsecLosses}`, '#ef4444')}
        </div>
      </div>

      {/* Symbol Breakdown */}
      {symbolData.length > 0 && (
        <div style={{
          background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)',
          borderRadius: 16, padding: 24
        }}>
          <h3 style={{ color: '#fff', fontSize: 14, fontWeight: 600, margin: '0 0 20px' }}>By Symbol</h3>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
                {['Symbol', 'Trades', 'Total P&L', 'Win Rate'].map(h => (
                  <th key={h} style={{ padding: '10px 0', textAlign: 'left', color: '#475569', fontWeight: 500, fontSize: 11, textTransform: 'uppercase' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {symbolData.map(s => (
                <tr key={s.symbol} style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                  <td style={{ padding: '12px 0', color: '#fff', fontWeight: 600 }}>{s.symbol}</td>
                  <td style={{ padding: '12px 0', color: '#94a3b8' }}>{s.trades}</td>
                  <td style={{ padding: '12px 0', fontWeight: 700, color: s.pnl >= 0 ? '#22c55e' : '#ef4444', fontFamily: "'Space Mono', monospace" }}>${s.pnl.toFixed(2)}</td>
                  <td style={{ padding: '12px 0', color: s.winRate > 50 ? '#22c55e' : '#ef4444' }}>{s.winRate}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

// ─────────────────────────────────────────────
// CALENDAR
// ─────────────────────────────────────────────
const CalendarView: React.FC<{ trades: any[] }> = ({ trades }) => {
  const [currentDate, setCurrentDate] = useState(new Date());

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const monthName = currentDate.toLocaleString('default', { month: 'long' });

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  // Map trades by date
  const tradesByDate: any = {};
  trades.forEach(t => {
    if (!t.trade_date) return;
    const d = new Date(t.trade_date);
    if (d.getFullYear() === year && d.getMonth() === month) {
      const key = d.getDate();
      if (!tradesByDate[key]) tradesByDate[key] = { pnl: 0, count: 0 };
      tradesByDate[key].pnl += (t.pnl || 0);
      tradesByDate[key].count++;
    }
  });

  const monthPnl = Object.values(tradesByDate).reduce((a: any, b: any) => a + b.pnl, 0) as number;
  const tradingDays = Object.keys(tradesByDate).length;
  const monthTrades = trades.filter(t => {
    if (!t.trade_date) return false;
    const d = new Date(t.trade_date);
    return d.getFullYear() === year && d.getMonth() === month;
  });
  const monthWins = monthTrades.filter(t => (t.pnl || 0) > 0).length;
  const monthWinRate = monthTrades.length ? Math.round((monthWins / monthTrades.length) * 100) : 0;

  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const today = new Date();

  return (
    <div style={{ padding: '28px 32px', overflowY: 'auto', flex: 1 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 28 }}>
        <div>
          <h1 style={{ color: '#fff', fontSize: 22, fontWeight: 700, margin: 0 }}>Trade Calendar</h1>
          <p style={{ color: '#475569', fontSize: 14, margin: '4px 0 0' }}>Monthly performance heatmap</p>
        </div>
        <div style={{ display: 'flex', gap: 32, alignItems: 'center' }}>
          <div style={{ textAlign: 'right' }}>
            <p style={{ color: '#64748b', fontSize: 11, margin: 0, textTransform: 'uppercase' }}>Monthly P&L</p>
            <p style={{ color: monthPnl >= 0 ? '#22c55e' : '#ef4444', fontSize: 20, fontWeight: 700, margin: '2px 0 0', fontFamily: "'Space Mono', monospace" }}>${monthPnl.toFixed(2)}</p>
          </div>
          <div style={{ textAlign: 'right' }}>
            <p style={{ color: '#64748b', fontSize: 11, margin: 0, textTransform: 'uppercase' }}>Win Rate</p>
            <p style={{ color: '#3b82f6', fontSize: 20, fontWeight: 700, margin: '2px 0 0' }}>{monthWinRate}%</p>
          </div>
          <div style={{ textAlign: 'right' }}>
            <p style={{ color: '#64748b', fontSize: 11, margin: 0, textTransform: 'uppercase' }}>Trading Days</p>
            <p style={{ color: '#a855f7', fontSize: 20, fontWeight: 700, margin: '2px 0 0' }}>{tradingDays}</p>
          </div>
          <div style={{ textAlign: 'right' }}>
            <p style={{ color: '#64748b', fontSize: 11, margin: 0, textTransform: 'uppercase' }}>Total Trades</p>
            <p style={{ color: '#94a3b8', fontSize: 20, fontWeight: 700, margin: '2px 0 0' }}>{monthTrades.length}</p>
          </div>
        </div>
      </div>

      <div style={{
        background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)',
        borderRadius: 16, padding: 24
      }}>
        {/* Month nav */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
          <button onClick={() => setCurrentDate(new Date(year, month - 1, 1))} style={{
            background: 'rgba(255,255,255,0.05)', border: 'none', borderRadius: 8,
            padding: '8px 12px', color: '#94a3b8', cursor: 'pointer'
          }}><ChevronLeft size={16} /></button>
          <h2 style={{ color: '#fff', fontSize: 18, fontWeight: 600, margin: 0 }}>
            {monthName} {year}
          </h2>
          <button onClick={() => setCurrentDate(new Date(year, month + 1, 1))} style={{
            background: 'rgba(255,255,255,0.05)', border: 'none', borderRadius: 8,
            padding: '8px 12px', color: '#94a3b8', cursor: 'pointer'
          }}><ChevronRight size={16} /></button>
        </div>

        {/* Day headers */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 6, marginBottom: 6 }}>
          {days.map(d => (
            <div key={d} style={{ textAlign: 'center', color: '#475569', fontSize: 12, fontWeight: 500, padding: '6px 0' }}>{d}</div>
          ))}
        </div>

        {/* Calendar grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 6 }}>
          {Array.from({ length: firstDay }).map((_, i) => <div key={`empty-${i}`} />)}
          {Array.from({ length: daysInMonth }).map((_, i) => {
            const day = i + 1;
            const data = tradesByDate[day];
            const isToday = today.getFullYear() === year && today.getMonth() === month && today.getDate() === day;
            let bg = 'rgba(255,255,255,0.03)';
            let border = '1px solid rgba(255,255,255,0.06)';
            let pnlColor = '#475569';
            if (data) {
              bg = data.pnl > 0 ? 'rgba(34,197,94,0.12)' : 'rgba(239,68,68,0.12)';
              border = data.pnl > 0 ? '1px solid rgba(34,197,94,0.3)' : '1px solid rgba(239,68,68,0.3)';
              pnlColor = data.pnl > 0 ? '#22c55e' : '#ef4444';
            }
            if (isToday) border = '1px solid #3b82f6';

            return (
              <div key={day} style={{
                background: bg, border, borderRadius: 10,
                padding: '10px 8px', minHeight: 72, position: 'relative'
              }}>
                <span style={{
                  fontSize: 12, color: isToday ? '#3b82f6' : '#64748b', fontWeight: isToday ? 700 : 400
                }}>{day}</span>
                {data && (
                  <div style={{ marginTop: 6 }}>
                    <p style={{ color: pnlColor, fontSize: 11, fontWeight: 700, margin: 0, fontFamily: "'Space Mono', monospace" }}>
                      {data.pnl >= 0 ? '+' : ''}${data.pnl.toFixed(0)}
                    </p>
                    <p style={{ color: '#475569', fontSize: 10, margin: '2px 0 0' }}>{data.count} trade{data.count > 1 ? 's' : ''}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Legend */}
        <div style={{ display: 'flex', gap: 20, marginTop: 20, justifyContent: 'flex-end' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <div style={{ width: 12, height: 12, borderRadius: 3, background: 'rgba(34,197,94,0.3)' }} />
            <span style={{ color: '#64748b', fontSize: 12 }}>Profit</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <div style={{ width: 12, height: 12, borderRadius: 3, background: 'rgba(239,68,68,0.3)' }} />
            <span style={{ color: '#64748b', fontSize: 12 }}>Loss</span>
          </div>
        </div>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────
// MAIN LAYOUT
// ─────────────────────────────────────────────
const Layout: React.FC = () => {
  const [collapsed, setCollapsed] = useState(false);
  const [trades, setTrades] = useState<any[]>([]);

  const fetchTrades = async () => {
    try {
      const res = await axios.get(`${API}/api/v1/trades/`, { headers: authHeaders() });
      setTrades(res.data);
    } catch {
      toast.error('Failed to load trades');
    }
  };

  useEffect(() => { fetchTrades(); }, []);

  return (
    <div style={{
      display: 'flex', minHeight: '100vh',
      background: '#080d1a', fontFamily: "'DM Sans', sans-serif"
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&family=Space+Mono:wght@400;700&display=swap');
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #1e293b; border-radius: 3px; }
        input, select, textarea { font-family: 'DM Sans', sans-serif; }
        input[type="date"]::-webkit-calendar-picker-indicator { filter: invert(0.4); }
      `}</style>
      <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflowY: 'auto' }}>
        <Routes>
          <Route path="/" element={<Dashboard trades={trades} />} />
          <Route path="/trades" element={<TradeLog trades={trades} onRefresh={fetchTrades} />} />
          <Route path="/analytics" element={<Analytics trades={trades} />} />
          <Route path="/calendar" element={<CalendarView trades={trades} />} />
        </Routes>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────
// APP
// ─────────────────────────────────────────────
export default function App() {
  return (
    <Router>
      <Toaster position="top-right" toastOptions={{
        style: { background: '#0f172a', color: '#fff', border: '1px solid #1e293b' }
      }} />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/*" element={<ProtectedRoute><Layout /></ProtectedRoute>} />
      </Routes>
    </Router>
  );
}
