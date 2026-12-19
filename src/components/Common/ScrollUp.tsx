"use client";

import { useEffect } from "react";

export default function ScrollUp() {
  useEffect(() => {
    // Braces matter: newer browsers return a Promise from scrollTo, and
    // React crashes if an effect returns anything other than a cleanup function.
    window.document.scrollingElement?.scrollTo(0, 0);
  }, []);

  return null;
}
