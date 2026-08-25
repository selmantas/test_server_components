/**
 * donut-wrapper — nodes 322:18484 / 322:18519.
 * 40px ring, 3.6px stroke, track #EEF0F6 with an #00B393 progress arc.
 */
export function Donut({ value }: { value: number }) {
  const radius = 16.2;
  const circumference = 2 * Math.PI * radius;
  const clamped = Math.min(Math.max(value, 0), 100);

  return (
    <svg width={40} height={40} viewBox="0 0 40 40" fill="none" className="size-10 shrink-0" aria-hidden>
      <circle cx="20" cy="20" r={radius} stroke="#EEF0F6" strokeWidth="3.6" />
      <circle
        cx="20"
        cy="20"
        r={radius}
        stroke="#00B393"
        strokeWidth="3.6"
        strokeLinecap="round"
        strokeDasharray={circumference}
        strokeDashoffset={circumference * (1 - clamped / 100)}
        transform="rotate(-90 20 20)"
      />
    </svg>
  );
}
