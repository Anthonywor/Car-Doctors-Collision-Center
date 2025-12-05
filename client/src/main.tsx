import { createRoot } from "react-dom/client";
import ReactGA from "react-ga4";
import App from "./App";
import "./index.css";

ReactGA.initialize("G-SV1FPXVJ1L");

createRoot(document.getElementById("root")!).render(<App />);
