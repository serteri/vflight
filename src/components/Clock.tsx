"use client";

import { useSyncExternalStore } from "react";

function subscribe(notify: () => void) {
  const timer = setInterval(notify, 5000);
  return () => clearInterval(timer);
}

const minute = () => Math.floor(Date.now() / 60000);

/** Brisbane local time beside UTC, as pilots read it. Blank until the page is interactive. */
export default function Clock() {
  const now = useSyncExternalStore(subscribe, minute, () => null);
  const format = (offsetHours: number) =>
    now === null ? "--:--" : new Date(now * 60000 + offsetHours * 3600000).toISOString().slice(11, 16);

  return (
    <p className="flex gap-4 text-xs tabular-nums">
      <span>
        Brisbane <span className="text-ink">{format(10)}</span>
      </span>
      <span>
        UTC <span className="text-brand">{format(0)}Z</span>
      </span>
    </p>
  );
}
