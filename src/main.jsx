import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import { Analytics } from "@vercel/analytics/react";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
    <Analytics beforeSend={(event) => {
      const url = new URL(event.url);
      return { ...event, url: `${url.origin}${url.pathname}` };
    }} />
  </React.StrictMode>,
);
