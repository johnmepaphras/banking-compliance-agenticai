import { Shield, AlertTriangle, FileText, Users, Zap, Clock } from "lucide-react";

interface ModulePageProps {
  icon: React.ElementType;
  title: string;
  subtitle: string;
  phase: string;
  description: string;
  features: string[];
  stats?: { label: string; value: string }[];
  accentColor?: string;
}

export function ModulePage({
  icon: Icon,
  title,
  subtitle,
  phase,
  description,
  features,
  stats,
  accentColor = "text-primary",
}: ModulePageProps) {
  return (
    <div className="space-y-6 animate-fade-in max-w-5xl">
      {/* Header card */}
      <div className="niyam-card rounded-lg p-6">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center shrink-0 shadow-primary">
            <Icon size={22} className="text-white" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-3 flex-wrap">
              <h2 className="text-xl font-black text-foreground">{title}</h2>
              <span className="px-2.5 py-1 rounded-full bg-primary-muted text-primary text-2xs font-bold uppercase tracking-wider">
                {phase}
              </span>
            </div>
            <p className="text-muted-foreground text-sm mt-1">{subtitle}</p>
          </div>
        </div>
        <p className="text-sm text-muted-foreground leading-relaxed mt-4 border-t border-border pt-4">{description}</p>
      </div>

      {/* Stats row */}
      {stats && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {stats.map((s) => (
            <div key={s.label} className="niyam-card rounded-lg p-4 text-center">
              <p className="text-xl font-black text-foreground">{s.value}</p>
              <p className="text-2xs text-muted-foreground font-medium uppercase tracking-wider mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      )}

      {/* Features grid */}
      <div className="niyam-card rounded-lg p-6">
        <h3 className="text-sm font-bold text-foreground mb-4 flex items-center gap-2">
          <Zap size={14} className="text-accent" />
          Key Capabilities
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {features.map((f) => (
            <div key={f} className="flex items-start gap-3 p-3 rounded-lg bg-muted/30 border border-border">
              <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
              <p className="text-sm text-foreground">{f}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Coming soon notice */}
      <div className="p-4 rounded-lg bg-accent-muted border border-accent/20 flex items-center gap-3">
        <Clock size={16} className="text-accent shrink-0" />
        <p className="text-sm text-foreground">
          <strong className="text-accent">{phase}</strong> — Full implementation will be built in this phase. The design system and navigation are ready.
        </p>
      </div>
    </div>
  );
}
