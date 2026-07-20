import { BookOpen, CheckCircle2, Clock3, X } from "lucide-react";
import { useEffect } from "react";

export default function CourseDetailsModal({ course, onClose, onContinue }) {
  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", closeOnEscape);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.body.style.overflow = originalOverflow;
    };
  }, [onClose]);

  const actionLabel = course.status === "Completed" ? "Review course" : course.status === "Not Started" ? "Start learning" : "Continue learning";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/60 p-4 backdrop-blur-sm sm:p-6"
      role="presentation"
      onMouseDown={onClose}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="course-modal-title"
        className="relative my-auto w-full max-w-2xl overflow-hidden rounded-3xl bg-white shadow-2xl"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full bg-white/95 text-slate-600 shadow-sm transition hover:bg-slate-100 hover:text-slate-950 focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2 focus-visible:outline-hidden active:scale-95"
        >
          <X size={20} aria-hidden="true" />
          <span className="sr-only">Close course details</span>
        </button>
        <div className="max-h-[calc(100vh-2rem)] overflow-y-auto sm:max-h-[calc(100vh-3rem)]">
          <img src={course.image} alt="" className="h-48 w-full object-cover sm:h-60" />
          <div className="p-5 sm:p-8">
            <div className="flex flex-wrap items-center gap-2 text-sm font-semibold">
              <span className="rounded-full bg-indigo-50 px-3 py-1 text-indigo-700">{course.category}</span>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-slate-600">{course.status}</span>
            </div>
            <h2 id="course-modal-title" className="mt-4 font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">{course.title}</h2>
            <p className="mt-3 max-w-xl leading-7 text-slate-600">{course.description}</p>
            <div className="mt-6 rounded-2xl bg-slate-50 p-4 sm:p-5">
              <div className="flex items-center justify-between gap-3 text-sm font-semibold">
                <span className="flex items-center gap-2 text-slate-600"><BookOpen size={17} />{course.lessons}</span>
                <span className="text-slate-900">Progress: {course.progress}%</span>
              </div>
              <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-slate-200">
                <div className="h-full rounded-full bg-indigo-600" style={{ width: `${course.progress}%` }} />
              </div>
            </div>
            <div className="mt-6">
              <h3 className="font-display text-lg font-bold text-slate-900">What you will learn</h3>
              <ul className="mt-3 grid gap-2 text-sm leading-6 text-slate-600 sm:grid-cols-2">
                {(course.topics || ["Build practical skills through guided lessons", "Apply concepts with hands-on exercises", "Learn at a pace that works for you", "Track your progress as you go"]).map((topic) => (
                  <li key={topic} className="flex gap-2"><CheckCircle2 className="mt-1 shrink-0 text-emerald-500" size={16} />{topic}</li>
                ))}
              </ul>
            </div>
            <button onClick={() => onContinue(course)} className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-indigo-700 focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2 focus-visible:outline-hidden active:scale-[0.98] sm:w-auto">
              {course.status === "Completed" ? <CheckCircle2 size={17} /> : <Clock3 size={17} />}{actionLabel}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
