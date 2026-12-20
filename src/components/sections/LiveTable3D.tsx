import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { ArrowUpRight, DoorOpen, Footprints, Minus, Plus, RotateCcw, Sun, Sunset } from 'lucide-react';
import { SITE_CONFIG } from '../../data/siteConfig';
import type { TableItem, TableStatus } from './SeatingSection';

type AreaFilter = 'all' | 'main' | 'sofa' | 'lesehan' | 'outdoor';

export interface LiveTable3DProps {
  tables: TableItem[];
  selectedId: string;
  onSelectTable: (id: string) => void;
  activeArea: AreaFilter;
  hasLiveStatus?: boolean;
  onFallbackToGrid: () => void;
}

interface TableLayoutSpec {
  id: string;
  shortLabel: string;
  x: number;
  z: number;
  kind: 'main' | 'lesehan' | 'sofa' | 'semi' | 'front' | 'sidewalk';
}

const TABLE_LAYOUT: TableLayoutSpec[] = [
  // Indoor Kiri — Meja Utama (belakang ke depan seperti denah asli)
  { id: 'main-4', shortLabel: 'Meja 04', x: -4.8, z: -5.4, kind: 'main' },
  { id: 'main-3', shortLabel: 'Meja 03', x: -4.8, z: -3.5, kind: 'main' },
  { id: 'main-2', shortLabel: 'Meja 02', x: -4.8, z: -1.6, kind: 'main' },
  { id: 'main-1', shortLabel: 'Meja 01', x: -4.8, z: 0.2, kind: 'main' },

  // Indoor Kanan Belakang — Area Lesehan (panggung elevated)
  { id: 'lesehan-1', shortLabel: 'Lesehan 1', x: 2.7, z: -5.4, kind: 'lesehan' },
  { id: 'lesehan-2', shortLabel: 'Lesehan 2', x: 5.5, z: -5.4, kind: 'lesehan' },
  { id: 'lesehan-3', shortLabel: 'Lesehan 3', x: 5.5, z: -3.7, kind: 'lesehan' },

  // Indoor Kanan Tengah — Sofa L Electric Blue
  { id: 'sofa-1', shortLabel: 'Sofa L-1', x: 2.9, z: -1.1, kind: 'sofa' },
  { id: 'sofa-2', shortLabel: 'Sofa L-2', x: 5.1, z: -1.1, kind: 'sofa' },
  { id: 'sofa-3', shortLabel: 'Sofa L-3', x: 5.7, z: 0.3, kind: 'sofa' },

  // Outdoor — Semi-Outdoor (2), Outdoor Depan (2), Trotoar (3)
  { id: 'outdoor-1', shortLabel: 'Semi 01', x: -4.4, z: 2.65, kind: 'semi' },
  { id: 'outdoor-2', shortLabel: 'Semi 02', x: -0.7, z: 2.65, kind: 'semi' },
  { id: 'outdoor-3', shortLabel: 'Depan 01', x: -4.1, z: 5.1, kind: 'front' },
  { id: 'outdoor-4', shortLabel: 'Depan 02', x: -0.5, z: 5.1, kind: 'front' },
  { id: 'outdoor-5', shortLabel: 'Trotoar 01', x: -5.2, z: 7.15, kind: 'sidewalk' },
  { id: 'outdoor-6', shortLabel: 'Trotoar 02', x: -0.8, z: 7.15, kind: 'sidewalk' },
  { id: 'outdoor-7', shortLabel: 'Trotoar 03', x: 4.3, z: 7.15, kind: 'sidewalk' },
];

const CAMERA_PRESETS: Record<AreaFilter | 'entrance', { pos: [number, number, number]; target: [number, number, number] }> = {
  all: { pos: [0, 12.6, 15.8], target: [0, 0.2, 0.6] },
  main: { pos: [-7.2, 8.2, 5.2], target: [-4.6, 0.4, -2.5] },
  sofa: { pos: [5.5, 7.6, 6.2], target: [4.6, 0.5, -0.8] },
  lesehan: { pos: [4.6, 8.0, 2.2], target: [4.3, 0.4, -4.8] },
  outdoor: { pos: [-0.8, 8.6, 13.8], target: [-1.0, 0.3, 5.1] },
  entrance: { pos: [-0.4, 2.1, 10.6], target: [-0.4, 1.0, -2.2] },
};

