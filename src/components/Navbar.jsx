import { Menu, Search, X } from "lucide-react";
import { useLocation } from "react-router-dom";
import NotificationButton from "./NotificationButton";

const links = [
  { label: "Home", href: "#home" },
  { label: "Explore courses", href: "#courses" },
  { label: "My learning", href: "#learning" },
  { label: "Profile", href: "#footer" },
];

export default function Navbar({ mobileOpen, setMobileOpen, notificationOpen, setNotificationOpen, notifications, onRead }) {
  const location = useLocation();
  const isHome = location.pathname === "/";
  const go = () => setMobileOpen(false);

  const getHref = (href) => {
    if (isHome) return href;
    if (href.startsWith("#")) return `/${href}`;
    return href;
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur">
      <nav className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href={getHref("#home")}
          className="flex items-center gap-2 font-display text-xl font-bold tracking-tight text-slate-900 rounded-xl focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2 focus-visible:outline-hidden"
        >
          <span className="grid h-8 w-8 place-items-center rounded-xl bg-indigo-600 text-sm text-white">
            L
          </span>
          LearnSphere
        </a>
        <div className="hidden items-center gap-7 md:flex">
          {links.map((link) => (
            <a
              key={link.label}
              href={getHref(link.href)}
              className="text-sm font-semibold text-slate-600 transition hover:text-indigo-600 rounded-lg px-2 py-1 focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2 focus-visible:outline-hidden"
            >
              {link.label}
            </a>
          ))}
        </div>
        <div className="hidden items-center gap-4 md:flex">
          <a
            href={getHref("#courses")}
            aria-label="Search courses"
            className="text-slate-500 transition hover:text-indigo-600 rounded-lg p-1.5 focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2 focus-visible:outline-hidden"
          >
            <Search size={20} />
          </a>
          <NotificationButton isOpen={notificationOpen} onToggle={() => setNotificationOpen(!notificationOpen)} notifications={notifications} onClose={() => setNotificationOpen(false)} onRead={onRead} />
          <button
            className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-indigo-500 to-violet-500 text-sm font-bold text-white focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2 focus-visible:outline-hidden"
            aria-label="Open profile"
          >
            VS
          </button>
        </div>
        <div className="flex items-center gap-1 md:hidden">
          <NotificationButton isOpen={notificationOpen} onToggle={() => setNotificationOpen(!notificationOpen)} notifications={notifications} onClose={() => setNotificationOpen(false)} onRead={onRead} />
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="rounded-lg p-2 text-slate-700 focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2 focus-visible:outline-hidden"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>
      {mobileOpen && (
        <div className="border-t border-slate-100 bg-white px-4 py-4 md:hidden">
          {links.map((link) => (
            <a
              onClick={go}
              key={link.label}
              href={getHref(link.href)}
              className="block rounded-xl px-3 py-3 text-sm font-semibold text-slate-700 hover:bg-indigo-50 hover:text-indigo-700 focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2 focus-visible:outline-hidden"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
