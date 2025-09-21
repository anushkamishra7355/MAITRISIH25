
  import { createRoot } from "react-dom/client";
  import App from "./App.tsx";
  import "./index.css";
  import "./styles/mobile.css";

  // Register service worker for offline functionality
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('/sw.js')
        .then((registration) => {
          console.log('Maitri: Service Worker registered successfully', registration.scope);
        })
        .catch((error) => {
          console.log('Maitri: Service Worker registration failed', error);
        });
    });
  }

  createRoot(document.getElementById("root")!).render(<App />);
  