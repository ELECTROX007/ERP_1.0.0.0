'use client';

import * as React from 'react';
import { useTheme } from 'next-themes';

// Helper to declare global VANTA object
declare global {
  interface Window {
    VANTA: any;
  }
}

export default function VantaBackground() {
  const [vantaEffect, setVantaEffect] = React.useState<any>(null);
  const vantaRef = React.useRef(null);
  const { resolvedTheme } = useTheme();

  React.useEffect(() => {
    if (window.VANTA && !vantaEffect) {
      const effect = window.VANTA.GLOBE({
        el: vantaRef.current,
        mouseControls: true,
        touchControls: true,
        gyroControls: false,
        minHeight: 200.0,
        minWidth: 200.0,
        scale: 1.0,
        scaleMobile: 1.0,
        color: 0x2962ff,
        backgroundColor: resolvedTheme === 'dark' ? 0x0 : 0xffffff,
        size: 0.8,
      });
      setVantaEffect(effect);
    }

    return () => {
      if (vantaEffect) {
        vantaEffect.destroy();
      }
    };
  }, [vantaEffect]);

  React.useEffect(() => {
    if (vantaEffect) {
      vantaEffect.setOptions({
        backgroundColor: resolvedTheme === 'dark' ? 0x0 : 0xffffff,
      });
    }
  }, [resolvedTheme, vantaEffect]);

  return <div ref={vantaRef} className="absolute inset-0 -z-10 h-full w-full" />;
}
