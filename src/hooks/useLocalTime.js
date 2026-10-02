import { useEffect, useState } from 'react';

/** Current time in the given IANA zone, e.g. "4:05 PM", refreshed every 30s. */
export default function useLocalTime(timeZone) {
  const format = () =>
    new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit', timeZone }).format(new Date());

  const [time, setTime] = useState(format);

  useEffect(() => {
    const id = setInterval(() => setTime(format()), 30_000);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timeZone]);

  return time;
}
