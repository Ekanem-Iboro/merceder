import { useState } from "react";
import { Outlet, NavLink, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import {
  LayoutDashboard,
  FileText,
  Users,
  Briefcase,
  Newspaper,
  Image,
  Settings,
  Menu,
  X,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Bell,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

const navItems = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/content", label: "Content", icon: FileText },
  { to: "/leads", label: "Leads", icon: Users },
  { to: "/services", label: "Services", icon: Briefcase },
  { to: "/blog", label: "Blog", icon: Newspaper },
  { to: "/portfolio", label: "Portfolio", icon: Image },
];

export default function AdminLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const pageTitle =
    navItems.find((i) => location.pathname.startsWith(i.to))?.label ||
    "Settings";

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const sidebarContent = (
    <div className="flex h-full flex-col">
      <div className="flex h-16 items-center gap-3 px-4">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-gold text-sm font-bold text-brand-primary">
          M
        </div>
        {!collapsed && (
          <span className="text-base font-semibold text-white">
            Mazeedahandco
          </span>
        )}
      </div>
      <Separator className="bg-white/10" />
      <nav className="flex-1 space-y-1 p-3">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            onClick={() => setMobileOpen(false)}
            className={({ isActive }) =>
              cn(
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                isActive
                  ? "bg-brand-gold/20 text-brand-gold"
                  : "text-white/70 hover:bg-white/10 hover:text-white",
              )
            }
          >
            <item.icon className="h-5 w-5 flex-shrink-0" />
            {!collapsed && <span>{item.label}</span>}
          </NavLink>
        ))}
      </nav>
      <Separator className="bg-white/10" />
      <div className="p-3">
        <NavLink
          to="/settings"
          onClick={() => setMobileOpen(false)}
          className={({ isActive }) =>
            cn(
              "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
              isActive
                ? "bg-brand-gold/20 text-brand-gold"
                : "text-white/70 hover:bg-white/10 hover:text-white",
            )
          }
        >
          <Settings className="h-5 w-5 flex-shrink-0" />
          {!collapsed && <span>Settings</span>}
        </NavLink>
      </div>
      <Separator className="bg-white/10" />
      <div className="p-3">
        <div className={cn("mb-3", collapsed && "text-center")}>
          {collapsed ? (
            <div className="mx-auto flex h-8 w-8 items-center justify-center rounded-full bg-brand-gold/20 text-xs font-bold text-brand-gold">
              {user?.name?.charAt(0) || "U"}
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-gold/20 text-xs font-bold text-brand-gold">
                {user?.name?.charAt(0) || "U"}
              </div>
              <div className="flex-1 truncate">
                <p className="text-sm font-medium text-white">{user?.name}</p>
                <p className="text-xs text-white/50">{user?.role}</p>
              </div>
            </div>
          )}
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={handleLogout}
          className={cn(
            "w-full text-white/70 hover:bg-brand-danger/20 hover:text-brand-danger",
            collapsed && "justify-center px-0",
          )}
        >
          <LogOut className="h-4 w-4" />
          {!collapsed && <span>Logout</span>}
        </Button>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen overflow-hidden bg-[#F8F7F4]">
      {/* Desktop Sidebar */}
      <aside
        className={cn(
          "hidden md:flex flex-col bg-brand-primary transition-all duration-300",
          collapsed ? "w-[72px]" : "w-[260px]",
        )}
      >
        <div className="relative flex-1">{sidebarContent}</div>
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="absolute bottom-24 -right-3 hidden h-6 w-6 items-center justify-center rounded-full border bg-white shadow-sm md:flex"
        >
          {collapsed ? (
            <ChevronRight className="h-3 w-3 text-brand-primary" />
          ) : (
            <ChevronLeft className="h-3 w-3 text-brand-primary" />
          )}
        </button>
      </aside>

      {/* Mobile Sidebar */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div
            className="fixed inset-0 bg-black/50"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="fixed left-0 top-0 z-50 h-full w-[260px] bg-brand-primary">
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Main */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Topbar */}
        <header className="flex h-16 items-center gap-4 border-b bg-white px-4 md:px-6">
          <button className="md:hidden" onClick={() => setMobileOpen(true)}>
            <Menu className="h-6 w-6" />
          </button>
          <h1 className="flex-1 text-lg font-semibold text-brand-primary">
            {pageTitle}
          </h1>
          <button className="relative rounded-lg p-2 hover:bg-muted">
            <Bell className="h-5 w-5 text-muted-foreground" />
            <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-brand-danger" />
          </button>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-y-auto p-4 md:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
