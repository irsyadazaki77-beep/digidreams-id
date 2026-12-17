import { useEffect, useState } from 'react';

interface OpenStatus {
  isOpen: boolean;
  label: string;
  shortCountdown: string;
}

function computeWibStatus(): OpenStatus {
  // Calculate current time in Asia/Jakarta (UTC+7)
  const now = new Date();
  const utcMs = now.getTime() + now.getTimezoneOffset() * 60_000;
  const wib = new Date(utcMs + 7 * 3_600_000);

  const hour = wib.getHours();
  const minute = wib.getMinutes();
  const totalMinutes = hour * 60 + minute;

  // Open from 09:00 (540) to 02:00 next day (1560 in extended minutes)
  if (totalMinutes >= 540 || totalMinutes < 120) {
    const extendedMinutes = totalMinutes < 120 ? totalMinutes + 1440 : totalMinutes;
    const remaining = 1560 - extendedMinutes;
    const remHours = Math.floor(remaining / 60);
    const remMins = remaining % 60;
    const short = `${remHours}j ${remMins}m lagi`;
    return {
      isOpen: true,
      label: `SEDANG BUKA • Sisa ${short} s/d 02:00 WIB`,
      shortCountdown: `Buka • ${short}`,
    };
  }

  // Closed between 02:00 and 08:59 WIB
  const untilOpen = 540 - totalMinutes;
  const openH = Math.floor(untilOpen / 60);
  const openM = untilOpen % 60;
  return {
    isOpen: false,
    label: `BUKA LAGI PUKUL 09:00 WIB (dalam ${openH}j ${openM}m)`,
    shortCountdown: 'Buka 09:00 WIB',
  };
}

export function useOpenCountdown() {
  const [status, setStatus] = useState<OpenStatus>(() => computeWibStatus());

  useEffect(() => {
    const id = window.setInterval(() => {
      setStatus(computeWibStatus());
    }, 30_000);
    return () => window.clearInterval(id);
  }, []);

  return status;
}
