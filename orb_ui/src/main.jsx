import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import * as THREE from 'three';
import './style.css';

const MAX_PIXEL_RATIO = 1.75;
const ORB_MESSAGE = 'kreyola-orb-signal';
const STATES = new Set(['idle', 'listening', 'thinking', 'speaking']);

function clamp(value, min = 0, max = 1) {
  return Math.min(max, Math.max(min, value));
}

function toSignal(state, volume = 0) {
  return {
    state: STATES.has(state) ? state : 'idle',
    volume: Number.isFinite(Number(volume)) ? clamp(Number(volume)) : 0,
  };
}

function signalFromHash() {
  const state = window.location.hash.replace('#', '');
  return toSignal(state, state === 'speaking' ? 0.72 : 0);
}

// Install the bridge before React mounts so early Flutter updates are retained.
let latestSignal = signalFromHash();
function receiveSignal(state, volume = 0) {
  latestSignal = toSignal(state, volume);
  window.dispatchEvent(new Event('kreyola-orb-update'));
}
window.setOrbSignal = receiveSignal;
window.addEventListener('message', (event) => {
  if (event.source !== window.parent) return;
  let data = event.data;
  if (typeof data === 'string') {
    try {
      data = JSON.parse(data);
    } catch (_) {
      return;
    }
  }
  if (data?.type === ORB_MESSAGE) receiveSignal(data.state, data.volume);
});
window.addEventListener('hashchange', () => {
  const signal = signalFromHash();
  receiveSignal(signal.state, signal.volume);
});

function createCoreMaterial() {
  return new THREE.ShaderMaterial({
    uniforms: { uTime: { value: 0 }, uEnergy: { value: 0 } },
    vertexShader: `
      uniform float uTime;
      uniform float uEnergy;
      varying vec3 vNormal;
      varying vec3 vPosition;
      void main() {
        float waveA = sin(position.y * 5.4 + uTime * 1.1);
        float waveB = sin(position.x * 6.7 - uTime * .82);
        float waveC = sin((position.x + position.z) * 9.1 + uTime * 1.85);
        float displacement = (waveA * .017 + waveB * .011 + waveC * .007) * (.72 + uEnergy * 1.7);
        vec3 deformed = position + normal * displacement;
        vNormal = normalize(normalMatrix * normal);
        vPosition = deformed;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(deformed, 1.0);
      }
    `,
    fragmentShader: `
      precision highp float;
      uniform float uTime;
      uniform float uEnergy;
      varying vec3 vNormal;
      varying vec3 vPosition;
      void main() {
        float current = sin(vPosition.y * 6.2 + vPosition.x * 3.1 + uTime * (.84 + uEnergy));
        float crossCurrent = sin(vPosition.z * 7.2 - vPosition.y * 2.9 - uTime * 1.14);
        float flow = clamp(.5 + current * .24 + crossCurrent * .13, 0.0, 1.0);
        float rim = pow(1.0 - clamp(abs(vNormal.z), 0.0, 1.0), 1.72);
        float heartbeat = .5 + .5 * sin(uTime * (1.1 + uEnergy * 3.0));
        vec3 midnight = vec3(.22, .46, .72);
        vec3 cobalt = vec3(.34, .64, .91);
        vec3 azure = vec3(.55, .82, 1.0);
        vec3 ice = vec3(.75, .96, 1.0);
        vec3 color = mix(midnight, cobalt, flow);
        color = mix(color, azure, smoothstep(.43, .88, flow) * .72);
        color += ice * rim * (.34 + uEnergy * .5);
        color += azure * heartbeat * uEnergy * .17;
        gl_FragColor = vec4(color, .98);
      }
    `,
    transparent: true,
  });
}

