// Server-side dates for AI invoices: the model doesn't know today's date.

// YYYY-MM-DD in the server's local timezone (toISOString would give UTC)
export function toYMD(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

// Due date from relative phrases in the prompt ("due in 14 days", "in 2 weeks", "net 30").
// Returns "" when the prompt has none.
// shortcut: only days/weeks/months/net/tomorrow; extend the regexes if clients write other phrasings.
export function dueDateFromPrompt(prompt, today = new Date()) {
  const text = String(prompt || "").toLowerCase();
  const base = new Date(today.getFullYear(), today.getMonth(), today.getDate());

  const rel = text.match(/\bin\s+(\d{1,3})\s*(day|week|month)s?\b/);
  const net = text.match(/\bnet\s*-?\s*(\d{1,3})\b/);

  if (rel) {
    const n = Number(rel[1]);
    if (rel[2] === "month") base.setMonth(base.getMonth() + n);
    else base.setDate(base.getDate() + n * (rel[2] === "week" ? 7 : 1));
  } else if (net) {
    base.setDate(base.getDate() + Number(net[1]));
  } else if (/\bdue\s+tomorrow\b/.test(text)) {
    base.setDate(base.getDate() + 1);
  } else {
    return "";
  }
  return toYMD(base);
}
