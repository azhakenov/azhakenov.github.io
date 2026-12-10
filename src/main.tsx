import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "@fontsource-variable/stix-two-text/wght.css";
import "@fontsource-variable/stix-two-text/wght-italic.css";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <App />,
);
