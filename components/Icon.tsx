import { Zap, ShieldCheck, Lock, Globe, Tag, Bell, MessageCircle } from "lucide-react";

const icons = { bolt: Zap, shield: ShieldCheck, lock: Lock, globe: Globe, tag: Tag, bell: Bell, chat: MessageCircle };

export default function Icon({ name, className = "size-6" }: { name: keyof typeof icons; className?: string }) {
  const C = icons[name];
  return <C className={className} aria-hidden />;
}
