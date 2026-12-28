import { BrandMark } from "@/components/icons";
import { brandInfo } from "@/config/navigation";
import { cn } from "@/lib/utils";

export function BrandLogo({ className }: { className?: string }) {
  return (
    <a
      href="#home"
      aria-label={`${brandInfo.name} home`}
      className={cn("brand flex items-center", className)}
    >
      <BrandMark />
      {brandInfo.name}
    </a>
  );
}
