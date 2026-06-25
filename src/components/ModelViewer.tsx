"use client";

import { useEffect, useState } from "react";

export default function ModelViewer() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const existingScript = document.getElementById("model-viewer-script");
    if (!existingScript) {
      const script = document.createElement("script");
      script.id = "model-viewer-script";
      script.type = "module";
      script.src = "https://ajax.googleapis.com/ajax/libs/model-viewer/4.3.1/model-viewer.min.js";
      document.body.appendChild(script);
    }
  }, []);

  if (!mounted) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-transparent">
        <img
          src="/lady.png"
          alt="Lady Justice Placeholder"
          className="max-h-full max-w-full object-contain"
        />
      </div>
    );
  }

  return (
    <div className="w-full h-full relative">
      {/* @ts-ignore */}
      <model-viewer
        src="/lady_justice.glb"
        poster="/lady.png"
        alt="Lady Justice 3D Model"
        autoplay
        auto-rotate
        rotation-per-second="20deg"
        camera-controls
        interaction-prompt="none"
        touch-action="pan-y"
        camera-orbit="30deg 75deg 105%"
        min-camera-orbit="auto 75deg auto"
        max-camera-orbit="auto 75deg auto"
        shadow-intensity="5"
        exposure="1.0"
        style={{ width: "100%", height: "100%", background: "transparent" }}
      />
    </div>
  );
}
