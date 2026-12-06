import * as THREE from 'three';
import './games_map.css';

const CHANNEL_SOURCE = 'kreyola-games-map';
const MAX_PIXEL_RATIO = 2;

const COLORS = {
  bg: 0xf7faff,
  boardTop: 0xffffff,
  boardEdge: 0xdbe5f3,
  boardGrid: 0xeff4fc,
  blue: 0x0047ab,
  blueAccent: 0x1d6fe8,
  blueLight: 0xeaf2ff,
  green: 0x16a34a,
  greenLight: 0xdcfce7,
  red: 0xe11d48,
  lockedSurface: 0xe6edf6,
  lockedEdge: 0xcbd5e1,
  textDark: '#0f1e36',
  textMuted: '#64748b',
};

function emitToFlutter(payload) {
  const json = JSON.stringify({ source: CHANNEL_SOURCE, ...payload });
  try {
    if (window.KreyolaMapBridge && typeof window.KreyolaMapBridge.postMessage === 'function') {
      window.KreyolaMapBridge.postMessage(json);
    }
  } catch (_) {}
  try {
    if (window.parent && window.parent !== window) {
      window.parent.postMessage(json, '*');
    }
  } catch (_) {}
}

function parseInitialPayload() {
  try {
    const hash = window.location.hash || '';
    const match = hash.match(/data=([^&]+)/);
    if (match && match[1]) {
      return JSON.parse(decodeURIComponent(match[1]));
    }
  } catch (_) {}
  return {
    title: 'Chèche mo yo',
    nodes: Array.from({ length: 10 }, (_, idx) => ({
      id: idx + 1,
      label: `Tablo ${idx + 1}`,
      status: idx === 0 ? 'current' : 'locked',
      xp: 20,
    })),
  };
}

function createRoundedRectShape(width, height, radius) {
  const shape = new THREE.Shape();
  const x = -width / 2;
  const y = -height / 2;
  const r = Math.min(radius, width / 2, height / 2);
  shape.moveTo(x + r, y);
  shape.lineTo(x + width - r, y);
  shape.quadraticCurveTo(x + width, y, x + width, y + r);
  shape.lineTo(x + width, y + height - r);
  shape.quadraticCurveTo(x + width, y + height, x + width - r, y + height);
  shape.lineTo(x + r, y + height);
  shape.quadraticCurveTo(x, y + height, x, y + height - r);
  shape.lineTo(x, y + r);
  shape.quadraticCurveTo(x, y, x + r, y);
  return shape;
}

