import { Link } from 'react-router-dom';

export function AuthLayout({ children, footer }: { children: React.ReactNode; footer?: React.ReactNode }) {
  return (
    <div className="auth-theme min-h-screen bg-background text-foreground flex items-center justify-center p-4 sm:p-6 relative overflow-hidden">
      <div className="pointer-events-none absolute -left-32 -top-32 h-80 w-80 rounded-full bg-yellow-200/60 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-[-8rem] h-96 w-96 rounded-full bg-orange-200/60 blur-3xl" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-yellow-400 via-orange-500 to-amber-500" />

      <div className="relative w-full max-w-md animate-fade-in">
        <div className="flex flex-col items-center mb-7">
          <Link to="/" className="group flex flex-col items-center gap-3">
            <div className="rounded-2xl bg-gradient-to-br from-orange-500 via-orange-600 to-amber-500 px-5 py-3 shadow-lg shadow-orange-500/20 transition-transform duration-300 group-hover:-translate-y-0.5">
              <img
                src="/png_3.png"
                alt="OLAYO"
                className="h-10 w-auto max-w-[220px] object-contain mix-blend-screen"
              />
            </div>
            <span className="text-xs font-semibold uppercase tracking-[0.24em] text-orange-700">
              Creative production & project management
            </span>
          </Link>
        </div>

        <div className="rounded-2xl border border-orange-100 bg-white/95 p-6 shadow-[0_24px_70px_-30px_rgba(234,88,12,0.45)] backdrop-blur-xl sm:p-8">
          {children}
        </div>
        {footer && <div className="text-center text-sm text-muted-foreground mt-5">{footer}</div>}
      </div>
    </div>
  );
}
