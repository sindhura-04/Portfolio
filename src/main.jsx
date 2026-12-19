import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./index.css";

// This line puts our <App /> component inside <div id="root"> in index.html
ReactDOM.createRoot(document.getElementById("root")).render(<App />);