function createGridTexture() {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, size, size);

  ctx.strokeStyle = '#eef3fb';
  ctx.lineWidth = 2;
  const step = 32;
  for (let i = 0; i <= size; i += step) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, size);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(size, i);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createNodeCapTexture(number, status) {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  const isCompleted = status === 'completed';
  const isCurrent = status === 'current';
  const isLocked = status === 'locked';

  ctx.fillStyle = isCompleted
    ? '#16a34a'
    : isCurrent
      ? '#0047ab'
      : isLocked
        ? '#e2e8f0'
        : '#eaf2ff';
  ctx.fillRect(0, 0, size, size);

  // Subtle inner ring for crisp tabletop feel
  ctx.beginPath();
  ctx.arc(size / 2, size / 2, size * 0.42, 0, Math.PI * 2);
  ctx.strokeStyle = isCompleted
    ? 'rgba(255,255,255,0.35)'
    : isCurrent
      ? 'rgba(255,255,255,0.35)'
      : isLocked
        ? 'rgba(148,163,184,0.35)'
        : 'rgba(0,71,171,0.28)';
  ctx.lineWidth = 8;
  ctx.stroke();

  // Level number
  ctx.fillStyle = isCompleted || isCurrent
    ? '#ffffff'
    : isLocked
      ? '#64748b'
      : '#0047ab';
  ctx.font = '800 108px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(String(number), size / 2, size / 2 + 4);

  // Small lock indicator at bottom for locked nodes
  if (isLocked) {
    ctx.fillStyle = '#94a3b8';
    ctx.beginPath();
    ctx.roundRect(size / 2 - 14, size * 0.75, 28, 20, 5);
    ctx.fill();
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(size / 2, size * 0.75, 8, Math.PI, 0);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function createCheckBadgeTexture() {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(size / 2, size / 2, size * 0.44, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = '#16a34a';
  ctx.lineWidth = 14;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(size * 0.30, size * 0.52);
  ctx.lineTo(size * 0.45, size * 0.67);
  ctx.lineTo(size * 0.72, size * 0.36);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function initGamesMap() {
  const stage = document.getElementById('map-stage');
  const canvas = document.getElementById('map-canvas');
  if (!stage || !canvas) return;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance',
    });
  } catch (err) {
    emitToFlutter({ type: 'error', message: String(err) });
    return;
  }

  renderer.setClearColor(COLORS.bg, 1);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, MAX_PIXEL_RATIO));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(COLORS.bg);
  scene.fog = new THREE.Fog(COLORS.bg, 18, 38);

  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 80);

  // Clean studio lighting matching Kreyola's crisp light theme
  const hemiLight = new THREE.HemisphereLight(0xffffff, 0xd8e4f5, 1.35);
  scene.add(hemiLight);

  const dirLight = new THREE.DirectionalLight(0xffffff, 1.15);
  dirLight.position.set(5.5, 11, 6.5);
  dirLight.castShadow = true;
  dirLight.shadow.mapSize.set(1024, 1024);
  dirLight.shadow.camera.near = 1;
  dirLight.shadow.camera.far = 36;
  const d = 12;
  dirLight.shadow.camera.left = -d;
  dirLight.shadow.camera.right = d;
  dirLight.shadow.camera.top = d;
  dirLight.shadow.camera.bottom = -d;
  dirLight.shadow.bias = -0.0005;
  scene.add(dirLight);

  const fillLight = new THREE.DirectionalLight(0xeaf2ff, 0.45);
  fillLight.position.set(-6, 5, -5);
  scene.add(fillLight);

  const worldGroup = new THREE.Group();
  scene.add(worldGroup);

  const gridTexture = createGridTexture();
  const checkTexture = createCheckBadgeTexture();

  let nodeEntries = [];
  let minScrollZ = 0;
  let maxScrollZ = 0;
  let targetCamZ = 0;
  let currentCamZ = 0;
  let targetTiltX = 0;
  let currentTiltX = 0;

  const raycaster = new THREE.Raycaster();
  const pointerNdc = new THREE.Vector2();

  const motionQuery = typeof window.matchMedia === 'function'
    ? window.matchMedia('(prefers-reduced-motion: reduce)')
    : null;
  let reducedMotion = motionQuery?.matches ?? false;

  function disposeGroup(group) {
    while (group.children.length > 0) {
      const child = group.children[0];
      group.remove(child);
      child.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose();
        const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
        for (const m of mats) {
          if (!m) continue;
          if (m.map && m.map !== gridTexture && m.map !== checkTexture) {
            m.map.dispose();
          }
          m.dispose();
        }
      });
    }
  }

  function buildBoard(payload) {
    disposeGroup(worldGroup);
    nodeEntries = [];

    const nodes = Array.isArray(payload?.nodes) && payload.nodes.length > 0
      ? payload.nodes
      : parseInitialPayload().nodes;

    const stepZ = 2.45;
    const totalLength = Math.max(6.5, (nodes.length - 1) * stepZ + 4.4);
    const boardWidth = 6.6;
    const startZ = (nodes.length - 1) * stepZ * 0.5;

    // 1. Clean beveled 3D tabletop board base
    const slabShape = createRoundedRectShape(boardWidth, totalLength, 0.65);
    const slabGeom = new THREE.ExtrudeGeometry(slabShape, {
      depth: 0.34,
      bevelEnabled: true,
      bevelThickness: 0.08,
      bevelSize: 0.08,
      bevelSegments: 3,
    });
    slabGeom.rotateX(Math.PI / 2);

    const slabMat = new THREE.MeshStandardMaterial({
      color: COLORS.boardEdge,
      roughness: 0.55,
      metalness: 0.04,
    });
    const slabMesh = new THREE.Mesh(slabGeom, slabMat);
    slabMesh.position.y = -0.02;
    slabMesh.receiveShadow = true;
    worldGroup.add(slabMesh);

    // Top surface with subtle geometric grid
    gridTexture.repeat.set(boardWidth * 0.55, totalLength * 0.55);
    const topShape = createRoundedRectShape(boardWidth - 0.16, totalLength - 0.16, 0.55);
    const topGeom = new THREE.ShapeGeometry(topShape);
    topGeom.rotateX(-Math.PI / 2);
    const topMat = new THREE.MeshStandardMaterial({
      color: COLORS.boardTop,
      map: gridTexture,
      roughness: 0.72,
      metalness: 0.02,
    });
    const topMesh = new THREE.Mesh(topGeom, topMat);
    topMesh.position.y = 0.07;
    topMesh.receiveShadow = true;
    worldGroup.add(topMesh);

    // Subtle Kreyola blue trim bar at start & finish of board
    const trimGeom = new THREE.BoxGeometry(boardWidth - 1.2, 0.04, 0.09);
    const trimMat = new THREE.MeshStandardMaterial({
      color: COLORS.blue,
      roughness: 0.4,
    });
    const startTrim = new THREE.Mesh(trimGeom, trimMat);
    startTrim.position.set(0, 0.085, startZ + 1.55);
    worldGroup.add(startTrim);

    // 2. Compute S-curve coordinates for each level node
    const points = nodes.map((node, index) => {
      const z = startZ - index * stepZ;
      const x = Math.sin(index * 0.92) * 1.48;
      return new THREE.Vector3(x, 0.11, z);
    });

    // 3. Connecting 3D path segments (colored by progression)
    if (points.length >= 2) {
      const fullCurve = new THREE.CatmullRomCurve3(points, false, 'catmullrom', 0.45);
      const samples = fullCurve.getPoints(Math.max(40, nodes.length * 16));

      let activeIndex = nodes.findIndex((n) => n.status === 'current');
      if (activeIndex < 0) {
        activeIndex = nodes.reduce((acc, n, i) => (n.status !== 'locked' ? i : acc), 0);
      }

      const splitRatio = nodes.length > 1 ? activeIndex / (nodes.length - 1) : 1;
      const splitSample = Math.round((samples.length - 1) * splitRatio);

      if (splitSample >= 1) {
        const doneCurve = new THREE.CatmullRomCurve3(samples.slice(0, splitSample + 1));
        const doneGeom = new THREE.TubeGeometry(doneCurve, Math.max(16, splitSample * 2), 0.11, 12, false);
        const doneMat = new THREE.MeshStandardMaterial({
          color: COLORS.blue,
          roughness: 0.35,
          metalness: 0.08,
        });
        const doneTube = new THREE.Mesh(doneGeom, doneMat);
        doneTube.castShadow = true;
        doneTube.receiveShadow = true;
        worldGroup.add(doneTube);
      }

      if (splitSample < samples.length - 1) {
        const todoCurve = new THREE.CatmullRomCurve3(samples.slice(splitSample));
        const todoGeom = new THREE.TubeGeometry(
          todoCurve,
          Math.max(16, (samples.length - splitSample) * 2),
          0.095,
          10,
          false,
        );
        const todoMat = new THREE.MeshStandardMaterial({
          color: COLORS.lockedEdge,
          roughness: 0.65,
          metalness: 0.03,
        });
        const todoTube = new THREE.Mesh(todoGeom, todoMat);
        todoTube.receiveShadow = true;
        worldGroup.add(todoTube);
      }
    }

    // 4. Create 3D pedestals for every level
    let focusZ = startZ;
    nodes.forEach((node, index) => {
      const pos = points[index];
      const status = node.status || 'locked';
      const isCompleted = status === 'completed';
      const isCurrent = status === 'current';
      const isLocked = status === 'locked';

      if (isCurrent) {
        focusZ = pos.z;
      }

      const nodeGroup = new THREE.Group();
      nodeGroup.position.set(pos.x, 0.08, pos.z);
      worldGroup.add(nodeGroup);

      const height = isCurrent ? 0.34 : isCompleted ? 0.24 : 0.18;
      const radius = isCurrent ? 0.64 : 0.56;

      // Pedestal body
      const bodyGeom = new THREE.CylinderGeometry(radius, radius * 1.07, height, 36);
      const bodyMat = new THREE.MeshStandardMaterial({
        color: isCompleted
          ? COLORS.green
          : isCurrent
            ? COLORS.blue
            : isLocked
              ? COLORS.lockedEdge
              : COLORS.blueAccent,
        roughness: isLocked ? 0.68 : 0.32,
        metalness: isLocked ? 0.02 : 0.12,
      });
      const bodyMesh = new THREE.Mesh(bodyGeom, bodyMat);
      bodyMesh.position.y = height / 2;
      bodyMesh.castShadow = true;
      bodyMesh.receiveShadow = true;
      nodeGroup.add(bodyMesh);

      // Top face with level number
      const capTex = createNodeCapTexture(node.id ?? index + 1, status);
      const capGeom = new THREE.CylinderGeometry(radius * 0.90, radius * 0.90, 0.03, 36);
      const capMat = new THREE.MeshStandardMaterial({
        map: capTex,
        roughness: 0.4,
        metalness: 0.04,
      });
      const capMesh = new THREE.Mesh(capGeom, capMat);
      capMesh.position.y = height + 0.015;
      capMesh.rotation.y = -Math.PI / 2;
      capMesh.receiveShadow = true;
      nodeGroup.add(capMesh);

      // Invisible enlarged hit cylinder for effortless finger tapping
      const hitGeom = new THREE.CylinderGeometry(0.84, 0.84, 0.9, 16);
      const hitMat = new THREE.MeshBasicMaterial({ visible: false });
      const hitMesh = new THREE.Mesh(hitGeom, hitMat);
      hitMesh.position.y = 0.45;
      hitMesh.userData = { nodeIndex: index };
      nodeGroup.add(hitMesh);

      let pulseRing = null;
      let beacon = null;

      if (isCurrent) {
        // Soft pulsing ring around active board
        const ringGeom = new THREE.RingGeometry(0.74, 0.90, 40);
        ringGeom.rotateX(-Math.PI / 2);
        const ringMat = new THREE.MeshBasicMaterial({
          color: COLORS.blueAccent,
          transparent: true,
          opacity: 0.42,
          side: THREE.DoubleSide,
        });
        pulseRing = new THREE.Mesh(ringGeom, ringMat);
        pulseRing.position.y = 0.02;
        nodeGroup.add(pulseRing);

        // Clean Kreyola-red floating beacon diamond above active pedestal
        const beaconGroup = new THREE.Group();
        const diamondGeom = new THREE.OctahedronGeometry(0.18, 0);
        const diamondMat = new THREE.MeshStandardMaterial({
          color: COLORS.red,
          roughness: 0.25,
          metalness: 0.15,
          emissive: COLORS.red,
          emissiveIntensity: 0.18,
        });
        const diamond = new THREE.Mesh(diamondGeom, diamondMat);
        diamond.scale.set(1, 1.32, 1);
        diamond.castShadow = true;
        beaconGroup.add(diamond);
        beaconGroup.position.y = height + 0.62;
        nodeGroup.add(beaconGroup);
        beacon = beaconGroup;
      } else if (isCompleted) {
        // Floating green check badge on corner
        const badgeGeom = new THREE.CylinderGeometry(0.18, 0.18, 0.04, 24);
        const badgeMat = new THREE.MeshStandardMaterial({
          map: checkTexture,
          roughness: 0.3,
        });
        const badge = new THREE.Mesh(badgeGeom, badgeMat);
        badge.position.set(0.42, height + 0.12, -0.34);
        badge.rotation.x = 0.35;
        badge.rotation.y = -Math.PI / 2;
        nodeGroup.add(badge);
      }

      nodeEntries.push({
        node,
        group: nodeGroup,
        hitMesh,
        pulseRing,
        beacon,
        baseY: 0.08,
        beaconBaseY: height + 0.62,
        pressOffset: 0,
        shakeTime: 0,
      });
    });

    // Camera scroll bounds along Z
    minScrollZ = -startZ - 0.5;
    maxScrollZ = startZ + 0.8;
    targetCamZ = THREE.MathUtils.clamp(focusZ, minScrollZ, maxScrollZ);
    currentCamZ = targetCamZ;
  }

  // Initial board
  buildBoard(parseInitialPayload());

  // Camera setup & resize
  function updateCameraPosition() {
    camera.position.set(currentTiltX, 6.9, currentCamZ + 6.4);
    camera.lookAt(currentTiltX * 0.3, 0.1, currentCamZ - 0.5);
  }

  function resize() {
    const rect = stage.getBoundingClientRect();
    const w = Math.max(1, rect.width);
    const h = Math.max(1, rect.height);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // Slightly widen FOV on narrow portrait screens so the full board width stays framed
    camera.fov = w < h ? 44 : 36;
    camera.updateProjectionMatrix();
    updateCameraPosition();
  }

  // Pointer drag & raycast tap handling
  let pointerDown = false;
  let downX = 0;
  let downY = 0;
  let lastY = 0;
  let lastX = 0;
  let movedDistance = 0;

  canvas.addEventListener('pointerdown', (e) => {
    pointerDown = true;
    downX = e.clientX;
    downY = e.clientY;
    lastX = e.clientX;
    lastY = e.clientY;
    movedDistance = 0;
    canvas.classList.add('is-dragging');
    canvas.setPointerCapture?.(e.pointerId);
  });

  canvas.addEventListener('pointermove', (e) => {
    if (!pointerDown) return;
    const dx = e.clientX - lastX;
    const dy = e.clientY - lastY;
    movedDistance += Math.hypot(dx, dy);
    lastX = e.clientX;
    lastY = e.clientY;

    const rect = canvas.getBoundingClientRect();
    const scaleZ = 11.5 / Math.max(240, rect.height);
    targetCamZ = THREE.MathUtils.clamp(targetCamZ - dy * scaleZ, minScrollZ, maxScrollZ);
    targetTiltX = THREE.MathUtils.clamp(targetTiltX - dx * 0.008, -1.1, 1.1);
  });

  function handleTap(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointerNdc, camera);

    const hitTargets = nodeEntries.map((entry) => entry.hitMesh);
    const hits = raycaster.intersectObjects(hitTargets, false);
    if (hits.length === 0) return;

    const idx = hits[0].object.userData.nodeIndex;
    const entry = nodeEntries[idx];
    if (!entry) return;

    if (entry.node.status === 'locked') {
      entry.shakeTime = 0.36;
      emitToFlutter({ type: 'locked', id: entry.node.id, label: entry.node.label });
    } else {
      entry.pressOffset = -0.11;
      targetCamZ = THREE.MathUtils.clamp(entry.group.position.z, minScrollZ, maxScrollZ);
      emitToFlutter({ type: 'select', id: entry.node.id, label: entry.node.label });
    }
  }

  canvas.addEventListener('pointerup', (e) => {
    if (!pointerDown) return;
    pointerDown = false;
    canvas.classList.remove('is-dragging');
    if (movedDistance < 10) {
      handleTap(e.clientX, e.clientY);
    }
  });

  canvas.addEventListener('pointercancel', () => {
    pointerDown = false;
    canvas.classList.remove('is-dragging');
  });

  canvas.addEventListener(
    'wheel',
    (e) => {
      e.preventDefault();
      targetCamZ = THREE.MathUtils.clamp(targetCamZ + e.deltaY * 0.012, minScrollZ, maxScrollZ);
    },
    { passive: false },
  );

  // Animation loop
  let lastTime = performance.now();
  let rafId = 0;

  function renderFrame(now) {
    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;
    const t = now / 1000;

    // Smooth camera glide + gentle return to center X
    const damp = 1 - Math.exp(-dt * 9);
    currentCamZ += (targetCamZ - currentCamZ) * damp;
    if (!pointerDown) {
      targetTiltX *= Math.exp(-dt * 4);
    }
    currentTiltX += (targetTiltX - currentTiltX) * damp;
    updateCameraPosition();

    for (const entry of nodeEntries) {
      entry.pressOffset *= Math.exp(-dt * 14);
      let shakeX = 0;
      if (entry.shakeTime > 0) {
        entry.shakeTime = Math.max(0, entry.shakeTime - dt);
        shakeX = Math.sin(entry.shakeTime * 55) * 0.08 * (entry.shakeTime / 0.36);
      }

      const isCurrent = entry.node.status === 'current';
      const hoverY = !reducedMotion && isCurrent ? Math.sin(t * 2.6) * 0.035 : 0;
      entry.group.position.y = entry.baseY + hoverY + entry.pressOffset;
      entry.group.position.x = entry.group.position.x + (shakeX - (entry.lastShakeX || 0));
      entry.lastShakeX = shakeX;

      if (entry.pulseRing) {
        const pulse = reducedMotion ? 0.5 : 0.5 + 0.5 * Math.sin(t * 3.1);
        entry.pulseRing.scale.setScalar(0.95 + pulse * 0.24);
        entry.pulseRing.material.opacity = 0.45 - pulse * 0.24;
      }

      if (entry.beacon && !reducedMotion) {
        entry.beacon.rotation.y = t * 1.4;
        entry.beacon.position.y = entry.beaconBaseY + Math.sin(t * 3.0) * 0.06;
      }
    }

    renderer.render(scene, camera);
    if (!reducedMotion && !document.hidden) {
      rafId = requestAnimationFrame(renderFrame);
    }
  }

  function startLoop() {
    if (rafId) cancelAnimationFrame(rafId);
    lastTime = performance.now();
    rafId = requestAnimationFrame(renderFrame);
  }

  const resizeObserver = window.ResizeObserver ? new ResizeObserver(resize) : null;
  resizeObserver?.observe(stage);
  window.addEventListener('resize', resize, { passive: true });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = 0;
    } else {
      startLoop();
    }
  });
  motionQuery?.addEventListener?.('change', (e) => {
    reducedMotion = e.matches;
    startLoop();
  });

  // Expose Flutter -> Three.js bridge
  function applyIncomingData(raw) {
    let data = raw;
    if (typeof data === 'string') {
      try {
        data = JSON.parse(data);
      } catch (_) {
        return;
      }
    }
    if (!data || !Array.isArray(data.nodes)) return;
    buildBoard(data);
    renderFrame(performance.now());
  }

  window.setKreyolaMapData = applyIncomingData;
  window.addEventListener('message', (event) => {
    let data = event.data;
    if (typeof data === 'string') {
      try {
        data = JSON.parse(data);
      } catch (_) {
        return;
      }
    }
    if (data?.type === 'kreyola-map-data') {
      applyIncomingData(data);
    }
  });

  resize();
  startLoop();
  emitToFlutter({ type: 'ready' });
}

initGamesMap();
