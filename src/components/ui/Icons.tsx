import {
  Activity,
  Anchor,
  Baby,
  Gem,
  Layers,
  Leaf,
  ShieldCheck,
  SlidersHorizontal,
  Smile,
  Sparkles,
  Stethoscope,
  Sun,
  type LucideIcon,
} from "lucide-react";

const treatmentIcons: Record<string, LucideIcon> = {
  stethoscope: Stethoscope,
  shield: ShieldCheck,
  sparkles: Sparkles,
  smile: Smile,
  sun: Sun,
  gem: Gem,
  sliders: SlidersHorizontal,
  layers: Layers,
  anchor: Anchor,
  activity: Activity,
  baby: Baby,
  leaf: Leaf,
};

export function TreatmentIcon({ name, className = "h-6 w-6" }: { name: string; className?: string }) {
  const Icon = treatmentIcons[name] ?? Stethoscope;
  return <Icon className={className} aria-hidden="true" strokeWidth={1.75} />;
}

export function SocialIcon({ name, className = "h-5 w-5" }: { name: string; className?: string }) {
  const common = { className, viewBox: "0 0 24 24", "aria-hidden": true, focusable: false } as const;
  if (name === "instagram") {
    return (
      <svg {...common} fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  if (name === "facebook") {
    return (
      <svg {...common} fill="currentColor">
        <path d="M13.5 21v-7.5h2.6l.5-3h-3.1V8.6c0-.9.4-1.6 1.7-1.6h1.5V4.3c-.3 0-1.2-.1-2.2-.1-2.3 0-3.8 1.4-3.8 3.9v2.4H8v3h2.7V21h2.8z" />
      </svg>
    );
  }
  return (
    <svg {...common} fill="currentColor">
      <path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8zM10 15V9l5.2 3L10 15z" />
    </svg>
  );
}

export function WhatsAppIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
      <path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.9L2 22l5.25-1.5A9.9 9.9 0 1 0 12.04 2zm0 1.8a8.1 8.1 0 1 1-4.2 15.04l-.3-.18-3.1.89.9-3.02-.2-.31A8.1 8.1 0 0 1 12.04 3.8zm-3.1 3.9c-.2 0-.5.07-.75.35s-.98.95-.98 2.3 1 2.67 1.13 2.85c.14.18 1.93 3.07 4.77 4.18 2.35.93 2.83.74 3.34.7.51-.05 1.65-.67 1.88-1.32.23-.65.23-1.2.16-1.32-.07-.12-.25-.2-.53-.33-.28-.14-1.65-.81-1.9-.9-.26-.1-.44-.14-.63.14-.18.28-.72.9-.88 1.09-.16.18-.32.2-.6.07a7.5 7.5 0 0 1-2.2-1.36 8.3 8.3 0 0 1-1.53-1.9c-.16-.28-.02-.43.12-.57.13-.12.28-.32.42-.49.14-.16.19-.28.28-.47.1-.18.05-.35-.02-.49s-.62-1.5-.86-2.06c-.22-.54-.45-.47-.63-.48h-.54z" />
    </svg>
  );
}
