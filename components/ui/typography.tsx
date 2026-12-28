import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { typography } from "@/config/typography";

type HeadingTag = "h1" | "h2" | "h3" | "div";

export function DisplayHeading<T extends HeadingTag = "h2">({
  as,
  className,
  children,
  ...props
}: {
  as?: T;
  className?: string;
  children: ReactNode;
} & Omit<ComponentPropsWithoutRef<T>, "as" | "className" | "children">) {
  const Tag = (as ?? "h2") as HeadingTag;
  return (
    <Tag className={cn(typography.display, className)} {...props}>
      {children}
    </Tag>
  );
}

export function Eyebrow({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return <span className={cn(typography.eyebrow, className)}>{children}</span>;
}
