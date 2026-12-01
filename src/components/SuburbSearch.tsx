"use client";

import { useId, useState } from "react";
import { business } from "@/data/vflight";
import { searchSuburbs, toSuburb, type Suburb } from "@/lib/suburbs";

let cache: Promise<Suburb[]> | null = null;

/** The list is large, so it is downloaded only once someone uses the search. */
function loadSuburbs() {
  cache ??= import("@/data/suburbs.json")
    .then((module) => module.default.map(toSuburb))
    .catch((error) => {
      cache = null;
      throw error;
    });
  return cache;
}

type Props = {
  value: Suburb | null;
  onChange: (suburb: Suburb | null) => void;
  error?: string;
  /** Use on light backgrounds. */
  light?: boolean;
};

export default function SuburbSearch({ value, onChange, error, light }: Props) {
  const id = useId();
  const [text, setText] = useState(value?.label ?? "");
  const [suburbs, setSuburbs] = useState<Suburb[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);

  const matches = suburbs && !value ? searchSuburbs(suburbs, text) : [];
  const expanded = open && matches.length > 0;
  const noMatch = open && !value && suburbs !== null && text.trim().length >= 2 && matches.length === 0;

  function load() {
    setFailed(false);
    loadSuburbs().then(setSuburbs, () => setFailed(true));
  }

  function select(suburb: Suburb) {
    setText(suburb.label);
    setOpen(false);
    onChange(suburb);
  }

  const muted = light ? "text-slate-600" : "text-body";

  return (
    <div>
      <label htmlFor={id} className={`text-sm font-medium ${light ? "text-slate-900" : "text-ink"}`}>
        Suburb or postcode
      </label>
      <div className="relative">
        <input
          id={id}
          name="suburb"
          type="text"
          role="combobox"
          aria-expanded={expanded}
          aria-controls={`${id}-list`}
          aria-autocomplete="list"
          aria-activedescendant={expanded ? `${id}-${active}` : undefined}
          aria-invalid={Boolean(error)}
          aria-describedby={`${id}-help`}
          autoComplete="off"
          placeholder="e.g. Chermside or 4032"
          className={light ? "field field-light" : "field"}
          value={text}
          onFocus={() => {
            load();
            setOpen(true);
          }}
          onBlur={() => setOpen(false)}
          onChange={(e) => {
            setText(e.target.value);
            setActive(0);
            setOpen(true);
            if (value) onChange(null);
          }}
          onKeyDown={(e) => {
            if (!expanded) return;
            if (e.key === "ArrowDown" || e.key === "ArrowUp") {
              e.preventDefault();
              const step = e.key === "ArrowDown" ? 1 : -1;
              const next = (active + step + matches.length) % matches.length;
              setActive(next);
              document.getElementById(`${id}-${next}`)?.scrollIntoView({ block: "nearest" });
            } else if (e.key === "Enter") {
              e.preventDefault();
              select(matches[active]);
            } else if (e.key === "Escape") {
              e.preventDefault();
              setOpen(false);
            }
          }}
        />
        <ul
          id={`${id}-list`}
          role="listbox"
          aria-label="Matching suburbs"
          hidden={!expanded}
          className={`absolute inset-x-0 top-full z-30 mt-1 max-h-72 overflow-y-auto rounded-lg border py-1 shadow-xl ${
            light ? "border-slate-300 bg-white text-slate-800" : "border-edge bg-panel text-ink"
          }`}
        >
          {matches.map((s, i) => (
            <li
              key={s.label}
              id={`${id}-${i}`}
              role="option"
              aria-selected={i === active}
              // Keep focus in the input so the list is not closed before the click lands.
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => select(s)}
              onMouseEnter={() => setActive(i)}
              className={`cursor-pointer px-3 py-2.5 text-sm ${
                light ? "aria-selected:bg-blue-50 aria-selected:text-blue-800" : "aria-selected:bg-deck aria-selected:text-brand"
              }`}
            >
              {s.label}
            </li>
          ))}
        </ul>
      </div>
      <p id={`${id}-help`} aria-live="polite" className={`mt-1 text-sm ${error || failed ? (light ? "text-red-700" : "text-warning") : muted}`}>
        {failed
          ? `The suburb list did not load. Click the box to try again, or call ${business.localPhone}.`
          : (error ??
            (noMatch
              ? `No match. Check the spelling, try the postcode, or call ${business.localPhone}.`
              : value
                ? ""
                : "Start typing, then choose your suburb from the list."))}
      </p>
    </div>
  );
}
