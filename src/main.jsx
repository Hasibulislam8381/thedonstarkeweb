import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import App from "./App.jsx";
import TanstackProvider from "./providers/TanstackProvider.jsx";
import { Toaster } from "sonner";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <TanstackProvider>
        <Toaster />
        <App />
      </TanstackProvider>
    </BrowserRouter>
  </StrictMode>,
);
