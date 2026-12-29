import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import "@fontsource/cormorant-garamond/latin-400.css";
import "@fontsource/cormorant-garamond/latin-400-italic.css";
import "@fontsource/manrope/latin-400.css";
import "@fontsource/manrope/latin-600.css";
import "./index.css";
import App from "./App";

const root = document.getElementById("root")!;
const app = <StrictMode><App /></StrictMode>;
// prerendered in production, empty in development
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);
