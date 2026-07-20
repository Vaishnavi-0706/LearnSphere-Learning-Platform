import { ArrowRight, BookOpen, CheckCircle2, Clock3 } from "lucide-react";
const statusStyles = {
  Completed: "bg-emerald-100 text-emerald-700",
  "In Progress": "bg-amber-100 text-amber-700",
  "Not Started": "bg-slate-100 text-slate-600",
};
export default function CourseCard({ course, compact, onAction, onViewDetails }) {
  const done = course.status === "Completed";
  return (
    <article className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="relative h-40 overflow-hidden">
        <img
          src={course.image}
          alt=""
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 to-transparent" />
        <span className="absolute bottom-3 left-3 rounded-md bg-white/95 px-2.5 py-1 text-xs font-bold text-indigo-700 shadow-sm">
          {course.category}
        </span>
      </div>
      <div className="p-5">
        <div className="flex items-center justify-between gap-3">
          <span
            className={`rounded-full px-2.5 py-1 text-xs font-bold ${statusStyles[course.status]}`}
          >
            {course.status}
          </span>
          <span className="flex items-center gap-1 text-xs font-medium text-slate-500">
            <BookOpen size={14} />
            {course.lessons}
          </span>
        </div>
        <h3 className="mt-4 font-display text-lg font-bold text-slate-900">
          {course.title}
        </h3>
        {!compact && (
          <p className="mt-2 min-h-10 text-sm leading-5 text-slate-500">
            {course.description}
          </p>
        )}
        <div className="mt-5">
          <div className="mb-2 flex justify-between text-xs font-semibold">
            <span className="text-slate-500">Your progress</span>
            <span className="text-slate-800">{course.progress}%</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-slate-100">
            <div
              className={`h-full rounded-full ${done ? "bg-emerald-500" : "bg-indigo-600"}`}
              style={{ width: `${course.progress}%` }}
            />
          </div>
        </div>
        <div className="mt-5 grid gap-2 sm:grid-cols-2">
        <button onClick={() => onAction(course)} className="flex items-center justify-center gap-2 rounded-xl border border-indigo-100 bg-indigo-50 px-4 py-2.5 text-sm font-bold text-indigo-700 transition hover:bg-indigo-600 hover:text-white focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2 focus-visible:outline-hidden active:scale-[0.98]">
          {done ? (
            <>
              <CheckCircle2 size={16} />
              Review course
            </>
          ) : course.status === "Not Started" ? (
            <>
              <Clock3 size={16} />
              Start learning
            </>
          ) : (
            <>
              Continue learning <ArrowRight size={16} />
            </>
          )}
        </button>
        <button onClick={() => onViewDetails(course)} className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-bold text-slate-700 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700 focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2 focus-visible:outline-hidden active:scale-[0.98]">View details</button>
        </div>
      </div>
    </article>
  );
}
