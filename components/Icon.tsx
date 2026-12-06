import {
  Zap, ShieldCheck, Lock, Globe, Tag, Bell, Headset, Send, Banknote, Landmark,
  Smartphone, ArrowLeftRight, Scale, BadgeCheck, Handshake, MapPin, Clock, Phone, Mail, Check,
} from "lucide-react";

const icons = {
  bolt: Zap, shield: ShieldCheck, lock: Lock, globe: Globe, tag: Tag, bell: Bell, headset: Headset,
  send: Send, banknote: Banknote, landmark: Landmark, smartphone: Smartphone, exchange: ArrowLeftRight,
  scale: Scale, badge: BadgeCheck, handshake: Handshake, pin: MapPin, clock: Clock, phone: Phone,
  mail: Mail, check: Check,
};

export type IconName = keyof typeof icons;

export default function Icon({ name, className = "size-6" }: { name: IconName; className?: string }) {
  const C = icons[name];
  return <C className={className} aria-hidden />;
}
