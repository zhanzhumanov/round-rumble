import { Outlet, Link, useLocation } from 'react-router-dom';
import { Trophy, Award, BookOpen } from 'lucide-react';
import { cn } from '../../utils/cn';

const Layout: React.FC = () => {
  const location = useLocation();

  const navItems = [
    { title: 'Зал славы', path: '/hall-of-fame', icon: Award },
    { title: 'Правила', path: '/rules', icon: BookOpen },
  ];

  return (
    <div className="min-h-screen bg-[#050505] text-foreground flex flex-col font-sans selection:bg-primary selection:text-primary-foreground relative">
      {/* Isolated Background Glow Layer (Anchored to top, scrolls away) */}
      <div className="absolute top-0 left-0 right-0 h-[500px] overflow-hidden pointer-events-none z-0 select-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-primary/10 blur-[120px] rounded-full -translate-y-1/2" />
      </div>

      {/* Header with Solid Theme & Neon Line */}
      <header className="sticky top-0 z-[100] w-full bg-[#0a0a0a]/95 backdrop-blur-md">
        <div className="flex h-18 items-center justify-between px-6 md:px-10 relative">
          <Link to="/" className="flex items-center gap-4 transition-transform hover:scale-[1.02] active:scale-95 group">
            <div className="hidden md:flex h-9 w-9 bg-primary/20 rounded-xl items-center justify-center border border-primary/30 group-hover:bg-primary/30 transition-all shadow-[0_0_20px_rgba(var(--primary),0.2)]">
              <Trophy className="h-5 w-5 text-primary group-hover:rotate-12 transition-transform" />
            </div>
            <div className="flex flex-col">
              <span className="font-black text-2xl tracking-tighter uppercase italic leading-none">
                Round<span className="text-primary not-italic">Rumble</span>
              </span>
              <span className="text-[7px] font-black uppercase tracking-[0.4em] text-primary/40 -mt-0.5 ml-1 select-none">
                Турнирный менеджер
              </span>
            </div>
          </Link>

          <nav className="flex items-center gap-2 md:gap-3 text-[10px] font-black uppercase tracking-[0.2em]">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={cn(
                    "flex items-center gap-2 md:gap-2.5 transition-all relative group py-2 md:py-2.5 px-3 md:px-5 rounded-xl md:rounded-2xl border transition-all",
                    isActive
                      ? "text-primary bg-primary/10 border-primary/30 shadow-[0_0_15px_rgba(var(--primary),0.1)]"
                      : "text-muted-foreground bg-white/[0.03] border-white/5 hover:bg-white/[0.08] hover:border-white/10 hover:text-foreground"
                  )}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span className="hidden md:inline">{item.title}</span>
                </Link>
              );
            })}
          </nav>

          {/* Neon Header Bottom Line */}
          <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-primary/40 to-transparent shadow-[0_0_10px_rgba(var(--primary),0.3)]" />
        </div>
      </header>

      {/* Main Content */}
      <main className={cn(
        "flex-1",
        location.pathname.startsWith('/bracket') ? "w-full" : "container mx-auto py-12 px-6"
      )}>
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="border-t border-white/5 py-6 bg-[#0a0a0a] text-center">
        <div className="container mx-auto px-8 text-muted-foreground">
          <p className="text-[10px] font-black uppercase tracking-[0.3em] opacity-30">
            © {new Date().getFullYear()} RoundRumble — Турнирный менеджер
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;