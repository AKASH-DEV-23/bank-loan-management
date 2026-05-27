// import React from "react";
// import ReactDOM from "react-dom/client";

// import "./index.css";

// import AppRouter from "@/routes/AppRouter";

// import { Toaster } from "@/components/ui/sonner";

// ReactDOM.createRoot(document.getElementById("root")).render(
//   <React.StrictMode>
//     <AppRouter />
//     <Toaster />
//   </React.StrictMode>,
// );

import React from "react";

import ReactDOM from "react-dom/client";

import { BrowserRouter } from "react-router-dom";

import "./index.css";

import App from "@/App";

import { Toaster } from "@/components/ui/sonner";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />

      <Toaster />
    </BrowserRouter>
  </React.StrictMode>,
);
