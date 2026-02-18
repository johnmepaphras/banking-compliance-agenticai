import { Moon, Sun, Bell, Menu, ChevronDown } from "lucide-react";
import { useTheme } from "@/hooks/use-theme";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface TopbarProps {
  title: string;
  onMenuClick: () => void;
}

export function Topbar({ title, onMenuClick }: TopbarProps) {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="h-14 bg-card border-b border-border flex items-center justify-between px-4 md:px-6 shrink-0 z-30 sticky top-0">
      {/* Left — hamburger + breadcrumb */}
      <div className="flex items-center gap-3">
        {/* Hamburger (mobile only) */}
        <button
          onClick={onMenuClick}
          className="md:hidden p-2 text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition-colors"
          aria-label="Open navigation"
        >
          <Menu size={20} />
        </button>

        {/* Page title */}
        <div>
          <h1 className="text-base font-bold text-foreground leading-none">{title}</h1>
          <p className="text-2xs text-muted-foreground mt-0.5 leading-none font-medium uppercase tracking-wider hidden sm:block">
            NiyamIQ Compliance Suite
          </p>
        </div>
      </div>

      {/* Right controls */}
      <div className="flex items-center gap-1 sm:gap-2">
        {/* System status indicator — hidden on very small screens */}
        <div className="hidden lg:flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-status-active/10 border border-status-active/20">
          <span className="relative flex h-1.5 w-1.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-status-active opacity-75" />
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-status-active" />
          </span>
          <span className="text-2xs font-bold text-status-active uppercase tracking-wider leading-none">
            3 AI Agents Active
          </span>
        </div>

        {/* Institution badge — hidden on small screens */}
        <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-muted border border-border">
          <div className="w-2 h-2 rounded-full bg-accent shrink-0" />
          <span className="text-xs font-semibold text-foreground leading-none">Bajaj Finance</span>
          <span className="text-2xs text-muted-foreground leading-none hidden lg:inline">— NBFC</span>
        </div>

        {/* Notification bell */}
        <button className="relative p-2 text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition-colors">
          <Bell size={18} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-accent rounded-full border-2 border-card" />
        </button>

        {/* Dark/Light mode toggle */}
        <button
          onClick={toggleTheme}
          className="p-2 text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition-colors"
          aria-label="Toggle theme"
          title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
        >
          {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        {/* User avatar (compact) — md+ only since full user is in sidebar */}
        <div className="hidden md:flex items-center gap-2 pl-2 border-l border-border ml-1">
          <div className="w-8 h-8 gradient-primary rounded-lg flex items-center justify-center text-white text-xs font-black">
            RA
          </div>
          <div className="hidden lg:block text-right">
            <p className="text-xs font-semibold text-foreground leading-none">Rahul Agarwal</p>
            <p className="text-2xs text-muted-foreground mt-0.5 leading-none">Principal Officer</p>
          </div>
          <ChevronDown size={14} className="text-muted-foreground hidden lg:block" />
        </div>
      </div>
    </header>
  );
}
