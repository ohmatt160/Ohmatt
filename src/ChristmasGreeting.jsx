import { useEffect, useState } from "react";
import { currentFestival } from "./festivals";

export default function ChristmasGreeting() {
  const [festival, setFestival] = useState(currentFestival);
  const [dismissed, setDismissed] = useState(null);
  useEffect(() => {
    const refresh = () => setFestival(currentFestival());
    const timer = window.setInterval(refresh, 15000);
    window.addEventListener("focus", refresh);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener("focus", refresh);
    };
  }, []);
  if (!festival || dismissed === festival.id) return null;
  return (
    <aside className="christmas-greeting" aria-label="Festival greeting">
      <span aria-hidden="true">✦</span>
      <p>{festival.greeting} from Ohmatt AI Systems Ltd. Thank you for supporting our vision.</p>
      <button type="button" onClick={() => setDismissed(festival.id)} aria-label="Dismiss festival greeting">×</button>
    </aside>
  );
}
