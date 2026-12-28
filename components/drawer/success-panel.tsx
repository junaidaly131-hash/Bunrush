"use client";

import { Icons } from "@/components/icons";
import { Button } from "@/components/ui/button";

interface SuccessPanelProps {
  receipt: string;
  onDone: () => void;
}

export function SuccessPanel({ receipt, onDone }: SuccessPanelProps) {
  return (
    <div className="my-auto text-center">
      <Icons.Check className="mx-auto mb-6 rounded-full bg-sun p-3" size={60} />
      <h3 className="text-2xl font-bold">Demo complete!</h3>
      <p className="my-4 font-bold">{receipt}</p>
      <p className="mb-6">No order was sent or charged.</p>
      <Button onClick={onDone}>Done</Button>
    </div>
  );
}
