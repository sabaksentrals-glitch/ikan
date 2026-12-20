// @ts-nocheck
import { useId } from "react";
import { useIkanin } from "../lib/store.js";

export function HeaderArt() {
  const image = useIkanin((s) => s.shop?.header_image) || "/ikan-header.png";
  return <img className="hero-art reference-hero reference-hero-page" src={image} alt="" />;
}

export function LoginArt() {
  const id = useId().replace(/:/g, "");
  return <>
    <div className="login-art-clip">
      <svg className="login-reference-art login-art-desktop" viewBox="0 320 1040 621" aria-hidden="true" overflow="hidden">
        <defs><clipPath id={id}><path d="M470 275H1040V941H0V330H470Z" /></clipPath></defs>
        <image href="/assets/pdf-login-desktop.png" width="1672" height="941" clipPath={`url(#${id})`} />
      </svg>
    </div>
    <div className="login-art-clip">
      <svg className="login-reference-art login-art-mobile" viewBox="0 365 841 673" aria-hidden="true" overflow="hidden" preserveAspectRatio="xMidYMid slice">
        <image href="/assets/pdf-login-mobile.png" width="841" height="1870" />
      </svg>
    </div>
  </>;
}

export function ReferenceLogo({compact = false}) {
  return <svg className="reference-logo" viewBox={compact ? "51 23 249 72" : "60 39 175 126"} role="img" aria-label="Perikanan Sabak Sentral">
    <image href={compact ? "/assets/pdf-dashboard-mobile.png" : "/assets/pdf-dashboard-desktop.png"} width={compact ? 841 : 1672} height={compact ? 1870 : 941} />
  </svg>;
}
