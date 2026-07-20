export default function NotificationItem({ notification, onRead }) {
  return (
    <button
      onClick={() => onRead(notification.id)}
      className={`w-full border-b border-slate-100 px-4 py-3 text-left transition hover:bg-indigo-50 focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-inset focus-visible:outline-hidden active:bg-indigo-100 ${notification.unread ? "bg-indigo-50/70" : "bg-white"}`}
    >
      <span className="flex gap-3">
        <span className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full ${notification.unread ? "bg-indigo-600" : "bg-slate-200"}`} aria-hidden="true" />
        <span className="min-w-0">
          <span className="flex items-start justify-between gap-3">
            <strong className="text-sm text-slate-900">{notification.title}</strong>
            <time className="shrink-0 text-xs text-slate-400">{notification.time}</time>
          </span>
          <span className="mt-1 block text-sm leading-5 text-slate-600">{notification.message}</span>
        </span>
      </span>
    </button>
  );
}
