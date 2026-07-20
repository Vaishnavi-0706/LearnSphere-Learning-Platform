import { Bell } from "lucide-react";
import { useEffect, useRef } from "react";
import NotificationPanel from "./NotificationPanel";

export default function NotificationButton({
  isOpen,
  onToggle,
  notifications = [],
  onClose,
  onRead,
}) {
  const wrapperRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;
    function handleClickOutside(event) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        onClose();
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen, onClose]);

  const unreadCount = notifications.filter((n) => n.unread).length;

  return (
    <div ref={wrapperRef} className="relative">
      <button
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-haspopup="true"
        className="relative grid h-10 w-10 place-items-center rounded-xl text-slate-600 transition hover:bg-indigo-50 hover:text-indigo-700 focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2 focus-visible:outline-hidden active:scale-95"
      >
        <Bell size={20} aria-hidden="true" />
        <span className="sr-only">Open notifications</span>
        {unreadCount > 0 && (
          <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-rose-500 px-1 text-[11px] font-bold text-white shadow-sm">
            {unreadCount}
          </span>
        )}
      </button>
      {isOpen && (
        <NotificationPanel
          notifications={notifications}
          onClose={onClose}
          onRead={onRead}
        />
      )}
    </div>
  );
}
