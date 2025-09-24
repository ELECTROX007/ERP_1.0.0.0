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
  const { theme } = useTheme();
  const [vantaEffect, setVantaEffect] = React.useState<any>(null);
  const vantaRef = React.useRef(null);

  React.useEffect(() => {
    if (window.VANTA && vantaRef.current) {
        const effect = window.VANTA.GLOBE({
            el: vantaRef.current,
            mouseControls: true,
            touchControls: true,
            gyroControls: false,
            minHeight: 200.00,
            minWidth: 200.00,
            scale: 1.00,
            scaleMobile: 1.00,
            color: 0x2962ff,
            backgroundColor: 0xe0f2fe,
            size: 0.8
        });
        setVantaEffect(effect);
    }

    return () => {
      if (vantaEffect) vantaEffect.destroy();
    };
  }, []);

  return <div ref={vantaRef} className="absolute inset-0 -z-10 h-full w-full" />;
}
