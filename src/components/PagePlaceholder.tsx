/** Screens that are not part of the delivered Figma frame yet — title only. */
export function PagePlaceholder({ title }: { title: string }) {
  return (
    <div className="flex w-full flex-1 flex-col gap-6 px-8 pt-8 pb-10">
      <h1 className="font-display text-[24px] font-semibold text-heading">{title}</h1>
    </div>
  );
}
