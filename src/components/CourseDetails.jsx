import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Circle,
  Clock3,
  PlayCircle,
} from "lucide-react";
import Navbar from "./Navbar";
import Footer from "./Footer";

// Topics are shown in the checklist. Older sample courses use this helpful default list.
const defaultTopics = [
  "Course introduction",
  "Core concepts",
  "Guided practice",
  "Hands-on project",
  "Course review",
];

export default function CourseDetails({
  courses,
  notifications,
  notificationOpen,
  setNotificationOpen,
  onRead,
}) {
  const { courseId } = useParams();
  const course = courses.find((item) => item.id === Number(courseId));
  const storageKey = `learnsphere-completed-${courseId}`;
  const [mobileOpen, setMobileOpen] = useState(false);
  const [completedTopics, setCompletedTopics] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(storageKey)) || [];
    } catch {
      return [];
    }
  });

  const topics = course?.topics || defaultTopics;
  const progress = useMemo(
    () => Math.round((completedTopics.length / topics.length) * 100),
    [completedTopics.length, topics.length],
  );

  if (!course)
    return (
      <div className="grid min-h-screen place-items-center bg-slate-50 p-6 text-center">
        <div>
          <h1 className="font-display text-3xl font-bold">Course not found</h1>
          <Link
            className="mt-4 inline-block font-semibold text-indigo-600"
            to="/"
          >
            Back to courses
          </Link>
        </div>
      </div>
    );

  const toggleTopic = (topic) => {
    const nextTopics = completedTopics.includes(topic)
      ? completedTopics.filter((item) => item !== topic)
      : [...completedTopics, topic];
    setCompletedTopics(nextTopics);
    localStorage.setItem(storageKey, JSON.stringify(nextTopics));
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
        notificationOpen={notificationOpen}
        setNotificationOpen={setNotificationOpen}
        notifications={notifications}
        onRead={onRead}
      />
      <main>
        <section className="border-b border-slate-200 bg-white">
          <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-sm font-bold text-indigo-600 hover:text-indigo-800"
            >
              <ArrowLeft size={17} />
              Back to all courses
            </Link>
            <div className="mt-8 grid gap-8 md:grid-cols-[1fr_280px] md:items-center">
              <div>
                <span className="rounded-md bg-indigo-50 px-2.5 py-1 text-xs font-bold text-indigo-700">
                  {course.category}
                </span>
                <h1 className="mt-4 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                  {course.title}
                </h1>
                <p className="mt-3 max-w-2xl leading-7 text-slate-600">
                  {course.description}
                </p>
              </div>
              <img
                src={course.image}
                alt=""
                className="h-44 w-full rounded-2xl object-cover shadow-lg"
              />
            </div>
          </div>
        </section>
        <section className="mx-auto grid max-w-5xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[1fr_280px] lg:px-8">
          <div>
            <div className="mb-6 flex items-end justify-between">
              <div>
                <p className="section-kicker">Course content</p>
                <h2 className="section-title">Topics to complete</h2>
              </div>
              <span className="text-sm font-semibold text-slate-500">
                {completedTopics.length}/{topics.length} done
              </span>
            </div>
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              {topics.map((topic, index) => {
                const isComplete = completedTopics.includes(topic);
                return (
                  <button
                    key={topic}
                    onClick={() => toggleTopic(topic)}
                    className="flex w-full items-center gap-4 border-b border-slate-100 px-5 py-4 text-left transition last:border-b-0 hover:bg-indigo-50"
                  >
                    <span
                      className={`grid h-7 w-7 shrink-0 place-items-center rounded-full border ${isComplete ? "border-emerald-500 bg-emerald-500 text-white" : "border-slate-300 text-slate-400"}`}
                    >
                      {isComplete ? (
                        <Check size={16} strokeWidth={3} />
                      ) : (
                        <span className="text-xs font-bold">{index + 1}</span>
                      )}
                    </span>
                    <span
                      className={`flex-1 text-sm font-semibold ${isComplete ? "text-slate-400 line-through" : "text-slate-700"}`}
                    >
                      {topic}
                    </span>
                    {isComplete ? (
                      <CheckCircle2 size={18} className="text-emerald-500" />
                    ) : (
                      <Circle size={18} className="text-slate-300" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
          <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-700">
              <PlayCircle className="text-indigo-600" size={19} />
              Your course progress
            </div>
            <p className="mt-5 font-display text-4xl font-bold">{progress}%</p>
            <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-indigo-600 transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="mt-4 text-sm leading-6 text-slate-500">
              Click a topic after you finish it. Your completed topics are saved
              in this browser.
            </p>
            <div className="mt-5 rounded-xl bg-indigo-50 p-3 text-sm font-semibold text-indigo-700">
              <Clock3 className="mr-1 inline" size={16} />
              Keep going—you’re building a great habit.
            </div>
          </aside>
        </section>
      </main>
      <Footer />
    </div>
  );
}
