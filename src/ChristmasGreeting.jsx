import { useEffect, useState } from "react";

const start = Date.parse("2026-12-25T00:00:00+01:00");
const end = Date.parse("2026-12-26T00:00:00+01:00");
const active = () => Date.now() >= start && Date.now() < end;

export default function ChristmasGreeting() {
  const [visible, setVisible] = useState(active);
  useEffect(() => {
    const refresh = () => setVisible(active());
    const timer = window.setInterval(refresh, 15000);
    window.addEventListener("focus", refresh);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener("focus", refresh);
    };
  }, []);
  if (!visible) return null;
  return (
    <aside className="christmas-greeting" aria-label="Christmas greeting">
      <span aria-hidden="true">✦</span>
      <p>Merry Christmas from Ohmatt AI Systems Ltd. Thank you for supporting our vision.</p>
    </aside>
  );
}
