import React from "react";
import { createRoot } from "react-dom/client";
import "./index.css"; // global/shared styles first, so component CSS can build on them
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(<App />);
