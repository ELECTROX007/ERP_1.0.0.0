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
    if (window.VANTA && !vantaEffect) {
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
        size: 0.8,
        backgroundColor: 0xffffff, // Default light background
      });
      setVantaEffect(effect);
    }
    
    // Cleanup function to destroy the effect
    return () => {
      if (vantaEffect) {
        vantaEffect.destroy();
      }
    };
  }, [vantaEffect]); // Only re-run if vantaEffect is not set

  React.useEffect(() => {
    // Update background color when theme changes
    if (vantaEffect) {
        const newBgColor = theme === 'dark' ? 0x0 : 0xffffff; // 0x0 is black
        vantaEffect.setOptions({
          backgroundColor: newBgColor,
        });
    }
  }, [theme, vantaEffect]);

  return <div ref={vantaRef} className="absolute inset-0 -z-10 h-full w-full" />;
}
