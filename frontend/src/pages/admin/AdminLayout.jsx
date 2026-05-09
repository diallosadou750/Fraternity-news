import React from "react";
import { Outlet, NavLink, Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import {
  LayoutDashboard,
  Newspaper,
  Users,
  Tv,
  Video,
  Image as ImageIcon,
  Calendar,
  LogOut,
  ExternalLink,
  Shield,
  Mail,
  AlertTriangle,
  Send,
} from "lucide-react";

const AdminLayout = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/admin/login", { replace: true });
  };

  const navItems = [
    { to: "/admin", icon: LayoutDashboard, label: "Tableau de bord", end: true },
    { to: "/admin/articles", icon: Newspaper, label: "Articles" },
    { to: "/admin/programs", icon: Calendar, label: "Programmes" },
    { to: "/admin/videos", icon: Video, label: "Vidéos" },
    { to: "/admin/media", icon: ImageIcon, label: "Médiathèque" },
    { to: "/admin/messages", icon: Mail, label: "Messages" },
    { to: "/admin/breaking", icon: AlertTriangle, label: "Flash & Stats" },
  ];

  if (user?.role === "admin") {
    navItems.push({ to: "/admin/newsletter", icon: Send, label: "Newsletter" });
    navItems.push({ to: "/admin/security", icon: Shield, label: "Sécurité" });
    navItems.push({ to: "/admin/users", icon: Users, label: "Utilisateurs" });
  }

  return (
    <div className="min-h-screen bg-[#0a0a0f] flex" data-testid="admin-layout">
      {/* Sidebar */}
      <aside className="w-64 bg-[#0d0d14] border-r border-white/10 flex flex-col fixed h-screen">
        <Link to="/admin" className="flex items-center gap-3 px-6 py-5 border-b border-white/10">
          <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-amber-600 rounded-xl flex items-center justify-center">
            <span className="text-white font-black text-sm">FM</span>
          </div>
          <div>
            <h1 className="text-white font-bold text-sm">Admin</h1>
            <p className="text-emerald-500 text-[10px] font-medium uppercase tracking-wider -mt-0.5">
              Fraternité Médias
            </p>
          </div>
        </Link>

        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                data-testid={`admin-nav-${item.label.toLowerCase().replace(/\s/g, "-")}`}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-emerald-500/15 text-emerald-500"
                      : "text-white/70 hover:text-white hover:bg-white/5"
                  }`
                }
              >
                <Icon className="w-4 h-4" />
                {item.label}
              </NavLink>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/10">
          <div className="flex items-center gap-3 px-3 py-2 mb-3 bg-white/5 rounded-xl">
            <div className="w-9 h-9 bg-gradient-to-br from-emerald-500 to-amber-600 rounded-full flex items-center justify-center text-white text-sm font-bold">
              {user?.name?.charAt(0) || "U"}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-white text-sm font-medium truncate">{user?.name}</p>
              <p className="text-white/50 text-xs flex items-center gap-1">
                <Shield className="w-3 h-3" />
                {user?.role}
              </p>
            </div>
          </div>
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-3 py-2 text-white/60 hover:text-emerald-500 text-sm transition-colors"
          >
            <ExternalLink className="w-4 h-4" />
            Voir le site public
          </a>
          <button
            onClick={handleLogout}
            data-testid="admin-logout"
            className="w-full flex items-center gap-2 px-3 py-2 text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-xl text-sm transition-colors mt-1"
          >
            <LogOut className="w-4 h-4" />
            Déconnexion
          </button>
        </div>
      </aside>

      <main className="flex-1 ml-64 p-8 overflow-x-hidden">
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;
