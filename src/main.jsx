import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import "./index.css";
import { GarageProvider } from "./context/GarageContext.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
    <GarageProvider>
      <App />
    </GarageProvider>
    </BrowserRouter>
  </React.StrictMode>
);
