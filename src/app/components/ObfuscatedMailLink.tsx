"use client";

import { useEffect, useRef } from "react";

interface Props {
  encoded: string;        // base64-encoded email address
  className?: string;
  showAddress?: boolean;  // display decoded address as text next to children
  children?: React.ReactNode;
}

export default function ObfuscatedMailLink({ encoded, className, showAddress, children }: Props) {
  const linkRef = useRef<HTMLAnchorElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    try {
      const addr = atob(encoded);
      if (linkRef.current) linkRef.current.setAttribute("href", "mailto:" + addr);
      if (textRef.current) textRef.current.textContent = addr;
    } catch (_) {}
  }, [encoded]);

  return (
    <a ref={linkRef} href="#" className={className}>
      {children}
      {showAddress && <span ref={textRef} />}
    </a>
  );
}