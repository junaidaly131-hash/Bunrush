import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center shrink-0 gap-2.5 rounded-full font-bold whitespace-nowrap transition-all active:scale-95 disabled:pointer-events-none disabled:opacity-45 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-ink text-white hover:bg-[#333128]",
        sunshine: "bg-sun text-ink hover:bg-[#ffdc60]",
        outline: "border-[1.6px] border-current hover:bg-black/5",
        ghost: "hover:bg-black/5",
      },
      size: {
        default: "h-12 px-6",
        lg: "h-14 px-8 text-[1.0625rem]",
        icon: "size-11",
        sm: "h-10 px-4 text-sm",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
);
function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot : "button";
  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}
export { Button, buttonVariants };
