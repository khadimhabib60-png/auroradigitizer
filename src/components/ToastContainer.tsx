import React from 'react';
import { useNotification } from '../context/NotificationContext';
import { CheckCircle2, AlertCircle, Info, Mail, X } from 'lucide-react';

export const ToastContainer: React.FC = () => {
  const { toasts, removeToast, openEmailDetail, emails } = useNotification();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2.5 max-w-md w-full pointer-events-none px-4 sm:px-0">
      {toasts.map(toast => {
        const isEmail = toast.type === 'email';
        return (
          <div
            key={toast.id}
            id={toast.id}
            className="pointer-events-auto flex items-start gap-3 p-4 rounded-xl shadow-xl border bg-white text-stone-900 border-stone-200 transition-all transform animate-in slide-in-from-bottom-5 duration-200"
          >
            <div className="shrink-0 mt-0.5">
              {toast.type === 'success' && <CheckCircle2 className="w-5 h-5 text-emerald-600" />}
              {toast.type === 'error' && <AlertCircle className="w-5 h-5 text-rose-600" />}
              {toast.type === 'info' && <Info className="w-5 h-5 text-amber-600" />}
              {toast.type === 'email' && <Mail className="w-5 h-5 text-indigo-600" />}
            </div>

            <div className="flex-1 min-w-0">
              <div className="text-sm font-semibold text-stone-900 leading-tight flex items-center justify-between">
                <span>{toast.title}</span>
                {isEmail && (
                  <span className="text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 bg-indigo-50 text-indigo-700 rounded">
                    Transactional Email
                  </span>
                )}
              </div>
              <p className="text-xs text-stone-600 mt-1 leading-relaxed">{toast.message}</p>

              {toast.actionText && toast.onAction && (
                <button
                  type="button"
                  onClick={toast.onAction}
                  className="mt-2 text-xs font-semibold text-amber-700 hover:text-amber-800 underline underline-offset-2 flex items-center gap-1 cursor-pointer"
                >
                  {toast.actionText} →
                </button>
              )}

              {isEmail && (
                <button
                  type="button"
                  onClick={() => {
                    const latest = emails[0];
                    if (latest) openEmailDetail(latest);
                  }}
                  className="mt-2 text-xs font-semibold text-indigo-700 hover:text-indigo-900 underline underline-offset-2 flex items-center gap-1 cursor-pointer"
                >
                  Inspect Transactional Email Preview →
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={() => removeToast(toast.id)}
              className="shrink-0 text-stone-400 hover:text-stone-600 p-1 cursor-pointer"
              aria-label="Close notification"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
};
