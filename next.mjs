/** The next departure after a time, both as "HH:MM". After the last one it is the first of the next day. */
export function next(departures, now) {
  return departures.find(time => time > now) ?? departures[0]
}
