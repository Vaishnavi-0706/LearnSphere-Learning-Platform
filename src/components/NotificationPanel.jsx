import { X } from "lucide-react";
import NotificationItem from "./NotificationItem";

export default function NotificationPanel({ notifications, onClose, onRead }) {
  return (
    <section aria-label="Notifications" className="absolute right-0 top-12 z-50 w-[min(24rem,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">
      <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3">
        <div>
          <h2 className="font-display text-lg font-bold text-slate-900">Notifications</h2>
          <p className="text-xs text-slate-500">Stay on top of your learning</p>
        </div>
        <button
          onClick={onClose}
          className="grid h-9 w-9 place-items-center rounded-lg text-slate-500 transition hover:bg-slate-100 hover:text-slate-950 focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2 focus-visible:outline-hidden active:scale-95"
        >
          <X size={18} />
          <span className="sr-only">Close notifications</span>
        </button>
      </div>
      <div className="max-h-80 overflow-x-hidden overflow-y-auto">
        {notifications.map((notification) => (
          <NotificationItem key={notification.id} notification={notification} onRead={onRead} />
        ))}
      </div>
      <button
        onClick={() => notifications.forEach((notification) => onRead(notification.id))}
        className="w-full px-4 py-3 text-left text-sm font-bold text-indigo-600 transition hover:bg-indigo-50 focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2 focus-visible:outline-hidden active:bg-indigo-100"
      >
        Mark all as read
      </button>
    </section>
  );
}