function isWebGLAvailable(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl2') || canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

interface ProjectedPin {
  id: string;
  shortLabel: string;
  status: TableStatus;
  x: number;
  y: number;
  visible: boolean;
}

export default function LiveTable3D({
  tables,
  selectedId,
  onSelectTable,
  activeArea,
  hasLiveStatus = false,
  onFallbackToGrid,
}: LiveTable3DProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [webglError, setWebglError] = useState<string | null>(() =>
    typeof window !== 'undefined' && !isWebGLAvailable()
      ? 'Tampilan denah 3D belum bisa dimuat di perangkat atau browser ini.'
      : null,
  );
  const [guestMode, setGuestMode] = useState(false);
  const [doorOpen, setDoorOpen] = useState(false);
  const [brightMode, setBrightMode] = useState(true);
  const [pins, setPins] = useState<ProjectedPin[]>([]);

  const selectedIdRef = useRef(selectedId);
  const tablesRef = useRef(tables);
  const onSelectRef = useRef(onSelectTable);
  const guestModeRef = useRef(guestMode);
  const doorOpenRef = useRef(doorOpen);
  const brightModeRef = useRef(brightMode);

  useEffect(() => {
    selectedIdRef.current = selectedId;
    tablesRef.current = tables;
    onSelectRef.current = onSelectTable;
    guestModeRef.current = guestMode;
    doorOpenRef.current = doorOpen;
    brightModeRef.current = brightMode;
  }, [selectedId, tables, onSelectTable, guestMode, doorOpen, brightMode]);

  const cameraGoalRef = useRef<{ pos: THREE.Vector3; target: THREE.Vector3 } | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);

  const statusCounts = useMemo(() => {
    let available = 0;
    let occupied = 0;
    let reserved = 0;
    for (const t of tables) {
      if (t.status === 'occupied') occupied += 1;
      else if (t.status === 'reserved') reserved += 1;
      else available += 1;
    }
    return { available, occupied, reserved };
  }, [tables]);

  // Smooth camera transition when activeArea filter changes
  useEffect(() => {
    if (guestModeRef.current) return;
    const preset = CAMERA_PRESETS[activeArea] ?? CAMERA_PRESETS.all;
    cameraGoalRef.current = {
      pos: new THREE.Vector3(...preset.pos),
      target: new THREE.Vector3(...preset.target),
    };
  }, [activeArea]);

  const moveToPreset = (key: AreaFilter | 'entrance') => {
    setGuestMode(false);
    const preset = CAMERA_PRESETS[key];
    cameraGoalRef.current = {
      pos: new THREE.Vector3(...preset.pos),
      target: new THREE.Vector3(...preset.target),
    };
  };

  const handleZoom = (factor: number) => {
    const camera = cameraRef.current;
    const controls = controlsRef.current;
    if (!camera || !controls) return;
    cameraGoalRef.current = null;
    const offset = camera.position.clone().sub(controls.target);
    const nextLength = Math.max(4.5, Math.min(24, offset.length() * factor));
    offset.setLength(nextLength);
    camera.position.copy(controls.target).add(offset);
    controls.update();
  };

  useEffect(() => {
    if (webglError) return;
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
    } catch {
      setWebglError('Gagal menginisialisasi renderer 3D di perangkat ini.');
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(container.clientWidth || 720, container.clientHeight || 500);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.06;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#FFFFFF');

    const camera = new THREE.PerspectiveCamera(
      40,
      (container.clientWidth || 720) / (container.clientHeight || 500),
      0.1,
      100,
    );
    camera.position.set(...CAMERA_PRESETS.all.pos);
    cameraRef.current = camera;

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(...CAMERA_PRESETS.all.target);
    controls.enableDamping = true;
    controls.dampingFactor = 0.07;
    controls.minDistance = 4.5;
    controls.maxDistance = 24;
    controls.maxPolarAngle = Math.PI / 2.18;
    controls.update();
    controlsRef.current = controls;

    // Cancel camera lerp when user manually drags
    const onControlStart = () => {
      cameraGoalRef.current = null;
    };
    controls.addEventListener('start', onControlStart);

    // Lighting (daylight crisp white vs warm afternoon)
    const hemiLight = new THREE.HemisphereLight('#FFFFFF', '#E2E8F0', 1.15);
    scene.add(hemiLight);

    const dirLight = new THREE.DirectionalLight('#FFFFFF', 1.15);
    dirLight.position.set(8, 16, 10);
    dirLight.castShadow = true;
    dirLight.shadow.mapSize.set(1024, 1024);
    dirLight.shadow.camera.near = 1;
    dirLight.shadow.camera.far = 40;
    dirLight.shadow.camera.left = -12;
    dirLight.shadow.camera.right = 12;
    dirLight.shadow.camera.top = 12;
    dirLight.shadow.camera.bottom = -12;
    dirLight.shadow.bias = -0.0005;
    scene.add(dirLight);

    const fillLight = new THREE.DirectionalLight('#DBEAFE', 0.45);
    fillLight.position.set(-10, 10, -8);
    scene.add(fillLight);

    // Track geometries & materials for clean disposal
    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];

    const makeBox = (
      w: number,
      h: number,
      d: number,
      color: string,
      opts?: { roughness?: number; metalness?: number; opacity?: number; transparent?: boolean },
    ) => {
      const geo = new THREE.BoxGeometry(w, h, d);
      const mat = new THREE.MeshStandardMaterial({
        color,
        roughness: opts?.roughness ?? 0.72,
        metalness: opts?.metalness ?? 0.05,
        opacity: opts?.opacity ?? 1,
        transparent: opts?.transparent ?? false,
      });
      geometries.push(geo);
      materials.push(mat);
      const mesh = new THREE.Mesh(geo, mat);
      mesh.castShadow = !(opts?.transparent);
      mesh.receiveShadow = true;
      return mesh;
    };

    const makeCyl = (rt: number, rb: number, h: number, color: string) => {
      const geo = new THREE.CylinderGeometry(rt, rb, h, 14);
      const mat = new THREE.MeshStandardMaterial({ color, roughness: 0.75, metalness: 0.05 });
      geometries.push(geo);
      materials.push(mat);
      const mesh = new THREE.Mesh(geo, mat);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      return mesh;
    };

    const roomGroup = new THREE.Group();
    scene.add(roomGroup);

    // 1. FLOORS (matching exact Digidreams zones)
    // Indoor + Semi-Outdoor tile floor
    const indoorFloor = makeBox(16.0, 0.14, 10.8, '#E5E7EB', { roughness: 0.85 });
    indoorFloor.position.set(0, -0.07, -1.6);
    roomGroup.add(indoorFloor);

    // Subtle tile grid on indoor floor
    const tileGrid = new THREE.GridHelper(16, 16, '#CBD5E1', '#D1D5DB');
    tileGrid.position.set(0, 0.005, -1.6);
    tileGrid.scale.set(1, 1, 10.8 / 16);
    roomGroup.add(tileGrid);

    // Raised Area Lesehan platform (back-right indoor)
    const lesehanDeck = makeBox(6.2, 0.18, 3.6, '#F1F5F9', { roughness: 0.78 });
    lesehanDeck.position.set(4.7, 0.09, -5.0);
    roomGroup.add(lesehanDeck);

    // Wooden deck divider strip between Semi-Outdoor and Outdoor Depan
    const woodStrip = makeBox(16.0, 0.15, 0.45, '#C4A484', { roughness: 0.8 });
    woodStrip.position.set(0, -0.06, 4.02);
    roomGroup.add(woodStrip);

    // Outdoor Depan concrete terrace
    const frontFloor = makeBox(16.0, 0.14, 1.9, '#D6D3D1', { roughness: 0.9 });
    frontFloor.position.set(0, -0.07, 5.15);
    roomGroup.add(frontFloor);

    // Trotoar paving floor
    const sidewalkFloor = makeBox(16.4, 0.14, 2.2, '#CBD5E1', { roughness: 0.92 });
    sidewalkFloor.position.set(0, -0.07, 7.15);
    roomGroup.add(sidewalkFloor);

    // Black & white striped street curb along front edge
    for (let i = 0; i < 16; i += 1) {
      const curb = makeBox(1.0, 0.18, 0.18, i % 2 === 0 ? '#1E293B' : '#F8FAFC', { roughness: 0.8 });
      curb.position.set(-7.5 + i * 1.0, -0.05, 8.28);
      roomGroup.add(curb);
    }

    // 2. DARK NAVY CUTAWAY WALLS (#0A0F1E)
    const wallHeight = 3.1;
    const backWall = makeBox(16.2, wallHeight, 0.22, '#0A0F1E', { roughness: 0.65 });
    backWall.position.set(0, wallHeight / 2, -7.0);
    roomGroup.add(backWall);

    const leftWall = makeBox(0.22, wallHeight, 10.9, '#0A0F1E', { roughness: 0.65 });
    leftWall.position.set(-8.0, wallHeight / 2, -1.6);
    roomGroup.add(leftWall);

    const rightWall = makeBox(0.22, wallHeight, 8.3, '#0A0F1E', { roughness: 0.65 });
    rightWall.position.set(8.0, wallHeight / 2, -2.9);
    roomGroup.add(rightWall);

    // 3 white framed art posters on back-right wall above Lesehan
    [2.1, 3.8, 5.5].forEach((px, idx) => {
      const frame = makeBox(1.05, 1.25, 0.06, '#F8FAFC', { roughness: 0.4 });
      frame.position.set(px, 2.05, -6.86);
      roomGroup.add(frame);
      const art = makeBox(0.84, 1.02, 0.07, idx === 1 ? '#FCA5A5' : '#CBD5E1', { roughness: 0.5 });
      art.position.set(px, 2.05, -6.84);
      roomGroup.add(art);
    });

    // Central structural dark column
    const centerPillar = makeBox(0.75, 3.0, 0.75, '#0F172A', { roughness: 0.6 });
    centerPillar.position.set(0.15, 1.5, -2.5);
    roomGroup.add(centerPillar);

    // 3. ELECTRIC BLUE SOFA L (Right Indoor)
    const sofaBack = makeBox(0.75, 0.85, 3.6, '#1664FE', { roughness: 0.55 });
    sofaBack.position.set(7.45, 0.425, -0.75);
    roomGroup.add(sofaBack);

    const sofaSeatRight = makeBox(0.95, 0.42, 3.6, '#2563EB', { roughness: 0.55 });
    sofaSeatRight.position.set(6.95, 0.21, -0.75);
    roomGroup.add(sofaSeatRight);

    const sofaTopReturn = makeBox(5.2, 0.82, 0.68, '#1664FE', { roughness: 0.55 });
    sofaTopReturn.position.set(4.85, 0.41, -2.45);
    roomGroup.add(sofaTopReturn);

    const sofaSeatTop = makeBox(5.0, 0.42, 0.82, '#2563EB', { roughness: 0.55 });
    sofaSeatTop.position.set(4.85, 0.21, -2.02);
    roomGroup.add(sofaSeatTop);

    // 4. BLACK-FRAMED GLASS PARTITION + ANIMATED SLIDING DOOR
    const addGlassSegment = (x: number, z: number, w: number, rotY = 0) => {
      const grp = new THREE.Group();
      grp.position.set(x, 0, z);
      grp.rotation.y = rotY;
      const glass = makeBox(w, 2.35, 0.05, '#BAE6FD', { opacity: 0.26, transparent: true, roughness: 0.15 });
      glass.position.set(0, 1.2, 0);
      grp.add(glass);

      const topBar = makeBox(w + 0.06, 0.08, 0.09, '#111827');
      topBar.position.set(0, 2.38, 0);
      grp.add(topBar);

      const midBar = makeBox(w + 0.04, 0.05, 0.08, '#111827');
      midBar.position.set(0, 1.05, 0);
      grp.add(midBar);

      const botBar = makeBox(w + 0.06, 0.08, 0.09, '#111827');
      botBar.position.set(0, 0.04, 0);
      grp.add(botBar);

      [-w / 2, w / 2].forEach((px) => {
        const post = makeBox(0.08, 2.4, 0.09, '#111827');
        post.position.set(px, 1.2, 0);
        grp.add(post);
      });
      roomGroup.add(grp);
      return grp;
    };

    // Left fixed glass wall
    addGlassSegment(-4.8, 1.25, 6.2);
    // Right fixed glass wall + corner glass enclosure
    addGlassSegment(2.3, 1.25, 2.8);
    addGlassSegment(3.7, 2.45, 2.4, Math.PI / 2);
    addGlassSegment(5.85, 3.65, 4.3);
    addGlassSegment(8.0, 2.45, 2.4, Math.PI / 2);

    // Animated sliding glass door in center (X: -1.7 to +0.9)
    const slidingDoor = addGlassSegment(-0.4, 1.32, 2.5);
    const doorClosedX = -0.4;
    const doorOpenX = 1.65;

    // 5. POTTED GREEN PLANTS IN SEMI-OUTDOOR
    [
      [-7.2, 2.0],
      [-7.2, 3.4],
      [2.8, 2.1],
      [2.8, 3.4],
    ].forEach(([px, pz]) => {
      const pot = makeCyl(0.24, 0.18, 0.42, '#475569');
      pot.position.set(px, 0.21, pz);
      roomGroup.add(pot);
      const foliage = new THREE.Mesh(
        (() => {
          const g = new THREE.SphereGeometry(0.42, 12, 10);
          geometries.push(g);
          return g;
        })(),
        (() => {
          const m = new THREE.MeshStandardMaterial({ color: '#22C55E', roughness: 0.75 });
          materials.push(m);
          return m;
        })(),
      );
      foliage.position.set(px, 0.72, pz);
      foliage.castShadow = true;
      roomGroup.add(foliage);
    });

    // 6. BUILD ALL 17 INTERACTIVE TABLES
    const clickableMeshes: THREE.Object3D[] = [];
    const tableRingMap = new Map<string, THREE.Mesh>();
    const tableAnchorMap = new Map<string, THREE.Vector3>();

    const addChair = (parent: THREE.Group, x: number, y: number, z: number, color = '#1E293B') => {
      const seat = makeBox(0.44, 0.08, 0.44, color);
      seat.position.set(x, y + 0.42, z);
      parent.add(seat);
      const leg = makeCyl(0.05, 0.05, 0.4, '#334155');
      leg.position.set(x, y + 0.2, z);
      parent.add(leg);
      const back = makeBox(0.42, 0.42, 0.07, color);
      back.position.set(x, y + 0.64, z + (z >= 0 ? 0.19 : -0.19));
      parent.add(back);
    };

    for (const spec of TABLE_LAYOUT) {
      const grp = new THREE.Group();
      const baseY = spec.kind === 'lesehan' ? 0.18 : 0;
      grp.position.set(spec.x, baseY, spec.z);

      let topW = 2.0;
      let topD = 0.95;
      let topH = 0.74;
      let topColor = '#F8FAFC';

      if (spec.kind === 'lesehan') {
        topW = 1.45;
        topD = 0.9;
        topH = 0.36;
        topColor = '#E2E8F0';
      } else if (spec.kind === 'sofa') {
        topW = 1.35;
        topD = 0.85;
        topH = 0.68;
        topColor = '#F8FAFC';
      } else if (spec.kind === 'semi') {
        topW = 1.85;
        topD = 0.95;
        topH = 0.74;
        topColor = '#D6B28D';
      } else if (spec.kind === 'front' || spec.kind === 'sidewalk') {
        topW = 1.7;
        topD = 0.9;
        topH = 0.74;
        topColor = '#1E293B';
      }

      const top = makeBox(topW, 0.08, topD, topColor, { roughness: 0.45 });
      top.position.set(0, topH, 0);
      top.userData.tableId = spec.id;
      grp.add(top);
      clickableMeshes.push(top);

      // Table legs
      [
        [-topW / 2 + 0.14, -topD / 2 + 0.12],
        [topW / 2 - 0.14, -topD / 2 + 0.12],
        [-topW / 2 + 0.14, topD / 2 - 0.12],
        [topW / 2 - 0.14, topD / 2 - 0.12],
      ].forEach(([lx, lz]) => {
        const leg = makeBox(0.07, topH, 0.07, '#334155');
        leg.position.set(lx, topH / 2, lz);
        grp.add(leg);
      });

      // Chairs or floor cushions
      if (spec.kind === 'lesehan') {
        [
          [-0.4, -0.72],
          [0.4, -0.72],
          [-0.4, 0.72],
          [0.4, 0.72],
        ].forEach(([cx, cz]) => {
          const cushion = makeBox(0.46, 0.1, 0.46, '#93C5FD', { roughness: 0.85 });
          cushion.position.set(cx, 0.05, cz);
          grp.add(cushion);
        });
      } else {
        const chairOffsetZ = topD / 2 + 0.34;
        addChair(grp, -0.46, 0, -chairOffsetZ);
        addChair(grp, 0.46, 0, -chairOffsetZ);
        addChair(grp, -0.46, 0, chairOffsetZ);
        addChair(grp, 0.46, 0, chairOffsetZ);
      }

      // Highlight floor ring under table
      const ringGeo = new THREE.RingGeometry(Math.max(topW, topD) * 0.56, Math.max(topW, topD) * 0.66, 32);
      const ringMat = new THREE.MeshBasicMaterial({
        color: '#1664FE',
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0,
      });
      geometries.push(ringGeo);
      materials.push(ringMat);
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.rotation.x = -Math.PI / 2;
      ring.position.set(0, 0.02, 0);
      grp.add(ring);
      tableRingMap.set(spec.id, ring);

      roomGroup.add(grp);
      tableAnchorMap.set(spec.id, new THREE.Vector3(spec.x, baseY + topH + 0.52, spec.z));
    }

    // Raycaster for clicking 3D tables
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let downX = 0;
    let downY = 0;

    const onPointerDown = (e: PointerEvent) => {
      downX = e.clientX;
      downY = e.clientY;
    };

    const onPointerUp = (e: PointerEvent) => {
      if (Math.hypot(e.clientX - downX, e.clientY - downY) > 6) return;
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(clickableMeshes, false);
      if (hits.length > 0) {
        const hitId = hits[0].object.userData.tableId as string | undefined;
        if (hitId) onSelectRef.current(hitId);
      }
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointerup', onPointerUp);

    // Keyboard controls for Mode Tamu (WASD + Space + Shift) & E for Sliding Door
    const pressedKeys = new Set<string>();
    let velocityY = 0;

    const onKeyDown = (e: KeyboardEvent) => {
      const targetTag = (e.target as HTMLElement | null)?.tagName;
      if (targetTag === 'INPUT' || targetTag === 'TEXTAREA') return;

      const code = e.code;
      if (code === 'KeyE') {
        setDoorOpen((prev) => !prev);
        return;
      }
      if (guestModeRef.current && ['KeyW', 'KeyA', 'KeyS', 'KeyD', 'Space', 'ShiftLeft', 'ShiftRight'].includes(code)) {
        if (code === 'Space') {
          e.preventDefault();
          if (camera.position.y <= 1.85) velocityY = 0.14;
        }
        pressedKeys.add(code);
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      pressedKeys.delete(e.code);
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);

    // Responsive resize observer
    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const { width, height } = entry.contentRect;
      if (width < 10 || height < 10) return;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    });
    resizeObserver.observe(container);

    // Animation loop
    let animId = 0;
    let frameCount = 0;
    const tempVec = new THREE.Vector3();
    const forward = new THREE.Vector3();
    const right = new THREE.Vector3();

    const animate = () => {
      animId = window.requestAnimationFrame(animate);
      frameCount += 1;

      // Update lighting theme smoothly
      const isBright = brightModeRef.current;
      scene.background = new THREE.Color(isBright ? '#FFFFFF' : '#F1F5F9');
      hemiLight.intensity = isBright ? 1.15 : 0.72;
      dirLight.intensity = isBright ? 1.15 : 0.9;
      dirLight.color.set(isBright ? '#FFFFFF' : '#FDE68A');

      // Animate sliding glass door
      const targetDoorX = doorOpenRef.current ? doorOpenX : doorClosedX;
      slidingDoor.position.x += (targetDoorX - slidingDoor.position.x) * 0.12;

      // Smooth camera transition to preset
      if (cameraGoalRef.current) {
        camera.position.lerp(cameraGoalRef.current.pos, 0.08);
        controls.target.lerp(cameraGoalRef.current.target, 0.08);
        if (
          camera.position.distanceTo(cameraGoalRef.current.pos) < 0.08 &&
          controls.target.distanceTo(cameraGoalRef.current.target) < 0.08
        ) {
          cameraGoalRef.current = null;
        }
      }

      // Guest Mode WASD walking
      if (guestModeRef.current) {
        const speed = pressedKeys.has('ShiftLeft') || pressedKeys.has('ShiftRight') ? 0.16 : 0.09;
        camera.getWorldDirection(forward);
        forward.y = 0;
        forward.normalize();
        right.crossVectors(forward, camera.up).normalize();

        const move = new THREE.Vector3();
        if (pressedKeys.has('KeyW')) move.addScaledVector(forward, speed);
        if (pressedKeys.has('KeyS')) move.addScaledVector(forward, -speed);
        if (pressedKeys.has('KeyD')) move.addScaledVector(right, speed);
        if (pressedKeys.has('KeyA')) move.addScaledVector(right, -speed);

        if (move.lengthSq() > 0) {
          camera.position.add(move);
          controls.target.add(move);
          camera.position.x = Math.max(-7.5, Math.min(7.5, camera.position.x));
          camera.position.z = Math.max(-6.4, Math.min(11.5, camera.position.z));
        }

        if (velocityY !== 0 || camera.position.y > 1.75) {
          camera.position.y += velocityY;
          velocityY -= 0.012;
          if (camera.position.y <= 1.75) {
            camera.position.y = 1.75;
            velocityY = 0;
          }
        }
      }

      // Highlight selected table ring
      const currentSelected = selectedIdRef.current;
      tableRingMap.forEach((ring, id) => {
        const mat = ring.material as THREE.MeshBasicMaterial;
        mat.opacity = id === currentSelected ? 0.85 : 0;
      });

      controls.update();
      renderer.render(scene, camera);

      // Project 3D table labels to 2D overlay every 2 frames for crisp performance
      if (frameCount % 2 === 0) {
        const w = container.clientWidth;
        const h = container.clientHeight;
        const statusById = new Map<string, TableStatus>();
        for (const t of tablesRef.current) statusById.set(t.id, t.status);

        const nextPins: ProjectedPin[] = TABLE_LAYOUT.map((spec) => {
          const anchor = tableAnchorMap.get(spec.id)!;
          tempVec.copy(anchor).project(camera);
          const x = (tempVec.x * 0.5 + 0.5) * w;
          const y = (-tempVec.y * 0.5 + 0.5) * h;
          const visible = tempVec.z < 1 && x > 24 && x < w - 24 && y > 44 && y < h - 48;
          return {
            id: spec.id,
            shortLabel: spec.shortLabel,
            status: statusById.get(spec.id) ?? 'available',
            x,
            y,
            visible,
          };
        });
        setPins(nextPins);
      }
    };

    animate();

    return () => {
      window.cancelAnimationFrame(animId);
      resizeObserver.disconnect();
      controls.removeEventListener('start', onControlStart);
      controls.dispose();
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [webglError]);

  if (webglError) {
    return (
      <div className="flex min-h-[460px] flex-col items-center justify-center bg-slate-50 px-6 py-12 text-center sm:min-h-[520px]">
        <p className="font-display text-2xl font-extrabold uppercase text-slate-900">Denah 3D Belum Tersedia</p>
        <p className="mt-2 max-w-md text-sm text-slate-600">
          {webglError} Kamu bisa tetap memilih 17 meja melalui Grid 2D atau membuka Peta Meja langsung.
        </p>
        <div className="mt-5 flex flex-wrap justify-center gap-2.5">
          <button
            type="button"
            onClick={onFallbackToGrid}
            className="rounded-full bg-obsidian px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-brand"
          >
            Pindah ke Grid 2D
          </button>
          <a
            href={SITE_CONFIG.links.liveTables}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-white px-5 py-2.5 text-xs font-semibold text-slate-700 hover:border-brand hover:text-brand"
          >
            <span>Buka Peta Meja</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-[470px] w-full select-none overflow-hidden bg-white sm:h-[540px]">
      <div ref={containerRef} className="h-full w-full cursor-grab active:cursor-grabbing" />

      {/* Projected HTML Table Pins */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {pins.map((pin) => {
          if (!pin.visible) return null;
          const isSelected = pin.id === selectedId;
          const dotColor =
            pin.status === 'occupied'
              ? 'bg-rose-500'
              : pin.status === 'reserved'
                ? 'bg-amber-400'
                : 'bg-emerald-400';
          return (
            <button
              key={pin.id}
              type="button"
              onClick={() => onSelectTable(pin.id)}
              style={{
                transform: `translate(-50%, -50%) translate(${pin.x}px, ${pin.y}px)`,
              }}
              className={`pointer-events-auto absolute left-0 top-0 inline-flex items-center gap-1.5 rounded-md px-2 py-0.5 text-[10px] font-bold shadow-sm transition-colors ${
                isSelected
                  ? 'z-20 bg-brand text-white ring-2 ring-white'
                  : 'z-10 bg-obsidian/85 text-white hover:bg-brand'
              }`}
            >
              <span className={`h-1.5 w-1.5 rounded-full ${dotColor}`} />
              <span>{pin.shortLabel}</span>
            </button>
          );
        })}
      </div>

      {/* Top Responsive HUD Bar (prevents overlap on narrow mobile screens) */}
      <div className="pointer-events-none absolute inset-x-3 top-3 z-20 flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
        <div
          className={`inline-flex w-fit items-center gap-2 rounded-full border bg-white/95 px-2.5 py-1 text-[10px] font-semibold shadow-sm backdrop-blur-sm sm:px-3 sm:py-1.5 sm:text-[11px] ${
            hasLiveStatus
              ? 'border-emerald-200 text-emerald-700'
              : 'border-brand/20 text-brand'
          }`}
        >
          <span
            className={`h-2 w-2 rounded-full ${
              hasLiveStatus ? 'animate-pulse bg-emerald-500' : 'bg-brand'
            }`}
          />
          <span className="whitespace-nowrap">
            {hasLiveStatus ? `LIVE · ${statusCounts.available} Meja Kosong` : `${tables.length} Meja · 4 Zona`}
          </span>
        </div>

        <div className="pointer-events-auto flex flex-wrap gap-1.5 sm:justify-end">
          <button
            type="button"
            onClick={() => {
              const next = !guestMode;
              setGuestMode(next);
              if (next) {
                cameraGoalRef.current = {
                  pos: new THREE.Vector3(-0.4, 1.75, 6.2),
                  target: new THREE.Vector3(-0.4, 1.35, -1.5),
                };
              } else {
                moveToPreset('all');
              }
            }}
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-semibold shadow-sm transition-colors sm:gap-1.5 sm:px-3 sm:py-1.5 sm:text-[11px] ${
              guestMode
                ? 'bg-brand text-white'
                : 'border border-slate-200 bg-white/95 text-slate-700 hover:border-brand hover:text-brand'
            }`}
          >
            <Footprints className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
            <span>Mode Tamu</span>
          </button>

          <button
            type="button"
            onClick={() => moveToPreset('entrance')}
            className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white/95 px-2.5 py-1 text-[10px] font-semibold text-slate-700 shadow-sm transition-colors hover:border-brand hover:text-brand sm:gap-1.5 sm:px-3 sm:py-1.5 sm:text-[11px]"
          >
            <DoorOpen className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
            <span>Pintu Masuk</span>
          </button>

          <button
            type="button"
            aria-label={brightMode ? 'Ganti ke pencahayaan sore hangat' : 'Ganti ke pencahayaan siang terang'}
            onClick={() => setBrightMode((v) => !v)}
            className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white/95 px-2.5 py-1 text-[10px] font-semibold text-slate-700 shadow-sm transition-colors hover:border-brand hover:text-brand sm:gap-1.5 sm:px-3 sm:py-1.5 sm:text-[11px]"
          >
            {brightMode ? <Sun className="h-3 w-3 text-amber-500 sm:h-3.5 sm:w-3.5" /> : <Sunset className="h-3 w-3 text-orange-500 sm:h-3.5 sm:w-3.5" />}
            <span className="hidden sm:inline">{brightMode ? 'Siang Terang' : 'Sore Hangat'}</span>
          </button>

          <button
            type="button"
            onClick={() => moveToPreset('all')}
            className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white/95 px-2.5 py-1 text-[10px] font-semibold text-slate-700 shadow-sm transition-colors hover:border-brand hover:text-brand sm:gap-1.5 sm:px-3 sm:py-1.5 sm:text-[11px]"
          >
            <RotateCcw className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
            <span>Reset 3D</span>
          </button>
        </div>
      </div>

      {/* Bottom-Center Sliding Door Action Pill */}
      <div className="absolute bottom-12 left-3 z-20 sm:bottom-3 sm:left-1/2 sm:-translate-x-1/2">
        <button
          type="button"
          onClick={() => setDoorOpen((v) => !v)}
          className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-emerald-400/70 bg-obsidian/90 px-2.5 py-1 text-[10px] font-semibold text-white shadow-lg backdrop-blur-sm transition-transform hover:scale-[1.02] sm:gap-2 sm:px-3 sm:py-1.5 sm:text-[11px]"
        >
          <span className="hidden h-5 w-5 items-center justify-center rounded bg-emerald-500/20 text-[10px] font-bold text-emerald-300 sm:inline-flex">
            E
          </span>
          <span>Pintu Geser</span>
          <span className="rounded-full bg-emerald-500 px-2 py-0.5 text-[10px] font-bold text-obsidian">
            {doorOpen ? 'Tutup' : 'Buka'}
          </span>
        </button>
      </div>

      {/* Bottom-Left Status Legend / WASD Hint */}
      <div className="pointer-events-none absolute bottom-3 left-3 z-20 flex flex-wrap items-center gap-2 rounded-full bg-obsidian/85 px-3 py-1 text-[10px] font-medium text-slate-200 backdrop-blur-sm sm:py-1.5">
        {guestMode ? (
          <span>WASD Jalan · SPACE Lompat · SHIFT Lari · E Pintu</span>
        ) : hasLiveStatus ? (
          <>
            <span className="inline-flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              {statusCounts.available} Kosong
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-rose-500" />
              {statusCounts.occupied} Terisi
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
              {statusCounts.reserved} Booked
            </span>
          </>
        ) : (
          <span>Geser untuk putar · Klik meja untuk reservasi</span>
        )}
      </div>

      {/* Bottom-Right Zoom Controls */}
      <div className="absolute bottom-3 right-3 z-20 flex flex-col gap-1.5">
        <button
          type="button"
          aria-label="Perbesar tampilan 3D"
          onClick={() => handleZoom(0.84)}
          className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-white/95 text-slate-700 shadow-sm hover:border-brand hover:text-brand"
        >
          <Plus className="h-4 w-4" />
        </button>
        <button
          type="button"
          aria-label="Perkecil tampilan 3D"
          onClick={() => handleZoom(1.18)}
          className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-white/95 text-slate-700 shadow-sm hover:border-brand hover:text-brand"
        >
          <Minus className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
