/** The next departure after a time, both as "HH:MM". */
export function next(departures, now) {
  return departures.find(time => time > now)
}
