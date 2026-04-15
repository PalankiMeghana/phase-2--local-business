import { useEffect } from 'react';
import { X, AlertCircle, CheckCircle } from 'lucide-react';

interface ToastProps {
  message: string;
  type: 'success' | 'error' | 'info';
  onClose: () => void;
  duration?: number;
}

export default function Toast({ message, type, onClose, duration = 4000 }: ToastProps) {
  useEffect(() => {
    const timer = setTimeout(onClose, duration);
    return () => clearTimeout(timer);
  }, [onClose, duration]);

  const bgColor = {
    success: 'bg-green-50 border-green-200',
    error: 'bg-red-50 border-red-200',
    info: 'bg-blue-50 border-blue-200',
  };

  const textColor = {
    success: 'text-green-700',
    error: 'text-red-700',
    info: 'text-blue-700',
  };

  const Icon = type === 'success' ? CheckCircle : type === 'error' ? AlertCircle : AlertCircle;

  return (
    <div className={`fixed bottom-4 right-4 max-w-md p-4 rounded-lg border ${bgColor[type]} flex items-start gap-3 shadow-lg z-50 animate-in fade-in slide-in-from-bottom-4`}>
      <Icon className={`w-5 h-5 flex-shrink-0 mt-0.5 ${textColor[type]}`} />
      <p className={`flex-1 ${textColor[type]} text-sm font-medium`}>{message}</p>
      <button
        onClick={onClose}
        className={`flex-shrink-0 ${textColor[type]} hover:opacity-75 transition`}
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}