function createLivingOrb(canvas, stage, onFallback) {
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
  } catch (_) {
    onFallback();
    return { setSignal: () => {}, destroy: () => {} };
  }

  renderer.setClearColor(0x000000, 0);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, MAX_PIXEL_RATIO));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
  camera.position.z = 5.1;

  const orb = new THREE.Group();
  const coreGroup = new THREE.Group();
  orb.add(coreGroup);
  scene.add(orb);

  const shellMaterial = new THREE.MeshBasicMaterial({
    color: '#55dfff',
    transparent: true,
    opacity: 0.075,
    side: THREE.BackSide,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const shell = new THREE.Mesh(new THREE.SphereGeometry(1.25, 56, 56), shellMaterial);
  coreGroup.add(shell);

  const coreMaterial = createCoreMaterial();
  const core = new THREE.Mesh(new THREE.SphereGeometry(1.03, 72, 72), coreMaterial);
  coreGroup.add(core);

  const innerGlowMaterial = new THREE.MeshBasicMaterial({
    color: '#55dfff',
    transparent: true,
    opacity: 0.1,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const innerGlow = new THREE.Mesh(new THREE.SphereGeometry(0.72, 52, 52), innerGlowMaterial);
  coreGroup.add(innerGlow);

  let signal = toSignal('idle');
  let energy = 0.14;
  let lastFrame = performance.now();
  let frame = 0;
  let running = false;
  const motionQuery = typeof window.matchMedia === 'function'
    ? window.matchMedia('(prefers-reduced-motion: reduce)')
    : null;
  let reducedMotion = motionQuery?.matches ?? false;

  const resize = () => {
    const bounds = stage.getBoundingClientRect();
    renderer.setSize(Math.max(1, bounds.width), Math.max(1, bounds.height), false);
    camera.aspect = Math.max(1, bounds.width) / Math.max(1, bounds.height);
    camera.updateProjectionMatrix();
  };

  const render = (timestamp) => {
    const delta = Math.min((timestamp - lastFrame) / 1000, 0.05);
    lastFrame = timestamp;
    const time = timestamp / 1000;
    const speaking = signal.state === 'speaking';
    const listening = signal.state === 'listening';
    const thinking = signal.state === 'thinking';
    const breath = 0.5 + 0.5 * Math.sin(time * 0.78);
    const beat = 0.5 + 0.5 * Math.sin(time * (speaking ? 5.8 : 1.2));
    const targetEnergy = speaking ? 0.48 + signal.volume * 0.52 : listening ? 0.48 : thinking ? 0.34 : 0.13 + breath * 0.075;
    energy += (targetEnergy - energy) * (1 - Math.exp(-delta * (speaking || listening ? 5.2 : 2.1)));

    const voicePulse = speaking ? beat * (0.028 + signal.volume * 0.04) : 0;
    core.scale.setScalar(1 + breath * 0.018 + energy * 0.057 + voicePulse);
    innerGlow.scale.setScalar(1 + breath * 0.035 + energy * 0.11 + voicePulse * 1.7);
    shell.scale.setScalar(1.015 + energy * 0.072 + breath * 0.018);
    coreMaterial.uniforms.uTime.value = time;
    coreMaterial.uniforms.uEnergy.value = energy;
    innerGlowMaterial.opacity = 0.065 + energy * 0.11 + voicePulse;
    shellMaterial.opacity = 0.045 + energy * 0.085;

    coreGroup.rotation.set(Math.sin(time * 0.33) * 0.045, time * 0.09, 0);
    renderer.render(scene, camera);
  };

  const stop = () => {
    running = false;
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
  };
  const animate = (timestamp) => {
    if (!running) return;
    render(timestamp);
    frame = requestAnimationFrame(animate);
  };
  const start = () => {
    if (running || reducedMotion || document.hidden) return;
    running = true;
    lastFrame = performance.now();
    frame = requestAnimationFrame(animate);
  };
  const drawStatic = () => render(performance.now());
  const onVisibility = () => (document.hidden ? stop() : reducedMotion ? drawStatic() : start());
  const onMotion = (event) => {
    reducedMotion = event.matches;
    stage.dataset.motion = reducedMotion ? 'reduced' : 'full';
    if (reducedMotion) {
      stop();
      drawStatic();
    } else {
      start();
    }
  };
  const resizeObserver = window.ResizeObserver ? new ResizeObserver(() => {
    resize();
    if (reducedMotion) drawStatic();
  }) : null;

  resizeObserver?.observe(stage);
  window.addEventListener('resize', resize, { passive: true });
  document.addEventListener('visibilitychange', onVisibility);
  if (motionQuery?.addEventListener) motionQuery.addEventListener('change', onMotion);
  else motionQuery?.addListener?.(onMotion);
  resize();
  stage.dataset.motion = reducedMotion ? 'reduced' : 'full';
  drawStatic();
  start();

  return {
    setSignal(nextSignal) {
      signal = toSignal(nextSignal.state, nextSignal.volume);
      stage.dataset.orbState = signal.state;
      if (reducedMotion) drawStatic();
    },
    destroy() {
      stop();
      resizeObserver?.disconnect();
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibility);
      if (motionQuery?.removeEventListener) motionQuery.removeEventListener('change', onMotion);
      else motionQuery?.removeListener?.(onMotion);
      core.geometry.dispose();
      coreMaterial.dispose();
      innerGlow.geometry.dispose();
      innerGlowMaterial.dispose();
      shell.geometry.dispose();
      shellMaterial.dispose();
      renderer.dispose();
      renderer.forceContextLoss?.();
    },
  };
}

function LivingOrb() {
  const canvasRef = useRef(null);
  const stageRef = useRef(null);
  const controllerRef = useRef(null);
  const [signal, setSignal] = useState(() => latestSignal);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const stage = stageRef.current;
    if (!canvas || !stage) return undefined;
    controllerRef.current = createLivingOrb(canvas, stage, () => setFallback(true));
    controllerRef.current.setSignal(latestSignal);
    return () => {
      controllerRef.current?.destroy();
      controllerRef.current = null;
    };
  }, []);

  useEffect(() => {
    controllerRef.current?.setSignal(signal);
  }, [signal]);

  useEffect(() => {
    const sync = () => setSignal(latestSignal);
    window.addEventListener('kreyola-orb-update', sync);
    sync();
    return () => window.removeEventListener('kreyola-orb-update', sync);
  }, []);

  return (
    <main
      ref={stageRef}
      className={`orb-stage${fallback ? ' orb-stage--fallback' : ''}`}
      data-orb-state={signal.state}
      role="img"
      aria-label="Asistan vwa KREYOLA"
    >
      <span className="orb-fallback" aria-hidden="true" />
      <canvas ref={canvasRef} aria-hidden="true" />
    </main>
  );
}

createRoot(document.getElementById('root')).render(<LivingOrb />);
