import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import ReactLenis from "lenis/react";

createRoot(document.getElementById('root')).render(
  <ReactLenis
          root
          options={{
            lerp: 0.1,
            smooth: true,
            smoothTouch: false,
            duration: 1.2,
            orientation: "vertical",
            gestureOrientation: "vertical",
            smoothWheel: true,
            wheelMultiplier: 1,
            touchMultiplier: 2,
          }}
        >
          <App />
        </ReactLenis>
)
