import { useEffect, useState } from "react";

const dhakaFormatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Dhaka",
  hourCycle: "h23",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
});

function getDhakaTime(date) {
  const parts = {};
  for (const part of dhakaFormatter.formatToParts(date)) {
    if (part.type !== "literal") parts[part.type] = part.value;
  }

  const { year, month, day, hour, minute, second } = parts;

  return {
    hour,
    minute,
    second,
    iso: `${year}-${month}-${day}T${hour}:${minute}:${second}+06:00`,
  };
}

export default function DhakaClock() {
  const [time, setTime] = useState(() => getDhakaTime(new Date()));

  useEffect(() => {
    const id = window.setInterval(() => {
      setTime(getDhakaTime(new Date()));
    }, 1000);

    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="dhaka-clock" role="group" aria-label="ঢাকা সময়">
      <div className="dhaka-clock-head">
        <span className="dhaka-clock-label">ঢাকা, বাংলাদেশ</span>
        <span className="dhaka-clock-zone">BST · UTC+6</span>
      </div>
      <time className="dhaka-clock-time" dateTime={time.iso}>
        <span>{time.hour}</span>
        <span className="dhaka-clock-sep" aria-hidden="true">
          :
        </span>
        <span>{time.minute}</span>
        <span className="dhaka-clock-sep" aria-hidden="true">
          :
        </span>
        <span className="dhaka-clock-sec">{time.second}</span>
      </time>
      <span className="dhaka-clock-full">Bangladesh Standard Time</span>
    </div>
  );
}
