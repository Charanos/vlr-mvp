"use client";

import { useEffect, useRef } from "react";

export function UnicornStudioBackground() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Check if script is already loaded
    if (window.UnicornStudio) {
      if (!window.UnicornStudio.isInitialized) {
        window.UnicornStudio.init();
        window.UnicornStudio.isInitialized = true;
      }
      return;
    }

    const script = document.createElement("script");
    script.src = "https://cdn.jsdelivr.net/gh/hiunicornstudio/unicornstudio.js@v1.4.35/dist/unicornStudio.umd.js";
    script.async = true;
    script.onload = () => {
      if (window.UnicornStudio && !window.UnicornStudio.isInitialized) {
        window.UnicornStudio.init();
        window.UnicornStudio.isInitialized = true;
      }
    };
    
    document.body.appendChild(script);

    return () => {
      // Cleanup if necessary, though usually global scripts persist
    };
  }, []);

  return (
    <div className="absolute inset-0 z-0 flex items-center justify-center overflow-hidden pointer-events-none mix-blend-screen opacity-80">
       <div 
         data-us-project="Agii1aV6OxDD6gnkaFFU" 
         style={{ width: '100%', height: '100%', minHeight: '100vh' }}
       />
    </div>
  );
}

// Add types to window
declare global {
  interface Window {
    UnicornStudio: any;
  }
}
