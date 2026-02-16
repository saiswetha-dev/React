import { useEffect, useState, useRef } from "react";

function DigitalClock() {
  const [timer, setTimer] = useState(() => new Date());

  useEffect(() => {
    setTimer(new Date());

    const interval = setInterval(() => {
      setTimer(new Date());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <h1>
        {timer.toLocaleDateString()} {timer.toLocaleTimeString()}
      </h1>
    </>
  );
}

export default DigitalClock;
