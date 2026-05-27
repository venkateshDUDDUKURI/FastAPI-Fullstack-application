import {
  BarChart3,
  Download,
  GraduationCap,
  LayoutDashboard,
  LogOut,
  UserCircle,
  Users,
} from "lucide-react";

const navItems = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "students", label: "Students", icon: Users },
  { id: "profile", label: "Profile", icon: UserCircle },
];

export default function AppShell({
  activeView,
  children,
  onExport,
  onLogout,
  onViewChange,
  profile,
  studentCount,
}) {
  return (
    <main className="app-shell">
      <aside className="sidebar">
        <div className="brand-lockup compact">
          <span className="brand-mark">
            <GraduationCap size={24} />
          </span>
          <div>
            <strong>Student Desk</strong>
            <span>{studentCount} records</span>
          </div>
        </div>

        <nav className="side-nav" aria-label="Dashboard">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                type="button"
                key={item.id}
                className={activeView === item.id ? "active" : ""}
                onClick={() => onViewChange(item.id)}
              >
                <Icon size={18} />
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="sidebar-footer">
          <button type="button" className="ghost-button" onClick={onExport}>
            <Download size={18} />
            Export CSV
          </button>
          <button type="button" className="ghost-button danger" onClick={onLogout}>
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </aside>

      <section className="workspace">
        <header className="topbar">
          <div>
            <p className="eyebrow">Student Management</p>
            <h1>{profile?.username || "Dashboard"}</h1>
          </div>
          <div className="topbar-stat">
            <BarChart3 size={18} />
            <span>{studentCount} active students</span>
          </div>
        </header>
        {children}
      </section>
    </main>
  );
}
