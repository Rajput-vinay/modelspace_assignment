import { NavLink, Outlet, useLocation } from "react-router-dom";
import { Box, Upload, Clock, ExternalLink, Diamond } from "lucide-react";

const links = [
  { to: "/", label: "3D Viewer", icon: Box },
  { to: "/upload", label: "Upload model", icon: Upload },
  { to: "/settings", label: "Saved settings", icon: Clock },
];

export default function Layout() {
  const { pathname } = useLocation();
  const title = links.find((link) => link.to === pathname)?.label;

  return (
    <div className="min-h-screen md:grid md:grid-cols-[224px_1fr]">
      <aside className="flex flex-col bg-panel p-4">
        <div className="flex items-center gap-2 px-3 py-3 font-bold">
          <Diamond className="text-accent" /> MODELSPACE
        </div>

        <nav className="mt-6 space-y-2">
          {links.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-3 py-2.5 ${
                  isActive ? "bg-active text-ink" : "text-muted hover:bg-field"
                }`
              }
            >
              <Icon size={16} /> {label}
            </NavLink>
          ))}
        </nav>

        <a
          href="#"
          className="mt-6 flex items-center gap-2 border-t border-line px-3 pt-6 text-muted"
        >
          <ExternalLink size={14} /> Documentation
        </a>

        <div className="mt-auto flex items-center gap-3 rounded-xl border border-line bg-field p-3">
          <span className="grid size-9 place-items-center rounded-full bg-active text-xs font-bold">
            VR
          </span>
          <div>
            <p className="text-xs font-semibold">Vinay Rajput</p>
            <p className="text-xs text-muted">Developer</p>
          </div>
        </div>
      </aside>

      <div>
        <header className="flex h-19 items-center justify-between border-b border-line px-8">
          <div>
            <p className="text-xs text-muted">Workspace / {title}</p>
            <h1 className="text-lg font-semibold">{title}</h1>
          </div>
          <p className="flex items-center gap-2 text-xs text-muted">
            <span className="size-2 rounded-full bg-emerald-400" /> All changes
            saved
          </p>
        </header>
        <main className="p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
