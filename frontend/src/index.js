import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";   // 🔥 THIS LINE MUST BE HERE
import "./components/AppBackground.css";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
