import { useEffect, useState } from 'react';
import { formatClockTime } from '../utils/formatTime';

function ClockWidget() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const intervalId = setInterval(() => {
      setNow(new Date());
    }, 1000);

    return () => {
      clearInterval(intervalId);
      console.log('Clock stopped');
    };
  }, []);

  return (
    <div className="clock-pill" aria-label="Current time">
      <span className="clock-dot" aria-hidden="true" />
      <time dateTime={now.toISOString()}>{formatClockTime(now)}</time>
    </div>
  );
}

export default ClockWidget;
