import { StrictMode } from 'react'
import './index.css'
import App from './App.jsx'
import { createRoot } from "react-dom/client";
import { AuthProvider } from "./contexts/AuthContext";
import { Toaster } from "react-hot-toast";


createRoot(document.getElementById("root")).render(
  <AuthProvider>
    <Toaster />
    <App />
  </AuthProvider>
);
