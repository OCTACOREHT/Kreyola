import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Orb } from 'orb-ui';
import './style.css';

const cloudTheme = {
  name: 'cloud',
  geometry: { diameterRatio: 0.9, speakingMaxScale: 1.06 },
  motion: {
    idleSpeed: 0.42,
    speakingBaseSpeed: 0.82,
    speakingSpeedRange: 0.55,
    entranceHoldMs: 0,
    entranceGrowMs: 0,
    entranceSettleMs: 0,
  },
};

function signalFromUrl() {
  const speaking = window.location.hash === '#speaking';
  return { state: speaking ? 'speaking' : 'idle', outputVolume: speaking ? 0.72 : 0 };
}

function VoiceOrb() {
  const [signal, setSignal] = useState(signalFromUrl);

  useEffect(() => {
    const sync = () => setSignal(signalFromUrl());
    window.addEventListener('hashchange', sync);
    sync();
    return () => window.removeEventListener('hashchange', sync);
  }, []);

  window.setOrbSignal = (state, volume = 0) => {
    setSignal({
      state,
      inputVolume: 0,
      outputVolume: state === 'speaking' ? volume : 0,
    });
  };

  return (
    <Orb
      signal={signal}
      theme={cloudTheme}
      style={{ '--orb-ui-size': '98vmin' }}
      interactive={false}
      aria-label="Asistan vwa KREYOLA"
    />
  );
}

createRoot(document.getElementById('root')).render(<VoiceOrb />);
