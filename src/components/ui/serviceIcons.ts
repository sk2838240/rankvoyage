import {
  Compass,
  Sparkles,
  ShieldCheck,
  TrendingUp,
  Layers,
  Globe,
  Mail,
  MessageCircle,
  Monitor,
  Video,
  ShoppingBag,
  type LucideIcon,
} from 'lucide-react';

/**
 * Shared icon map for service cards / feature cards, keyed by the `iconName`
 * stored in the CMS. Lives in its own module so component files can export
 * components only (React Fast Refresh hygiene).
 */
export const ICON_MAP: Record<string, LucideIcon> = {
  Compass,
  Sparkles,
  ShieldCheck,
  TrendingUp,
  Layers,
  Globe,
  Mail,
  MessageCircle,
  Monitor,
  Video,
  ShoppingBag,
};