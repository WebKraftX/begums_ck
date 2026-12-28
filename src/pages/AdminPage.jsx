import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Calendar,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  ClipboardList,
  Eye,
  EyeOff,
  ExternalLink,
  History,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageCircle,
  Phone,
  RefreshCw,
  Search,
  Settings as SettingsIcon,
  X,
} from 'lucide-react';
import {
  fetchCurrentOwner,
  fetchOrders,
  fetchSettings,
  getAdminToken,
  loginOwner,
  setAdminToken,
  updateOrderStatus,
  updateSettings,
} from '../utils/api';
import { formatINR } from '../data/menuData';

const IST_TIME_ZONE = 'Asia/Kolkata';

function getISTDateKey(dateInput) {
  const d = new Date(dateInput);
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: IST_TIME_ZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(d);
}

function formatISTHuman(iso) {
  try {
    const d = new Date(iso);
    const now = new Date();
    const todayKey = getISTDateKey(now);
    const yesterdayKey = getISTDateKey(new Date(now.getTime() - 86400000));
    const orderKey = getISTDateKey(d);

    const timePart = new Intl.DateTimeFormat('en-IN', {
      timeZone: IST_TIME_ZONE,
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    })
      .format(d)
      .toUpperCase();

    if (orderKey === todayKey) return `Today, ${timePart}`;
    if (orderKey === yesterdayKey) return `Yesterday, ${timePart}`;

    const datePart = new Intl.DateTimeFormat('en-IN', {
      timeZone: IST_TIME_ZONE,
      day: 'numeric',
      month: 'short',
    }).format(d);
    return `${datePart}, ${timePart}`;
  } catch {
    return '';
  }
}

function formatISTTimeOnly(iso) {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      timeZone: IST_TIME_ZONE,
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    })
      .format(new Date(iso))
      .toUpperCase();
  } catch {
    return '';
  }
}

const STATUS_META = {
  new: {
    label: 'New',
    badgeClass: 'border-[#C9A24B] bg-[#FAF3DE] text-[#8A6218]',
    borderAccent: 'border-l-4 border-l-[#C9A24B]',
  },
  accepted: {
    label: 'Accepted',
    badgeClass: 'border-[#9CC3B0] bg-[#EEF7F2] text-[#225E44]',
    borderAccent: 'border-l-4 border-l-[#4F8A6E]',
  },
  completed: {
    label: 'Completed',
    badgeClass: 'border-[#DDD5C4] bg-[#F4F1EA] text-[#5F5B52]',
    borderAccent: 'border-l-4 border-l-[#B7AE99]',
  },
  cancelled: {
    label: 'Cancelled',
    badgeClass: 'border-[#E5C2C2] bg-[#FDF4F4] text-[#8E2A2A]',
    borderAccent: 'border-l-4 border-l-[#C97A7A]',
  },
  abandoned: {
    label: 'Abandoned',
    badgeClass: 'border-[#D5D1C8] bg-[#F1EFEA] text-[#7A766E]',
    borderAccent: 'border-l-4 border-l-[#C9C4B8]',
  },
};

function SkeletonCard() {
  return (
    <div className="animate-pulse rounded-xl border border-[#E7E1D3] bg-white p-5">
      <div className="flex justify-between">
        <div className="h-5 w-24 rounded bg-[#EFE9DB]" />
        <div className="h-4 w-28 rounded bg-[#EFE9DB]" />
      </div>
      <div className="mt-4 space-y-2">
        <div className="h-4 w-3/4 rounded bg-[#F5F0E4]" />
        <div className="h-4 w-1/2 rounded bg-[#F5F0E4]" />
      </div>
      <div className="mt-5 flex justify-between border-t border-[#F2ECE0] pt-3">
        <div className="h-5 w-20 rounded bg-[#EFE9DB]" />
        <div className="h-8 w-28 rounded bg-[#EFE9DB]" />
      </div>
    </div>
  );
}

