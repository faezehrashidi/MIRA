import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./assets/global.css";
import "../node_modules/bootstrap/dist/css/bootstrap.min.css";
import "../node_modules/bootstrap/dist/js/bootstrap.bundle";
import "../node_modules/swiper/swiper-bundle.min.css";
import "../node_modules/swiper/swiper-bundle.min";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
