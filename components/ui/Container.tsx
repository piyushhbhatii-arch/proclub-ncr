import { cn } from "@/lib/utils";
import type { ElementType, PropsWithChildren } from "react";

export default function Container({
  as: Tag = "div",
  className,
  children,
}: PropsWithChildren<{ as?: ElementType; className?: string }>) {
  return (
    <Tag className={cn("mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12", className)}>
      {children}
    </Tag>
  );
}
