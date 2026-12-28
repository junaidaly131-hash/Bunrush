"use client";
import * as React from "react";
import * as SheetPrimitive from "@radix-ui/react-dialog";
import { Icons } from "@/components/icons";
import { cn } from "@/lib/utils";
const Sheet = SheetPrimitive.Root;
const SheetTitle = SheetPrimitive.Title;
const SheetDescription = SheetPrimitive.Description;
const SheetClose = SheetPrimitive.Close;
function SheetContent({
  className,
  children,
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Content>) {
  return (
    <SheetPrimitive.Portal>
      <SheetPrimitive.Overlay className="veil fixed inset-0 z-40 bg-black/45 backdrop-blur-xs" />
      <SheetPrimitive.Content
        data-slot="sheet-content"
        className={cn(
          "drawer fixed inset-y-0 right-0 z-50 flex w-full max-w-[460px] flex-col bg-paper p-6 sm:p-8 shadow-2xl",
          className,
        )}
        {...props}
      >
        {children}
        <SheetClose
          className="absolute top-5 right-5 flex size-11 items-center justify-center rounded-full hover:bg-black/5"
          aria-label="Close"
        >
          <Icons.X />
        </SheetClose>
      </SheetPrimitive.Content>
    </SheetPrimitive.Portal>
  );
}
export { Sheet, SheetContent, SheetTitle, SheetDescription, SheetClose };
