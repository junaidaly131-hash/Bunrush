import {
  ArrowRight,
  ArrowUp,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Flame,
  MapPin,
  Menu,
  Minus,
  Mouse,
  Pause,
  Play,
  Plus,
  RotateCcw,
  ShoppingBag,
  Trash2,
  X,
  type LucideProps,
} from "lucide-react";

export const Icons = {
  ArrowRight,
  ArrowUp,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Flame,
  MapPin,
  Menu,
  Minus,
  Mouse,
  Pause,
  Play,
  Plus,
  RotateCcw,
  ShoppingBag,
  Trash2,
  X,
} as const;

export type IconName = keyof typeof Icons;

export interface AppIconProps extends LucideProps {
  name: IconName;
}

export function AppIcon({ name, ...props }: AppIconProps) {
  const IconComponent = Icons[name];
  return <IconComponent {...props} />;
}

export function BrandMark({
  className,
  alt = "",
}: {
  className?: string;
  alt?: string;
}) {
  return <img src="/bun.svg" alt={alt} className={className} draggable="false" />;
}
