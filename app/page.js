"use client";

import { useEffect } from "react";

export default function Page() {
  useEffect(() => {
    const existingScript = document.querySelector(
      'script[src="/devprep.js"]'
    );

    // Script already loaded — safely render again.
    if (window.render) {
      window.render();
      return;
    }

    // Script is already loading — wait for it.
    if (existingScript) {
      existingScript.addEventListener("load", window.render);
      return () => {
        existingScript.removeEventListener("load", window.render);
      };
    }

    // First load.
    const script = document.createElement("script");
    script.src = "/devprep.js";
    script.onload = () => {
      if (window.render) {
        window.render();
      }
    };

    document.body.appendChild(script);

    return () => {
      script.onload = null;
    };
  }, []);

  return (
    <div id="app">
      <nav id="nav"></nav>
      <main id="main"></main>
    </div>
  );
}