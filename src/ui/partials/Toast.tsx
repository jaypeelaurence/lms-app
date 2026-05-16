/* eslint-disable react-refresh/only-export-components */
import {
  FC,
  PropsWithChildren,
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';

import {
  MdCheckCircle,
  MdClose,
  MdErrorOutline,
  MdInfoOutline,
  MdWarningAmber,
} from 'react-icons/md';

import { cn } from 'utils/helpers';

type ToastVariant = 'success' | 'error' | 'warning' | 'info';

interface ToastOptions {
  title?: string;
  message: string;
  variant?: ToastVariant;
  duration?: number;
}

interface ToastItem extends Required<ToastOptions> {
  id: number;
}

interface ToastContextValue {
  showToast: (toast: ToastOptions) => void;
  showErrorToast: (error: unknown, fallbackMessage?: string) => void;
  hideToast: (id: number) => void;
}

type ToastEventDetail = ToastOptions;

const TOAST_EVENT = 'app:toast';
const DEFAULT_DURATION = 5000;

const toastVariantClasses: Record<ToastVariant, string[]> = {
  success: ['border-success-base/40', 'bg-success-base/10'],
  error: ['border-danger-base/40', 'bg-danger-base/10'],
  warning: ['border-warning-base/40', 'bg-warning-base/10'],
  info: ['border-primary-base/40', 'bg-primary-base/10'],
};

const toastIconClasses: Record<ToastVariant, string> = {
  success: 'text-success-base',
  error: 'text-danger-base',
  warning: 'text-warning-base',
  info: 'text-primary-base',
};

const ToastIcon: Record<ToastVariant, typeof MdInfoOutline> = {
  success: MdCheckCircle,
  error: MdErrorOutline,
  warning: MdWarningAmber,
  info: MdInfoOutline,
};

const getMessageValue = (message?: string | string[]) => {
  if (Array.isArray(message)) return message.join(', ');

  return message;
};

export const getErrorToastMessage = (
  error: unknown,
  fallbackMessage = 'Something went wrong. Please try again.',
) => {
  if (typeof error === 'string') return error;

  if (!error || typeof error !== 'object') return fallbackMessage;

  const err = error as {
    data?: { message?: string | string[]; error?: string };
    message?: string;
    response?: { data?: { message?: string | string[]; error?: string } };
    issues?: { message?: string }[];
  };

  const responseMessage = getMessageValue(err.response?.data?.message);
  const dataMessage = getMessageValue(err.data?.message);
  const issueMessage = err.issues?.[0]?.message;

  return (
    responseMessage ||
    err.response?.data?.error ||
    dataMessage ||
    err.data?.error ||
    issueMessage ||
    err.message ||
    fallbackMessage
  );
};

export const dispatchToast = (toast: ToastOptions) => {
  if (typeof window === 'undefined') return;

  window.dispatchEvent(
    new CustomEvent<ToastEventDetail>(TOAST_EVENT, { detail: toast }),
  );
};

export const dispatchErrorToast = (
  error: unknown,
  fallbackMessage?: string,
) => {
  dispatchToast({
    title: 'Error',
    message: getErrorToastMessage(error, fallbackMessage),
    variant: 'error',
  });
};

const ToastContext = createContext<ToastContextValue>({
  hideToast: () => {},
  showErrorToast: () => {},
  showToast: () => {},
});

const Toast: FC<PropsWithChildren> = ({ children }) => {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const nextToastId = useRef(1);

  const hideToast = useCallback((id: number) => {
    setToasts((currentToasts) =>
      currentToasts.filter((toast) => toast.id !== id),
    );
  }, []);

  const showToast = useCallback(
    ({
      title = '',
      message,
      variant = 'info',
      duration = DEFAULT_DURATION,
    }: ToastOptions) => {
      const toast = {
        id: nextToastId.current,
        title,
        message,
        variant,
        duration,
      };

      nextToastId.current += 1;

      setToasts((currentToasts) => {
        const hasDuplicate = currentToasts.some(
          (item) =>
            item.title === title &&
            item.message === message &&
            item.variant === variant,
        );

        if (hasDuplicate) return currentToasts;

        return [...currentToasts, toast].slice(-4);
      });
    },
    [],
  );

  const showErrorToast = useCallback(
    (error: unknown, fallbackMessage?: string) => {
      showToast({
        title: 'Error',
        message: getErrorToastMessage(error, fallbackMessage),
        variant: 'error',
      });
    },
    [showToast],
  );

  const value = useMemo(
    () => ({ hideToast, showErrorToast, showToast }),
    [hideToast, showErrorToast, showToast],
  );

  useEffect(() => {
    const handleToast = (event: Event) => {
      showToast((event as CustomEvent<ToastEventDetail>).detail);
    };

    window.addEventListener(TOAST_EVENT, handleToast);

    return () => {
      window.removeEventListener(TOAST_EVENT, handleToast);
    };
  }, [showToast]);

  useEffect(() => {
    if (!toasts.length) return undefined;

    const timers = toasts.map((toast) =>
      window.setTimeout(() => hideToast(toast.id), toast.duration),
    );

    return () => {
      timers.forEach(window.clearTimeout);
    };
  }, [hideToast, toasts]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div
        className={cn(
          'fixed top-4 right-4 z-100',
          'flex w-[calc(100%-2rem)] max-w-sm flex-col gap-3',
          'pointer-events-none',
        )}
      >
        {toasts.map((toast) => {
          const Icon = ToastIcon[toast.variant];

          return (
            <div
              key={toast.id}
              role="status"
              aria-live="polite"
              className={cn(
                'pointer-events-auto',
                'rounded-lg border p-4 shadow-lg backdrop-blur',
                'bg-fill-primary text-white',
                toastVariantClasses[toast.variant],
              )}
            >
              <div className="flex items-start gap-3">
                <Icon
                  className={cn(
                    'mt-0.5 h-5 w-5 shrink-0',
                    toastIconClasses[toast.variant],
                  )}
                />
                <div className="min-w-0 flex-1">
                  {toast.title && (
                    <p className="text-sm font-semibold leading-5">
                      {toast.title}
                    </p>
                  )}
                  <p className="text-sm leading-5 text-secondary-light">
                    {toast.message}
                  </p>
                </div>
                <button
                  type="button"
                  className={cn(
                    'grid h-6 w-6 shrink-0 place-items-center rounded',
                    'text-secondary-light transition hover:text-white',
                  )}
                  aria-label="Dismiss notification"
                  onClick={() => hideToast(toast.id)}
                >
                  <MdClose className="h-4 w-4" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
};

const useToast = () => useContext(ToastContext);

export { useToast };

export default Toast;
