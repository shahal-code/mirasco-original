import { createRoot } from "react-dom/client";
import Clarity from "@microsoft/clarity";
import App from "./App.tsx";
import "./index.css";

const clarityProjectId = import.meta.env.VITE_CLARITY_PROJECT_ID || "wv4k3h08ie";
if (clarityProjectId) {
  Clarity.init(clarityProjectId);
}

createRoot(document.getElementById("root")!).render(<App />);
