import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./index.css";
import App from "./App.tsx";
import Mail, { Listen } from "./Mail.tsx";
import Audios from "./Audios.tsx";

// On slowspanishmail.com the mail club is the home page
const isMail = window.location.hostname.endsWith("slowspanishmail.com");

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        {isMail ? (
          <>
            <Route path="/" element={<Mail />} />
            <Route path="/enero" element={<Listen />} />
            <Route path="*" element={<Mail />} />
          </>
        ) : (
          <>
            <Route path="/" element={<App />} />
            {/* Kept so the mail pages still work on localhost */}
            <Route path="/mail" element={<Mail />} />
            <Route path="/enero" element={<Listen />} />
            <Route path="/audios" element={<Audios />} />
            <Route path="/enero" element={<Audios />} />
          </>
        )}
      </Routes>
    </BrowserRouter>
  </StrictMode>,
);
