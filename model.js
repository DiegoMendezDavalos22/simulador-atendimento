export function projectQueue({ initial, arrivals, agents, hours, minutes, days }) {
  const capacity = Math.floor((agents * hours * 60) / minutes);
  let backlog = initial;
  const timeline = Array.from({ length: days }, (_, index) => {
    const open = backlog + arrivals;
    const resolved = Math.min(open, capacity);
    backlog = open - resolved;
    return { day: index + 1, open, resolved, backlog };
  });
  return { capacity, timeline, final: backlog };
}
