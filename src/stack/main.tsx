import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import StackApp from "./StackApp";
import "../index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <StackApp />
  </StrictMode>
);
