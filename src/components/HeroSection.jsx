import { ArrowRight, PlayCircle } from "lucide-react";
export default function HeroSection({ onExplore }) {
  return (
    <section id="home" className="relative overflow-hidden bg-slate-950">
      <div className="absolute -right-24 -top-28 h-80 w-80 rounded-full bg-indigo-600/30 blur-3xl" />
      <div className="absolute bottom-0 left-1/4 h-48 w-48 rounded-full bg-violet-600/20 blur-3xl" />
      <div className="relative mx-auto flex max-w-7xl flex-col gap-10 px-4 py-16 sm:px-6 md:flex-row md:items-center md:py-20 lg:px-8">
        <div className="max-w-2xl">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold text-indigo-100">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            You’re on a 12-day learning streak
          </div>
          <h1 className="font-display text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl">
            Welcome back,
            <br />
            <span className="text-indigo-300">Student!</span>
          </h1>
          <p className="mt-5 max-w-lg text-base leading-7 text-slate-300 sm:text-lg">
            Continue learning, build your skills, and achieve the goals you set
            for yourself.
          </p>
          <button
            onClick={onExplore}
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3.5 text-sm font-bold text-slate-900 shadow-lg transition hover:-translate-y-0.5 hover:bg-indigo-50 focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2 focus-visible:outline-hidden active:scale-[0.98]"
          >
            Explore courses <ArrowRight size={17} />
          </button>
        </div>
        <div className="relative mx-auto w-full max-w-sm md:ml-auto">
          <div className="rounded-3xl border border-white/15 bg-white/10 p-5 shadow-2xl backdrop-blur">
            <div className="flex items-center justify-between">
              <span className="rounded-lg bg-indigo-400/20 px-3 py-1 text-xs font-semibold text-indigo-200">
                UP NEXT
              </span>
              <PlayCircle className="text-indigo-300" />
            </div>
            <div className="mt-10 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 p-5">
              <p className="text-xs font-bold tracking-widest text-indigo-200">
                REACT FOR BEGINNERS
              </p>
              <p className="mt-2 font-display text-xl font-bold text-white">
                State & component patterns
              </p>
              <div className="mt-6 h-1.5 overflow-hidden rounded-full bg-white/25">
                <div className="h-full w-[65%] rounded-full bg-white" />
              </div>
              <p className="mt-2 text-right text-xs font-medium text-indigo-100">
                65% complete
              </p>
            </div>
            <p className="mt-5 text-sm font-medium text-slate-200">
              Resume your learning journey
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
