import { cn } from "@/lib/utils";

/** The NOVA wordmark: the name in the display face with an orange star point. */
export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="size-5 text-accent"
        fill="currentColor"
      >
        {/* A four-point star: the "nova" */}
        <path d="M12 0c.6 6.3 5.7 11.4 12 12-6.3.6-11.4 5.7-12 12-.6-6.3-5.7-11.4-12-12C6.3 11.4 11.4 6.3 12 0Z" />
      </svg>
      <span className="font-display text-[1.75rem] leading-none tracking-tight">
        NOVA<span className="sr-only"> Studio</span>
      </span>
      <span aria-hidden="true" className="text-[15px] font-medium">
        Studio
      </span>
    </span>
  );
}
