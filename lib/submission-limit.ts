const WINDOW_MS = 60 * 60 * 1000;
const MAX_PER_WINDOW = 5;

// Held per server instance, so this slows a single sender down. A firewall rule
// at the host is needed for a limit across all instances.
const recent = new Map<string, number[]>();

// Returns the seconds to wait, or 0 when the submission may proceed.
export function submissionWait(sender: string, now = Date.now()) {
  recent.forEach((times, key) => {
    if (now - times[times.length - 1] >= WINDOW_MS) recent.delete(key);
  });
  const times = (recent.get(sender) ?? []).filter(
    (time) => now - time < WINDOW_MS,
  );
  if (times.length >= MAX_PER_WINDOW)
    return Math.ceil((times[0] + WINDOW_MS - now) / 1000);
  recent.set(sender, [...times, now]);
  return 0;
}
