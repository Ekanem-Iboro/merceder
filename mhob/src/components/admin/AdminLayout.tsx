import { useState } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import {
  LayoutDashboard,
  FileText,
  Users,
  Briefcase,
  BookOpen,
  Settings,
  LogOut,
  Hexagon,
  Menu,
  X,
  Search,
  Bell,
} from 'lucide-react';

const mainNav = [
  { path: '/admin/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { path: '/admin/content', icon: FileText, label: 'Content' },
  { path: '/admin/leads', icon: Users, label: 'Leads' },
  { path: '/admin/services', icon: Briefcase, label: 'Services' },
  { path: '/admin/blog', icon: BookOpen, label: 'Blog' },
];

const settingsNav = [
  { path: '/admin/settings', icon: Settings, label: 'Settings' },
];

export default function AdminLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const { logout, user } = useAuth();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  const NavItem = ({ path, icon: Icon, label }: { path: string; icon: React.ComponentType<{ size?: number; color?: string; className?: string }>; label: string }) => {
    const isActive = location.pathname === path;
    return (
      <Link
        to={path}
        onClick={() => setMobileOpen(false)}
        className={`flex items-center gap-3 h-11 px-4 rounded-[10px] transition-all duration-200 group relative ${
          isActive
            ? 'bg-[#C8A96A]/15 text-white'
            : 'text-white/70 hover:bg-white/5'
        }`}
        title={collapsed ? label : undefined}
      >
        <Icon
          size={20}
          className={isActive ? 'text-[#C8A96A]' : 'text-white/50 group-hover:text-white/70'}
        />
        {!collapsed && <span className="text-sm font-body">{label}</span>}
      </Link>
    );
  };

  return (
    <div className="min-h-screen bg-[#F5F1E8] flex">
      {/* Mobile Overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-50 bg-[#0F2F2A] transition-all duration-300 flex flex-col ${
          collapsed ? 'w-[72px]' : 'w-[280px]'
        } ${mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}
      >
        {/* Logo */}
        <div className="p-6 pb-4">
          <div className="flex items-center gap-3">
            <Hexagon size={32} color="#C8A96A" fill="#C8A96A" />
            {!collapsed && (
              <div>
                <h1 className="font-display text-lg text-white leading-tight">Mazeedahandco</h1>
                <p className="text-[#C8A96A] text-[10px] tracking-[2px] font-body">ADMIN</p>
              </div>
            )}
          </div>
        </div>

        {/* Navigation */}
        <div className="flex-1 px-4 py-4 space-y-1 overflow-y-auto">
          {!collapsed && (
            <p className="text-[10px] font-medium text-white/30 uppercase tracking-wider px-4 mb-2 font-body">
              Main
            </p>
          )}
          {mainNav.map((item) => (
            <NavItem key={item.path} {...item} />
          ))}

          {!collapsed && (
            <p className="text-[10px] font-medium text-white/30 uppercase tracking-wider px-4 mb-2 mt-6 font-body">
              Settings
            </p>
          )}
          {settingsNav.map((item) => (
            <NavItem key={item.path} {...item} />
          ))}
        </div>

        {/* Bottom: User + Logout */}
        <div className="p-4 border-t border-white/10">
          {!collapsed && user && (
            <div className="flex items-center gap-3 mb-3 px-2">
              <div className="w-9 h-9 rounded-full bg-[#C8A96A]/20 flex items-center justify-center text-[#C8A96A] text-sm font-medium">
                {user.name?.charAt(0)}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-white text-sm font-body truncate">{user.name}</p>
                <p className="text-white/50 text-xs font-body">{user.role}</p>
              </div>
            </div>
          )}
          <button
            onClick={handleLogout}
            className={`flex items-center gap-3 h-10 px-4 rounded-[10px] text-[#B23A48] hover:bg-[#B23A48]/10 transition-all w-full ${
              collapsed ? 'justify-center' : ''
            }`}
            title={collapsed ? 'Logout' : undefined}
          >
            <LogOut size={18} />
            {!collapsed && <span className="text-sm font-body">Logout</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Topbar */}
        <header className="h-16 bg-white border-b border-black/[0.06] flex items-center justify-between px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-2 -ml-2"
            >
              <Menu size={20} />
            </button>
            <button
              onClick={() => setCollapsed(!collapsed)}
              className="hidden lg:flex p-2 -ml-2 text-[#666] hover:text-[#1A1A1A]"
            >
              {collapsed ? <Menu size={18} /> : <X size={18} />}
            </button>
            <h2 className="font-display text-xl text-[#1A1A1A]">
              {mainNav.find((n) => n.path === location.pathname)?.label ||
                settingsNav.find((n) => n.path === location.pathname)?.label ||
                'Dashboard'}
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <button className="w-9 h-9 rounded-lg hover:bg-black/5 flex items-center justify-center text-[#666]">
              <Search size={18} />
            </button>
            <button className="w-9 h-9 rounded-lg hover:bg-black/5 flex items-center justify-center text-[#666] relative">
              <Bell size={18} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#B23A48] rounded-full" />
            </button>
            <div className="w-9 h-9 rounded-full bg-[#C8A96A]/20 flex items-center justify-center text-[#C8A96A] text-sm font-medium ml-1">
              {user?.name?.charAt(0)}
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="flex-1 p-6 lg:p-8 overflow-y-auto">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
