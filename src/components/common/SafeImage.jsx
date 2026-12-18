import React from "react";
import { useState } from "react";
function SafeImage({
  src,
  alt,
  className = "",
  fallbackLabel = "EventSphere",
  fallbackIcon = "event"
}) {
  const [failed, setFailed] = useState(false);
  if (failed || !src) {
    return <div role="img" aria-label={alt} className={`flex flex-col items-center justify-center bg-gradient-to-br from-deep-navy via-[#1E2540] to-light-primary text-pure-white p-4 text-center ${className}`}><span className="material-symbols-outlined text-3xl mb-2 opacity-85" aria-hidden="true">{fallbackIcon}</span><span className="font-title text-label-md opacity-90 line-clamp-2">{fallbackLabel}</span></div>;
  }
  return <img src={src} alt={alt} referrerPolicy="no-referrer" onError={() => setFailed(true)} className={className} />;
}
export { SafeImage };
