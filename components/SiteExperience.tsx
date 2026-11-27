"use client";

import { useEffect, useState } from "react";
import { ReactLenis } from "lenis/react";
import { assetUrl } from "@/lib/asset-url";

const lenisOptions = {
  autoRaf: true,
  anchors: true,
  lerp: 0.09,
  smoothWheel: true,
  syncTouch: false,
  respectReducedMotion: true,
};

export default function SiteExperience({ children }: { children: React.ReactNode }) {
  const [loaderPhase, setLoaderPhase] = useState<"loading" | "leaving" | "done">("loading");

  useEffect(() => {
    let fallbackTimer = 0;
    let exitTimer = 0;
    let readyTimer = 0;
    let dismissed = false;

    const dismiss = () => {
      if (dismissed) return;
      dismissed = true;
      window.clearTimeout(fallbackTimer);
      setLoaderPhase("leaving");
      const exitDuration = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 220 : 680;
      exitTimer = window.setTimeout(() => setLoaderPhase("done"), exitDuration);
    };

    const onLoad = () => {
      readyTimer = window.setTimeout(dismiss, 320);
    };

    fallbackTimer = window.setTimeout(dismiss, 1600);
    if (document.readyState === "complete") onLoad();
    else window.addEventListener("load", onLoad, { once: true });

    return () => {
      window.clearTimeout(fallbackTimer);
      window.clearTimeout(exitTimer);
      window.clearTimeout(readyTimer);
      window.removeEventListener("load", onLoad);
    };
  }, []);

  useEffect(() => {
    if (loaderPhase === "done") document.body.dataset.loaderReady = "true";
    else delete document.body.dataset.loaderReady;
    return () => { delete document.body.dataset.loaderReady; };
  }, [loaderPhase]);

  return <>
    <ReactLenis root options={lenisOptions}>{children}</ReactLenis>
    {loaderPhase !== "done" && <div className={`site-loader${loaderPhase === "leaving" ? " is-leaving" : ""}`} role="status" aria-label="Chargement d’ASNA JOYERIA">
      <span className="site-loader-curtain site-loader-curtain-left" aria-hidden="true" />
      <span className="site-loader-curtain site-loader-curtain-right" aria-hidden="true" />
      <div className="site-loader-content">
        <img src={assetUrl("/images/asna-monogram.png")} alt="" />
        <span>ASNA JOYERIA</span>
        <i aria-hidden="true"><b /></i>
      </div>
    </div>}
  </>;
}
