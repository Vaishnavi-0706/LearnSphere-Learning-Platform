import { Globe2, Heart, Mail, Send } from "lucide-react";
const socials = [Globe2, Send, Mail, Heart];
export default function Footer() {
  return (
    <footer id="footer" className="bg-slate-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-9 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <a
              href="#home"
              className="flex items-center gap-2 font-display text-xl font-bold text-white rounded-xl focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2 focus-visible:outline-hidden"
            >
              <span className="grid h-8 w-8 place-items-center rounded-xl bg-indigo-600 text-sm">
                L
              </span>
              LearnSphere
            </a>
            <p className="mt-4 text-sm leading-6 text-slate-400">
              Practical learning for curious minds and ambitious careers.
            </p>
          </div>
          <div className="flex flex-wrap gap-x-8 gap-y-3 text-sm font-medium">
            {["Home", "Explore courses", "My learning", "Profile"].map(
              (item) => (
                <a
                  key={item}
                  href={
                    item === "Home"
                      ? "#home"
                      : item === "My learning"
                        ? "#learning"
                        : "#courses"
                  }
                  className="transition hover:text-white rounded-lg px-2 py-1 focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2 focus-visible:outline-hidden"
                >
                  {item}
                </a>
              ),
            )}
          </div>
          <div className="flex gap-2">
            {socials.map((Icon, i) => (
              <a
                href="#footer"
                aria-label={`Social link ${i + 1}`}
                key={i}
                className="grid h-9 w-9 place-items-center rounded-lg bg-slate-800 transition hover:bg-indigo-600 hover:text-white focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2 focus-visible:outline-hidden active:scale-95"
              >
                <Icon size={17} />
              </a>
            ))}
          </div>
        </div>
        <div className="mt-10 border-t border-slate-800 pt-6 text-center text-xs text-slate-500 sm:text-left">
          © 2026 LearnSphere. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
