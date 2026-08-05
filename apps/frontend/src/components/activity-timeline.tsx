import type { DayHours } from "@/lib/player-data";

const LEVEL_CLASSES = [
  "bg-muted",
  "bg-primary/25",
  "bg-primary/50",
  "bg-primary/75",
  "bg-primary",
];

function levelForMinutes(minutes: number) {
  if (minutes <= 0) return 0;
  if (minutes < 15) return 1;
  if (minutes < 30) return 2;
  if (minutes < 45) return 3;
  return 4;
}

/** One continuous 24h strip per day — reads as literal online/offline windows. */
export function ActivityTimeline({ history }: { history: DayHours[] }) {
  return (
    <div>
      <div className="flex flex-col gap-1">
        {history.map((day) => {
          const date = new Date(day.date + "T00:00:00Z");
          return (
            <div key={day.date} className="flex items-center gap-2">
              <span className="text-muted-foreground w-14 shrink-0 font-mono text-[10px]">
                {date.toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                })}
              </span>
              <div className="flex h-3 flex-1 gap-px overflow-hidden rounded-sm">
                {day.minutesByHour.map((minutes, h) => (
                  <div
                    key={h}
                    title={`${date.toLocaleDateString("en-US", { month: "short", day: "numeric" })} ${h}:00 — ${minutes}m`}
                    className={`h-full flex-1 ${LEVEL_CLASSES[levelForMinutes(minutes)]}`}
                  />
                ))}
              </div>
            </div>
          );
        })}
      </div>
      <div className="mt-1.5 flex justify-between pl-16">
        {["12am", "6am", "12pm", "6pm", "12am"].map((l, i) => (
          <span
            key={i}
            className="text-muted-foreground font-mono text-[9px]"
          >
            {l}
          </span>
        ))}
      </div>
    </div>
  );
}
