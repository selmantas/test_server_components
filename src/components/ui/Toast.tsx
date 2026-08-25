"use client";

export function Toast({ message }: { message: string | null }) {
  if (!message) return null;

  return (
    <div
      role="status"
      className="fixed bottom-8 left-1/2 z-[70] -translate-x-1/2 rounded-full bg-ink px-5 py-2.5 text-[13px] font-medium text-white shadow-[0_12px_28px_rgba(26,40,84,0.28)]"
    >
      {message}
    </div>
  );
}
