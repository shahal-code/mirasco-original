import { createRoot } from "react-dom/client";
import Clarity from "@microsoft/clarity";
import App from "./App.tsx";
import "./index.css";

const clarityProjectId = import.meta.env.VITE_CLARITY_PROJECT_ID || "wv4k3h08ie";
if (clarityProjectId) {
  Clarity.init(clarityProjectId);

  // Fetch the user's IP address and send it to Microsoft Clarity as a custom tag
  fetch("https://api.ipify.org?format=json")
    .then((res) => res.json())
    .then((data) => {
      if (data.ip) {
        Clarity.setTag("ip_address", data.ip);
      }
    })
    .catch((err) => console.error("Could not fetch IP:", err));
}

createRoot(document.getElementById("root")!).render(<App />);
