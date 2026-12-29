import { useEffect, useRef, type ReactNode } from 'react';
import { X } from 'lucide-react';

interface ModalShellProps {
  open: boolean;
  onClose?: () => void;
  titleId: string;
  title: string;
  subtitle?: string;
  dismissible?: boolean;
  maxWidthClass?: string;
  children: ReactNode;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function ModalShell({
  open,
  onClose,
  titleId,
  title,
  subtitle,
  dismissible = true,
  maxWidthClass = 'max-w-xl',
  children,
}: ModalShellProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const onCloseRef = useRef(onClose);
  const dismissibleRef = useRef(dismissible);

  onCloseRef.current = onClose;
  dismissibleRef.current = dismissible;

  // Depend strictly on [open] so parent re-renders never steal focus or clobber previousFocusRef
  useEffect(() => {
    if (!open) return;
    previousFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;

    document.body.classList.add('modal-scroll-lock');

    const dialog = dialogRef.current;
    const focusables = dialog?.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR);
    if (focusables && focusables.length > 0) {
      focusables[0]?.focus();
    } else {
      dialog?.focus();
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && dismissibleRef.current && onCloseRef.current) {
        e.preventDefault();
        onCloseRef.current();
        return;
      }
      if (e.key === 'Tab' && dialog) {
        const items = Array.from(
          dialog.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
        ).filter((el) => el.offsetParent !== null);
        if (items.length === 0) {
          e.preventDefault();
          dialog.focus();
          return;
        }
        const first = items[0]!;
        const last = items[items.length - 1]!;
        const active = document.activeElement;
        if (!dialog.contains(active) || active === dialog) {
          e.preventDefault();
          (e.shiftKey ? last : first).focus();
        } else if (e.shiftKey && active === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && active === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.classList.remove('modal-scroll-lock');
      previousFocusRef.current?.focus();
    };
  }, [open]);

  if (!open) return null;

  const descId = subtitle ? `${titleId}-desc` : undefined;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-[2px]"
      onClick={(e) => {
        if (e.target === e.currentTarget && dismissible && onClose) {
          onClose();
        }
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descId}
        tabIndex={-1}
        className={`crystal-panel-strong relative flex max-h-[90vh] w-full flex-col overflow-hidden ${maxWidthClass}`}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#b6cbe2] px-5 py-4 dark:border-sky-300/20">
          <div>
            <h2
              id={titleId}
              className="font-display text-xl font-bold uppercase leading-snug tracking-[0.06em] text-[#0f1c2e] dark:text-sky-50"
            >
              {title}
            </h2>
            {subtitle && (
              <p id={descId} className="mt-1 text-sm text-[#4a627d] dark:text-slate-300">
                {subtitle}
              </p>
            )}
          </div>
          {dismissible && onClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label={`Close ${title}`}
              className="crystal-btn inline-flex h-9 w-9 shrink-0 items-center justify-center"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          )}
        </div>
        <div className="overflow-y-auto px-5 py-4">{children}</div>
      </div>
    </div>
  );
}