export default function AdminPage() {
  const [owner, setOwner] = useState(null);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [activeNav, setActiveNav] = useState('dashboard'); // dashboard | orders | history | today | settings
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Login form state (empty by default — owner enters credentials)
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [loggingIn, setLoggingIn] = useState(false);

  // Orders & Settings state
  const [orders, setOrders] = useState([]);
  const [loadingOrders, setLoadingOrders] = useState(true);
  const [ordersError, setOrdersError] = useState('');
  const [updatingId, setUpdatingId] = useState(null);
  const [newHighlightIds, setNewHighlightIds] = useState(() => new Set());
  const knownOrderIdsRef = useRef(null);

  // Orders page filters
  const [statusFilter, setStatusFilter] = useState('all'); // all | new | accepted | completed | cancelled
  const [orderSearch, setOrderSearch] = useState('');

  // Cancel confirmation modal
  const [cancelTarget, setCancelTarget] = useState(null);

  // Order History state
  const [historyRange, setHistoryRange] = useState('month'); // today | 7days | month | custom
  const [customStart, setCustomStart] = useState('');
  const [customEnd, setCustomEnd] = useState('');
  const [historySearch, setHistorySearch] = useState('');
  const [expandedHistoryId, setExpandedHistoryId] = useState(null);
  const [historyPage, setHistoryPage] = useState(1);
  const PAGE_SIZE = 10;

  // Settings state
  const [settings, setSettings] = useState({
    owner_name: 'Begum Sahib',
    whatsapp_number: '919916578600',
    timings: 'Pre-order only · 24 hours ahead',
    address:
      'House 6/11, Grape Gardens, Behind Crystal Girls School, Near Atfaa School, Austin Town, Neelasandra, Bengaluru, Karnataka 560047',
  });
  const [savingSettings, setSavingSettings] = useState(false);

  // Toast notification
  const [toast, setToast] = useState(null);
  const toastTimerRef = useRef(null);

  const showToast = useCallback((message, tone = 'success') => {
    setToast({ message, tone });
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToast(null), 3200);
  }, []);

  const loadOrders = useCallback(async ({ silent = false } = {}) => {
    if (!silent) setLoadingOrders(true);
    setOrdersError('');
    try {
      const list = await fetchOrders();
      if (knownOrderIdsRef.current !== null) {
        const fresh = list
          .filter((o) => !knownOrderIdsRef.current.has(o.id) && o.status === 'new')
          .map((o) => o.id);
        if (fresh.length > 0) {
          setNewHighlightIds((prev) => new Set([...prev, ...fresh]));
          setTimeout(() => {
            setNewHighlightIds((prev) => {
              const next = new Set(prev);
              fresh.forEach((id) => next.delete(id));
              return next;
            });
          }, 5000);
        }
      }
      knownOrderIdsRef.current = new Set(list.map((o) => o.id));
      setOrders(list);
    } catch (err) {
      if (err.status === 401) {
        setAdminToken('');
        setOwner(null);
      } else {
        setOrdersError(err.message || 'Could not load orders');
      }
    } finally {
      setLoadingOrders(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    async function verifySession() {
      const token = getAdminToken();
      if (!token) {
        if (active) setCheckingAuth(false);
        return;
      }
      try {
        const user = await fetchCurrentOwner();
        if (active) {
          setOwner(user);
          setCheckingAuth(false);
        }
      } catch {
        setAdminToken('');
        if (active) {
          setOwner(null);
          setCheckingAuth(false);
        }
      }
    }
    verifySession();
    return () => {
      active = false;
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!owner) return undefined;
    loadOrders();
    fetchSettings()
      .then((s) => {
        if (s) setSettings(s);
      })
      .catch(() => {});
    const timer = setInterval(() => loadOrders({ silent: true }), 15000);
    return () => clearInterval(timer);
  }, [owner, loadOrders]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError('');
    setLoggingIn(true);
    try {
      const user = await loginOwner(email, password);
      setOwner(user);
      setPassword('');
      setActiveNav('dashboard');
    } catch (err) {
      setLoginError(err.message || 'Invalid email or password');
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = () => {
    setAdminToken('');
    setOwner(null);
    setOrders([]);
    knownOrderIdsRef.current = null;
  };

  const handleStatusChange = async (order, nextStatus) => {
    setUpdatingId(order.id);
    try {
      const updated = await updateOrderStatus(order.id, nextStatus);
      setOrders((prev) => prev.map((o) => (o.id === updated.id ? updated : o)));
      const label = STATUS_META[nextStatus]?.label?.toLowerCase() || nextStatus;
      showToast(`Order ${order.order_number} marked ${label}`);
    } catch (err) {
      showToast(err.message || 'Failed to update order', 'error');
    } finally {
      setUpdatingId(null);
      setCancelTarget(null);
    }
  };

  const handleSaveSettings = async (e) => {
    e.preventDefault();
    setSavingSettings(true);
    try {
      const updated = await updateSettings(settings);
      setSettings(updated);
      showToast('Settings saved');
    } catch (err) {
      showToast(err.message || 'Failed to save settings', 'error');
    } finally {
      setSavingSettings(false);
    }
  };

  // Exclude pending_sent & abandoned from active Admin counts, Dashboard, Orders, and Today
  const activeAdminOrders = useMemo(
    () => orders.filter((o) => o.status !== 'abandoned' && o.status !== 'pending_sent'),
    [orders]
  );

  // Derived metrics
  const countsByStatus = useMemo(() => {
    const counts = {
      all: activeAdminOrders.length,
      new: 0,
      accepted: 0,
      completed: 0,
      cancelled: 0,
    };
    activeAdminOrders.forEach((o) => {
      if (counts[o.status] !== undefined) counts[o.status] += 1;
    });
    return counts;
  }, [activeAdminOrders]);

  const todayKey = getISTDateKey(new Date());
  const todayMetrics = useMemo(() => {
    const todayOrders = activeAdminOrders.filter((o) => getISTDateKey(o.created_at) === todayKey);
    const activeRevenueOrders = todayOrders.filter((o) => o.status !== 'cancelled');
    const revenueToday = activeRevenueOrders.reduce((s, o) => s + (o.total || 0), 0);
    const avgOrderValue =
      activeRevenueOrders.length > 0
        ? Math.round(revenueToday / activeRevenueOrders.length)
        : 0;
    const completedToday = todayOrders.filter((o) => o.status === 'completed');
    const cancelledToday = todayOrders.filter((o) => o.status === 'cancelled');

    const dishQtyMap = new Map();
    activeRevenueOrders.forEach((o) => {
      (o.items || []).forEach((it) => {
        dishQtyMap.set(it.dish_name, (dishQtyMap.get(it.dish_name) || 0) + (it.qty || 0));
      });
    });
    const bestSellers = Array.from(dishQtyMap.entries())
      .map(([name, qty]) => ({ name, qty }))
      .sort((a, b) => b.qty - a.qty);

    return {
      ordersTodayCount: todayOrders.length,
      revenueToday,
      avgOrderValue,
      completedToday,
      cancelledTodayCount: cancelledToday.length,
      bestSellers,
    };
  }, [activeAdminOrders, todayKey]);

  const filteredOrders = useMemo(() => {
    const q = orderSearch.trim().toLowerCase();
    return activeAdminOrders.filter((o) => {
      if (statusFilter !== 'all' && o.status !== statusFilter) return false;
      if (!q) return true;
      return (
        o.order_number.toLowerCase().includes(q) ||
        o.customer_name.toLowerCase().includes(q) ||
        (o.phone || '').toLowerCase().includes(q)
      );
    });
  }, [activeAdminOrders, statusFilter, orderSearch]);

  const filteredHistory = useMemo(() => {
    const now = new Date();
    const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
    const sevenDaysAgo = todayStart - 6 * 86400000;
    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1).getTime();
    const q = historySearch.trim().toLowerCase();

    return orders.filter((o) => {
      const t = new Date(o.created_at).getTime();
      if (historyRange === 'today' && getISTDateKey(o.created_at) !== todayKey) return false;
      if (historyRange === '7days' && t < sevenDaysAgo) return false;
      if (historyRange === 'month' && t < monthStart) return false;
      if (historyRange === 'custom') {
        if (customStart) {
          const s = new Date(`${customStart}T00:00:00`).getTime();
          if (t < s) return false;
        }
        if (customEnd) {
          const e = new Date(`${customEnd}T23:59:59`).getTime();
          if (t > e) return false;
        }
      }
      if (!q) return true;
      return (
        o.order_number.toLowerCase().includes(q) ||
        o.customer_name.toLowerCase().includes(q) ||
        (o.phone || '').toLowerCase().includes(q)
      );
    });
  }, [orders, historyRange, customStart, customEnd, historySearch, todayKey]);

  const historyTotalPages = Math.max(1, Math.ceil(filteredHistory.length / PAGE_SIZE));
  const pagedHistory = filteredHistory.slice(
    (historyPage - 1) * PAGE_SIZE,
    historyPage * PAGE_SIZE
  );
  const historyPeriodSum = useMemo(
    () =>
      filteredHistory
        .filter((o) => o.status !== 'cancelled' && o.status !== 'abandoned')
        .reduce((s, o) => s + (o.total || 0), 0),
    [filteredHistory]
  );

  // Loading auth screen
  if (checkingAuth) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#FAF7F0] text-[#1A1D26]">
        <div className="w-full max-w-sm space-y-3 px-4">
          <SkeletonCard />
        </div>
      </div>
    );
  }

  // LOGIN SCREEN
  if (!owner) {
    return (
      <div className="flex min-h-[100dvh] items-start justify-center bg-[#FAF7F0] px-4 pt-6 pb-8 text-[#1A1D26] sm:items-center sm:py-12">
        <div className="w-full max-w-md rounded-xl border border-[#E7E1D3] bg-white p-6 shadow-sm sm:p-8">
          <div className="mb-5 border-b border-[#EFE9DB] pb-4 text-center sm:mb-6 sm:pb-5">
            <img
              src="/images/begums-logo.png"
              alt="Begum's Authentic Hyderabadi Kitchen"
              className="mx-auto mb-3 h-12 w-auto rounded-sm bg-[#0A1128] px-3 py-1.5 object-contain"
            />
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9A7830]">
              Owner Console
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label
                htmlFor="admin-email"
                className="mb-1.5 block text-xs font-medium uppercase tracking-[0.12em] text-[#5F5B52]"
              >
                Email
              </label>
              <input
                id="admin-email"
                type="email"
                required
                autoComplete="off"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter owner email"
                className="w-full rounded-lg border border-[#DDD5C4] bg-[#FDFBF7] px-3.5 py-2.5 text-sm text-[#1A1D26] outline-none focus:border-[#C9A24B]"
              />
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="mb-1.5 block text-xs font-medium uppercase tracking-[0.12em] text-[#5F5B52]"
              >
                Password
              </label>
              <div className="relative">
                <input
                  id="admin-password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-lg border border-[#DDD5C4] bg-[#FDFBF7] py-2.5 pr-10 pl-3.5 text-sm text-[#1A1D26] outline-none focus:border-[#C9A24B]"
                  placeholder="Enter password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer text-[#7A7467] transition-colors hover:text-[#1A1D26]"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {loginError && (
              <p className="rounded-lg border border-[#E5C2C2] bg-[#FDF4F4] px-3 py-2 text-xs text-[#8E2A2A]">
                {loginError}
              </p>
            )}

            <button
              type="submit"
              disabled={loggingIn}
              className="w-full cursor-pointer rounded-lg border border-[#C9A24B] bg-[#C9A24B] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#1A1206] transition-colors hover:bg-[#B8903A] disabled:opacity-60"
            >
              {loggingIn ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <div className="mt-6 text-center">
            <Link
              to="/"
              className="text-xs font-medium text-[#7A6A4A] underline decoration-[#C9A24B]/50 underline-offset-4 hover:text-[#1A1D26]"
            >
              View Site
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'orders', label: 'Orders', icon: ClipboardList, badge: countsByStatus.new },
    { id: 'history', label: 'Order History', icon: History },
    { id: 'today', label: 'Today', icon: Calendar },
    { id: 'settings', label: 'Settings', icon: SettingsIcon },
  ];

  const SidebarContent = (
    <div className="flex h-full flex-col justify-between bg-white">
      <div>
        {/* Brand Logo at top-left (same royal navy blue #0A1128 as logo) */}
        <div className="flex items-center justify-between border-b border-[#C9A24B]/35 bg-[#0A1128] px-5 py-4">
          <Link to="/admin" onClick={() => setActiveNav('dashboard')} className="inline-flex items-center">
            <img
              src="/images/begums-logo.png"
              alt="Begum's"
              className="h-10 w-auto object-contain"
            />
          </Link>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(false)}
            className="rounded-md p-1 text-[#F5E6C8] lg:hidden"
            aria-label="Close sidebar"
          >
            <X size={18} />
          </button>
        </div>

        {/* Navigation Links */}
        <nav className="space-y-1 px-3 py-4" aria-label="Admin navigation">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeNav === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveNav(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`flex w-full cursor-pointer items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm font-medium transition-colors ${
                  active
                    ? 'border border-[#C9A24B]/50 bg-[#FAF5E8] text-[#7A5915]'
                    : 'text-[#4A463E] hover:bg-[#FAF7F0] hover:text-[#1A1D26]'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <Icon size={16} className={active ? 'text-[#9A7830]' : 'text-[#7A7467]'} />
                  <span>{item.label}</span>
                </span>
                {item.badge > 0 && (
                  <span className="inline-flex min-w-[20px] items-center justify-center rounded-full bg-[#C0392B] px-1.5 py-0.5 text-[11px] font-semibold text-white">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom: View Site, Owner Email, Logout */}
      <div className="space-y-3 border-t border-[#EFE9DB] px-4 py-4">
        <Link
          to="/"
          className="flex items-center justify-between rounded-lg border border-[#E7E1D3] px-3 py-2 text-xs font-medium text-[#4A463E] transition-colors hover:border-[#C9A24B] hover:text-[#1A1D26]"
        >
          <span>View Site</span>
          <ExternalLink size={13} className="text-[#9A7830]" />
        </Link>
        <div className="px-1">
          <p className="truncate text-xs font-medium text-[#1A1D26]">{settings.owner_name}</p>
          <p className="truncate text-[11px] text-[#7A7467]">{owner.email}</p>
        </div>
        <button
          type="button"
          onClick={handleLogout}
          className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-[#DDD5C4] px-3 py-2 text-xs font-medium text-[#5F5B52] transition-colors hover:border-[#C9A24B] hover:text-[#1A1D26]"
        >
          <LogOut size={13} />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-[100dvh] w-full bg-[#FAF7F0] text-[#1A1D26]">
      {/* Desktop Fixed Sidebar */}
      <aside className="hidden w-64 shrink-0 border-r border-[#E7E1D3] bg-white lg:block">
        <div className="sticky top-0 h-screen">{SidebarContent}</div>
      </aside>

      {/* Mobile Drawer Sidebar */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/30"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative z-10 h-full w-64 border-r border-[#E7E1D3] bg-white shadow-xl">
            {SidebarContent}
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Mobile Header Bar (same royal navy blue #0A1128 as logo) */}
        <header className="flex items-center justify-between border-b border-[#C9A24B]/35 bg-[#0A1128] px-4 py-3 lg:hidden">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            className="inline-flex items-center gap-2 rounded-md border border-[#C9A24B]/50 px-2.5 py-1.5 text-xs font-medium text-[#F5E6C8]"
            aria-label="Open menu"
          >
            <Menu size={16} />
            <span>Menu</span>
          </button>
          <img
            src="/images/begums-logo.png"
            alt="Begum's"
            className="h-9 w-auto object-contain"
          />
          {countsByStatus.new > 0 ? (
            <button
              type="button"
              onClick={() => setActiveNav('orders')}
              className="rounded-full bg-[#C0392B] px-2.5 py-0.5 text-[11px] font-semibold text-white"
            >
              {countsByStatus.new} New
            </button>
          ) : (
            <span className="w-10" />
          )}
        </header>

        <main className="mx-auto w-full max-w-5xl flex-1 px-4 pt-6 pb-20 sm:px-8 sm:py-8">
          {ordersError && (
            <div className="mb-6 rounded-lg border border-[#E5C2C2] bg-[#FDF4F4] px-4 py-3 text-sm text-[#8E2A2A]">
              {ordersError}
            </div>
          )}

          {/* 1. DASHBOARD */}
          {activeNav === 'dashboard' && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9A7830]">
                    Assalamu Alaikum, {settings.owner_name}
                  </p>
                  <h1
                    className="mt-1 text-[28px] sm:text-[32px] font-semibold text-[#1A1D26]"
                    style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                  >
                    Kitchen Overview
                  </h1>
                </div>
                <button
                  type="button"
                  onClick={() => loadOrders()}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#DDD5C4] bg-white px-3.5 py-2 text-xs font-medium text-[#4A463E] hover:border-[#C9A24B]"
                >
                  <RefreshCw size={13} className={loadingOrders ? 'animate-spin' : ''} />
                  <span>Refresh</span>
                </button>
              </div>

              {/* 4 Stat Cards */}
              <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                <div className="rounded-xl border border-[#E7E1D3] bg-white p-5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8A6A28]">
                    New Orders
                  </p>
                  <p className="mt-2 text-2xl sm:text-3xl font-semibold text-[#1A1D26]">
                    {loadingOrders ? '—' : countsByStatus.new}
                  </p>
                </div>
                <div className="rounded-xl border border-[#E7E1D3] bg-white p-5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8A6A28]">
                    Orders Today
                  </p>
                  <p className="mt-2 text-2xl sm:text-3xl font-semibold text-[#1A1D26]">
                    {loadingOrders ? '—' : todayMetrics.ordersTodayCount}
                  </p>
                </div>
                <div className="rounded-xl border border-[#E7E1D3] bg-white p-5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8A6A28]">
                    Revenue Today
                  </p>
                  <p className="mt-2 text-2xl sm:text-3xl font-semibold text-[#1A1D26]">
                    {loadingOrders ? '—' : formatINR(todayMetrics.revenueToday)}
                  </p>
                </div>
                <div className="rounded-xl border border-[#E7E1D3] bg-white p-5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8A6A28]">
                    Total All-Time
                  </p>
                  <p className="mt-2 text-2xl sm:text-3xl font-semibold text-[#1A1D26]">
                    {loadingOrders ? '—' : activeAdminOrders.length}
                  </p>
                </div>
              </div>

              {todayMetrics.ordersTodayCount === 0 && !loadingOrders && (
                <div className="rounded-xl border border-[#E7E1D3] bg-white px-5 py-4 text-sm text-[#5F5B52]">
                  No orders yet today. Orders placed on WhatsApp will appear here automatically.
                </div>
              )}

              {/* Latest 5 Orders Mini-List */}
              <div className="rounded-xl border border-[#E7E1D3] bg-white p-5 sm:p-6">
                <div className="mb-4 flex items-center justify-between border-b border-[#F2ECE0] pb-3">
                  <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#6B665B]">
                    Latest 5 Orders
                  </h2>
                  <button
                    type="button"
                    onClick={() => setActiveNav('orders')}
                    className="cursor-pointer text-xs font-semibold text-[#8A6A28] hover:text-[#1A1D26]"
                  >
                    Open Orders →
                  </button>
                </div>

                {loadingOrders ? (
                  <div className="space-y-3">
                    <SkeletonCard />
                    <SkeletonCard />
                  </div>
                ) : activeAdminOrders.length === 0 ? (
                  <p className="py-6 text-center text-sm text-[#6B665B]">
                    No orders recorded yet.
                  </p>
                ) : (
                  <ul className="divide-y divide-[#F2ECE0]">
                    {activeAdminOrders.slice(0, 5).map((o) => {
                      const meta = STATUS_META[o.status] || STATUS_META.new;
                      return (
                        <li
                          key={o.id}
                          className="flex flex-wrap items-center justify-between gap-3 py-3 text-sm"
                        >
                          <div className="min-w-0">
                            <div className="flex items-center gap-2.5">
                              <span className="font-semibold text-[#1A1D26]">
                                {o.order_number}
                              </span>
                              <span
                                className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.1em] ${meta.badgeClass}`}
                              >
                                {meta.label}
                              </span>
                            </div>
                            <p className="mt-0.5 text-xs text-[#6B665B]">
                              {o.customer_name} · {formatISTHuman(o.created_at)}
                            </p>
                          </div>
                          <span className="font-semibold text-[#1A1D26]">
                            {formatINR(o.total)}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            </div>
          )}

          {/* 2. ORDERS (main working page) */}
          {activeNav === 'orders' && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h1
                    className="text-[28px] font-semibold text-[#1A1D26]"
                    style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                  >
                    Orders
                  </h1>
                  <p className="text-sm text-[#6B665B]">
                    Auto-refreshes every 15 seconds. New WhatsApp pre-orders appear at top.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => loadOrders()}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#DDD5C4] bg-white px-3.5 py-2 text-xs font-medium text-[#4A463E] hover:border-[#C9A24B]"
                >
                  <RefreshCw size={13} className={loadingOrders ? 'animate-spin' : ''} />
                  <span>Refresh</span>
                </button>
              </div>

              {/* Filter tabs + Search */}
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-wrap gap-1.5">
                  {[
                    { id: 'all', label: 'All' },
                    { id: 'new', label: 'New' },
                    { id: 'accepted', label: 'Accepted' },
                    { id: 'completed', label: 'Completed' },
                    { id: 'cancelled', label: 'Cancelled' },
                  ].map((tab) => {
                    const active = statusFilter === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setStatusFilter(tab.id)}
                        className={`cursor-pointer rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                          active
                            ? 'border-[#C9A24B] bg-[#FAF5E8] text-[#7A5915]'
                            : 'border-[#E7E1D3] bg-white text-[#5F5B52] hover:border-[#C9A24B]/60'
                        }`}
                      >
                        {tab.label} ({countsByStatus[tab.id]})
                      </button>
                    );
                  })}
                </div>

                <div className="relative w-full sm:w-64">
                  <Search
                    size={14}
                    className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-[#8A8375]"
                  />
                  <input
                    type="text"
                    value={orderSearch}
                    onChange={(e) => setOrderSearch(e.target.value)}
                    placeholder="Search order, name, phone..."
                    className="w-full rounded-lg border border-[#DDD5C4] bg-white py-2 pr-3 pl-8 text-xs text-[#1A1D26] outline-none focus:border-[#C9A24B]"
                  />
                </div>
              </div>

              {loadingOrders ? (
                <div className="space-y-4">
                  <SkeletonCard />
                  <SkeletonCard />
                  <SkeletonCard />
                </div>
              ) : filteredOrders.length === 0 ? (
                <div className="rounded-xl border border-[#E7E1D3] bg-white p-10 text-center">
                  <p className="text-sm font-medium text-[#1A1D26]">No matching orders</p>
                  <p className="mt-1 text-xs text-[#6B665B]">
                    Try clearing the search or switching status tabs. New customer orders placed via
                    WhatsApp will show up here automatically.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredOrders.map((order) => {
                    const meta = STATUS_META[order.status] || STATUS_META.new;
                    const itemCount = (order.items || []).reduce((s, it) => s + (it.qty || 0), 0);
                    const cleanPhone = (order.phone || '').replace(/[^0-9+]/g, '');
                    const waDigits = cleanPhone.replace(/^\+/, '');
                    const isHighlighted = newHighlightIds.has(order.id);

                    return (
                      <article
                        key={order.id}
                        className={`rounded-xl border border-[#E7E1D3] ${meta.borderAccent} p-5 sm:p-6 transition-colors duration-700 ${
                          isHighlighted ? 'bg-[#FFF9EB]' : 'bg-white'
                        }`}
                      >
                        <div className="flex flex-col justify-between gap-3 border-b border-[#F2ECE0] pb-4 sm:flex-row sm:items-start">
                          <div>
                            <div className="flex flex-wrap items-center gap-2.5">
                              <span className="text-xl font-bold tracking-wide text-[#1A1D26]">
                                {order.order_number}
                              </span>
                              <span
                                className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-[0.1em] ${meta.badgeClass}`}
                              >
                                {meta.label}
                              </span>
                            </div>
                            <p className="mt-1 text-xs text-[#6B665B]">
                              {formatISTHuman(order.created_at)} · {itemCount}{' '}
                              {itemCount === 1 ? 'item' : 'items'}
                            </p>
                          </div>

                          <div className="sm:text-right">
                            <p className="text-sm font-semibold text-[#1A1D26]">
                              {order.customer_name}
                            </p>
                            {order.phone && (
                              <div className="mt-1 flex flex-wrap items-center gap-3 sm:justify-end">
                                <a
                                  href={`tel:${cleanPhone}`}
                                  className="inline-flex items-center gap-1 text-xs font-medium text-[#5F5B52] hover:text-[#1A1D26]"
                                >
                                  <Phone size={12} className="text-[#9A7830]" />
                                  <span>{order.phone}</span>
                                </a>
                                {waDigits && (
                                  <a
                                    href={`https://wa.me/${waDigits}?text=${encodeURIComponent(
                                      `Assalamu Alaikum ${order.customer_name}, regarding your Begum's Kitchen order ${order.order_number}:`
                                    )}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1 text-xs font-medium text-[#225E44] hover:underline"
                                  >
                                    <MessageCircle size={12} />
                                    <span>WhatsApp</span>
                                  </a>
                                )}
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Items */}
                        <ul className="mt-4 space-y-2 text-sm text-[#2D313B]">
                          {(order.items || []).map((it, idx) => (
                            <li
                              key={`${order.id}-it-${idx}`}
                              className="flex items-baseline justify-between gap-3"
                            >
                              <span>
                                <strong className="font-semibold">{it.qty}×</strong> {it.dish_name}
                              </span>
                              <span className="shrink-0 text-[#5F5B52]">
                                {formatINR(it.price * it.qty)}
                              </span>
                            </li>
                          ))}
                        </ul>

                        {/* Total + Status Flow Buttons */}
                        <div className="mt-5 flex flex-col justify-between gap-4 border-t border-[#F2ECE0] pt-4 sm:flex-row sm:items-center">
                          <div>
                            <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#6B665B]">
                              Total
                            </span>
                            <p className="text-xl font-bold text-[#1A1D26]">
                              {formatINR(order.total)}
                            </p>
                          </div>

                          <div className="flex flex-wrap items-center gap-2">
                            {order.status === 'new' && (
                              <button
                                type="button"
                                disabled={updatingId === order.id}
                                onClick={() => handleStatusChange(order, 'accepted')}
                                className="cursor-pointer rounded-lg border border-[#4F8A6E] bg-[#EEF7F2] px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#225E44] hover:bg-[#DFEFE6] disabled:opacity-50"
                              >
                                Accept
                              </button>
                            )}
                            {(order.status === 'new' || order.status === 'accepted') && (
                              <button
                                type="button"
                                disabled={updatingId === order.id}
                                onClick={() => handleStatusChange(order, 'completed')}
                                className="cursor-pointer rounded-lg border border-[#C9A24B] bg-[#C9A24B] px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#1A1206] hover:bg-[#B8903A] disabled:opacity-50"
                              >
                                Mark Completed
                              </button>
                            )}
                            {order.status !== 'cancelled' && order.status !== 'completed' && (
                              <button
                                type="button"
                                disabled={updatingId === order.id}
                                onClick={() => setCancelTarget(order)}
                                className="cursor-pointer rounded-lg border border-[#E5C2C2] bg-[#FDF4F4] px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#8E2A2A] hover:bg-[#F9E4E4] disabled:opacity-50"
                              >
                                Cancel
                              </button>
                            )}
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* 3. ORDER HISTORY */}
          {activeNav === 'history' && (
            <div className="space-y-6">
              <div>
                <h1
                  className="text-[28px] font-semibold text-[#1A1D26]"
                  style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                >
                  Order History
                </h1>
                <p className="text-sm text-[#6B665B]">
                  Search and review past orders by date range.
                </p>
              </div>

              <div className="flex flex-col gap-3 rounded-xl border border-[#E7E1D3] bg-white p-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {[
                      { id: 'today', label: 'Today' },
                      { id: '7days', label: 'Last 7 Days' },
                      { id: 'month', label: 'This Month' },
                      { id: 'custom', label: 'Custom' },
                    ].map((r) => (
                      <button
                        key={r.id}
                        type="button"
                        onClick={() => {
                          setHistoryRange(r.id);
                          setHistoryPage(1);
                        }}
                        className={`cursor-pointer rounded-full border px-3 py-1.5 text-xs font-medium ${
                          historyRange === r.id
                            ? 'border-[#C9A24B] bg-[#FAF5E8] text-[#7A5915]'
                            : 'border-[#E7E1D3] text-[#5F5B52] hover:border-[#C9A24B]/60'
                        }`}
                      >
                        {r.label}
                      </button>
                    ))}
                  </div>

                  <div className="relative w-full sm:w-64">
                    <Search
                      size={14}
                      className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-[#8A8375]"
                    />
                    <input
                      type="text"
                      value={historySearch}
                      onChange={(e) => {
                        setHistorySearch(e.target.value);
                        setHistoryPage(1);
                      }}
                      placeholder="Search order, name, phone..."
                      className="w-full rounded-lg border border-[#DDD5C4] bg-[#FDFBF7] py-2 pr-3 pl-8 text-xs text-[#1A1D26] outline-none focus:border-[#C9A24B]"
                    />
                  </div>
                </div>

                {historyRange === 'custom' && (
                  <div className="flex flex-wrap items-center gap-3 border-t border-[#F2ECE0] pt-3 text-xs">
                    <label className="flex items-center gap-2 text-[#5F5B52]">
                      <span>From</span>
                      <input
                        type="date"
                        value={customStart}
                        onChange={(e) => {
                          setCustomStart(e.target.value);
                          setHistoryPage(1);
                        }}
                        className="rounded border border-[#DDD5C4] px-2 py-1 text-[#1A1D26]"
                      />
                    </label>
                    <label className="flex items-center gap-2 text-[#5F5B52]">
                      <span>To</span>
                      <input
                        type="date"
                        value={customEnd}
                        onChange={(e) => {
                          setCustomEnd(e.target.value);
                          setHistoryPage(1);
                        }}
                        className="rounded border border-[#DDD5C4] px-2 py-1 text-[#1A1D26]"
                      />
                    </label>
                  </div>
                )}
              </div>

              {/* Expandable History Rows */}
              <div className="overflow-hidden rounded-xl border border-[#E7E1D3] bg-white">
                {loadingOrders ? (
                  <div className="space-y-3 p-4">
                    <SkeletonCard />
                    <SkeletonCard />
                  </div>
                ) : pagedHistory.length === 0 ? (
                  <p className="p-8 text-center text-sm text-[#6B665B]">
                    No orders found for this period.
                  </p>
                ) : (
                  <div className="divide-y divide-[#F2ECE0]">
                    {pagedHistory.map((order) => {
                      const isExpanded = expandedHistoryId === order.id;
                      const meta = STATUS_META[order.status] || STATUS_META.new;
                      const isAbandoned = order.status === 'abandoned';
                      return (
                        <div key={order.id} className={isAbandoned ? 'opacity-60' : ''}>
                          <button
                            type="button"
                            onClick={() =>
                              setExpandedHistoryId(isExpanded ? null : order.id)
                            }
                            className="flex w-full cursor-pointer flex-wrap items-center justify-between gap-3 px-5 py-3.5 text-left text-sm hover:bg-[#FAF7F0]"
                          >
                            <div className="flex items-center gap-3">
                              {isExpanded ? (
                                <ChevronDown size={15} className="text-[#8A6A28]" />
                              ) : (
                                <ChevronRight size={15} className="text-[#8A8375]" />
                              )}
                              <div>
                                <span className="font-semibold text-[#1A1D26]">
                                  {order.order_number}
                                </span>
                                <span className="ml-2 text-xs text-[#5F5B52]">
                                  {order.customer_name}
                                </span>
                                <p className="text-xs text-[#7A7467]">
                                  {formatISTHuman(order.created_at)}
                                </p>
                              </div>
                            </div>
                            <div className="flex items-center gap-3">
                              <span
                                className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase ${meta.badgeClass}`}
                              >
                                {meta.label}
                              </span>
                              <span className="font-semibold text-[#1A1D26]">
                                {formatINR(order.total)}
                              </span>
                            </div>
                          </button>

                          {isExpanded && (
                            <div className="border-t border-[#F5F0E4] bg-[#FDFBF7] px-5 py-4 text-xs text-[#3F3C36]">
                              {order.phone && (
                                <p className="mb-2 text-[#5F5B52]">Phone: {order.phone}</p>
                              )}
                              <ul className="space-y-1.5">
                                {(order.items || []).map((it, idx) => (
                                  <li key={idx} className="flex justify-between">
                                    <span>
                                      {it.qty}× {it.dish_name}
                                    </span>
                                    <span>{formatINR(it.price * it.qty)}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* Totals + Pagination Footer */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E7E1D3] bg-[#FAF7F0] px-5 py-3 text-xs">
                  <div className="font-medium text-[#4A463E]">
                    Showing <strong>{filteredHistory.length}</strong> orders · Period Total:{' '}
                    <strong className="text-[#1A1D26]">{formatINR(historyPeriodSum)}</strong>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={historyPage <= 1}
                      onClick={() => setHistoryPage((p) => Math.max(1, p - 1))}
                      className="cursor-pointer rounded border border-[#DDD5C4] bg-white px-2.5 py-1 disabled:opacity-40"
                    >
                      Prev
                    </button>
                    <span>
                      Page {historyPage} of {historyTotalPages}
                    </span>
                    <button
                      type="button"
                      disabled={historyPage >= historyTotalPages}
                      onClick={() => setHistoryPage((p) => Math.min(historyTotalPages, p + 1))}
                      className="cursor-pointer rounded border border-[#DDD5C4] bg-white px-2.5 py-1 disabled:opacity-40"
                    >
                      Next
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 4. TODAY */}
          {activeNav === 'today' && (
            <div className="space-y-6">
              <div>
                <h1
                  className="text-[28px] font-semibold text-[#1A1D26]"
                  style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                >
                  Today&apos;s Summary
                </h1>
                <p className="text-sm text-[#6B665B]">
                  Live kitchen activity for today (IST).
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                <div className="rounded-xl border border-[#E7E1D3] bg-white p-5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8A6A28]">
                    Orders Today
                  </p>
                  <p className="mt-2 text-2xl sm:text-3xl font-semibold text-[#1A1D26]">
                    {todayMetrics.ordersTodayCount}
                  </p>
                </div>
                <div className="rounded-xl border border-[#E7E1D3] bg-white p-5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8A6A28]">
                    Revenue Today
                  </p>
                  <p className="mt-2 text-2xl sm:text-3xl font-semibold text-[#1A1D26]">
                    {formatINR(todayMetrics.revenueToday)}
                  </p>
                </div>
                <div className="rounded-xl border border-[#E7E1D3] bg-white p-5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8A6A28]">
                    Avg Order Value
                  </p>
                  <p className="mt-2 text-2xl sm:text-3xl font-semibold text-[#1A1D26]">
                    {formatINR(todayMetrics.avgOrderValue)}
                  </p>
                </div>
                <div className="rounded-xl border border-[#E7E1D3] bg-white p-5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8A6A28]">
                    Completed / Cancelled
                  </p>
                  <p className="mt-2 text-2xl sm:text-3xl font-semibold text-[#1A1D26]">
                    {todayMetrics.completedToday.length} / {todayMetrics.cancelledTodayCount}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                {/* Today's Completed Orders */}
                <div className="rounded-xl border border-[#E7E1D3] bg-white p-5 sm:p-6">
                  <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#6B665B]">
                    Completed Orders Today ({todayMetrics.completedToday.length})
                  </h2>
                  {todayMetrics.completedToday.length === 0 ? (
                    <p className="text-sm text-[#6B665B]">No completed orders yet today.</p>
                  ) : (
                    <ul className="divide-y divide-[#F2ECE0]">
                      {todayMetrics.completedToday.map((o) => (
                        <li
                          key={o.id}
                          className="flex items-center justify-between gap-3 py-3 text-sm"
                        >
                          <div>
                            <span className="font-semibold text-[#1A1D26]">{o.order_number}</span>
                            <span className="ml-2 text-[#5F5B52]">{o.customer_name}</span>
                            <p className="text-xs text-[#7A7467]">
                              {formatISTTimeOnly(o.created_at)}
                            </p>
                          </div>
                          <span className="font-semibold text-[#1A1D26]">
                            {formatINR(o.total)}
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                {/* Best-selling dishes today */}
                <div className="rounded-xl border border-[#E7E1D3] bg-white p-5 sm:p-6">
                  <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#6B665B]">
                    Best-Selling Dishes Today
                  </h2>
                  {todayMetrics.bestSellers.length === 0 ? (
                    <p className="text-sm text-[#6B665B]">No dishes sold yet today.</p>
                  ) : (
                    <ul className="divide-y divide-[#F2ECE0]">
                      {todayMetrics.bestSellers.map((dish) => (
                        <li
                          key={dish.name}
                          className="flex items-center justify-between gap-3 py-3 text-sm"
                        >
                          <span className="text-[#1A1D26]">{dish.name}</span>
                          <span className="shrink-0 rounded-full border border-[#C9A24B]/50 bg-[#FAF5E8] px-2.5 py-0.5 text-xs font-semibold text-[#8A6A28]">
                            {dish.qty} sold
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* 5. SETTINGS */}
          {activeNav === 'settings' && (
            <div className="space-y-6">
              <div>
                <h1
                  className="text-[28px] font-semibold text-[#1A1D26]"
                  style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                >
                  Settings
                </h1>
                <p className="text-sm text-[#6B665B]">
                  Update owner greeting, WhatsApp order number, timings, and address.
                </p>
              </div>

              <form
                onSubmit={handleSaveSettings}
                className="max-w-xl space-y-4 rounded-xl border border-[#E7E1D3] bg-white p-6"
              >
                <div>
                  <label className="mb-1.5 block text-xs font-medium uppercase tracking-[0.12em] text-[#5F5B52]">
                    Owner Name (Greeting)
                  </label>
                  <input
                    type="text"
                    required
                    value={settings.owner_name}
                    onChange={(e) =>
                      setSettings((s) => ({ ...s, owner_name: e.target.value }))
                    }
                    className="w-full rounded-lg border border-[#DDD5C4] bg-[#FDFBF7] px-3.5 py-2.5 text-sm text-[#1A1D26] outline-none focus:border-[#C9A24B]"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium uppercase tracking-[0.12em] text-[#5F5B52]">
                    Restaurant WhatsApp Number (with country code)
                  </label>
                  <input
                    type="text"
                    required
                    value={settings.whatsapp_number}
                    onChange={(e) =>
                      setSettings((s) => ({ ...s, whatsapp_number: e.target.value }))
                    }
                    className="w-full rounded-lg border border-[#DDD5C4] bg-[#FDFBF7] px-3.5 py-2.5 text-sm text-[#1A1D26] outline-none focus:border-[#C9A24B]"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium uppercase tracking-[0.12em] text-[#5F5B52]">
                    Timings
                  </label>
                  <input
                    type="text"
                    required
                    value={settings.timings}
                    onChange={(e) =>
                      setSettings((s) => ({ ...s, timings: e.target.value }))
                    }
                    className="w-full rounded-lg border border-[#DDD5C4] bg-[#FDFBF7] px-3.5 py-2.5 text-sm text-[#1A1D26] outline-none focus:border-[#C9A24B]"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium uppercase tracking-[0.12em] text-[#5F5B52]">
                    Address
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={settings.address}
                    onChange={(e) =>
                      setSettings((s) => ({ ...s, address: e.target.value }))
                    }
                    className="w-full rounded-lg border border-[#DDD5C4] bg-[#FDFBF7] px-3.5 py-2.5 text-sm text-[#1A1D26] outline-none focus:border-[#C9A24B]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={savingSettings}
                  className="cursor-pointer rounded-lg border border-[#C9A24B] bg-[#C9A24B] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#1A1206] transition-colors hover:bg-[#B8903A] disabled:opacity-60"
                >
                  {savingSettings ? 'Saving...' : 'Save Settings'}
                </button>
              </form>
            </div>
          )}
        </main>
      </div>

      {/* Cancel Confirmation Modal */}
      {cancelTarget && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/35 px-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-sm rounded-xl border border-[#E7E1D3] bg-white p-6 shadow-xl">
            <h3
              className="text-xl font-semibold text-[#1A1D26]"
              style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
            >
              Cancel Order {cancelTarget.order_number}?
            </h3>
            <p className="mt-2 text-sm text-[#5F5B52]">
              This marks {cancelTarget.customer_name}&apos;s order as cancelled. You can still
              reopen it later if needed.
            </p>
            <div className="mt-5 flex justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setCancelTarget(null)}
                className="cursor-pointer rounded-lg border border-[#DDD5C4] px-4 py-2 text-xs font-medium text-[#5F5B52]"
              >
                Keep Order
              </button>
              <button
                type="button"
                disabled={updatingId === cancelTarget.id}
                onClick={() => handleStatusChange(cancelTarget, 'cancelled')}
                className="cursor-pointer rounded-lg border border-[#C0392B] bg-[#C0392B] px-4 py-2 text-xs font-semibold text-white hover:bg-[#A93226]"
              >
                Confirm Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Subtle Toast Notification */}
      {toast && (
        <div
          className={`fixed right-5 bottom-5 z-50 flex items-center gap-2 rounded-lg border px-4 py-3 text-xs font-medium shadow-md ${
            toast.tone === 'error'
              ? 'border-[#E5C2C2] bg-[#FDF4F4] text-[#8E2A2A]'
              : 'border-[#C9A24B]/60 bg-white text-[#1A1D26]'
          }`}
        >
          <CheckCircle2
            size={15}
            className={toast.tone === 'error' ? 'text-[#C0392B]' : 'text-[#9A7830]'}
          />
          <span>{toast.message}</span>
        </div>
      )}
    </div>
  );
}
