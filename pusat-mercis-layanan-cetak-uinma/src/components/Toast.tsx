import { useApp } from '../store/AppContext'
import { CheckCircleIcon, CloseIcon } from './Icons'

export function ToastContainer() {
  const { toasts } = useApp()
  return (
    <div className="fixed top-5 right-5 z-[9999] flex flex-col gap-2 pointer-events-none">
      {toasts.map(t => (
        <div
          key={t.id}
          className="flex items-center gap-3 px-4 py-3 rounded-xl shadow-lg pointer-events-auto animate-[slideIn_0.3s_ease]"
          style={{
            background: t.type === 'success' ? '#0F5132' : t.type === 'error' ? '#EF4444' : '#1F2937',
            color: 'white',
            minWidth: 280,
            boxShadow: '0 8px 24px rgba(0,0,0,0.15)',
          }}
        >
          <CheckCircleIcon size={18} />
          <span className="text-sm font-medium flex-1">{t.message}</span>
        </div>
      ))}
    </div>
  )
}
