import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

export type LiveTableArea = 'main' | 'sofa' | 'lesehan' | 'outdoor';
export type LiveTableStatus = 'available' | 'occupied' | 'reserved';

export interface LiveTableItem {
  id: string;
  number: number;
  area: LiveTableArea;
  areaName: string;
  env: string;
  status: LiveTableStatus;
}

export interface LiveTable3DProps {
  tables: LiveTableItem[];
  selectedId: string;
  onSelectTable: (id: string) => void;
  activeArea: 'all' | LiveTableArea;
  onSwitchToGrid?: () => void;
}

type TablePlacement = { id: string; area: LiveTableArea; position: THREE.Vector3 };
type CameraView = { target: THREE.Vector3; position: THREE.Vector3 };

const BLUE = 0x1664fe;
const NAVY = 0x0a0f1e;
const AREA_VIEWS: Record<LiveTable3DProps['activeArea'], CameraView> = {
  all: { target: new THREE.Vector3(0, 0, 2), position: new THREE.Vector3(0, 18, 29) },
  main: { target: new THREE.Vector3(-4, 0, -2), position: new THREE.Vector3(-1, 10, 13) },
  lesehan: { target: new THREE.Vector3(4, 0.3, -4), position: new THREE.Vector3(6, 9, 8) },
  sofa: { target: new THREE.Vector3(4, 0, 0), position: new THREE.Vector3(8, 9, 11) },
  outdoor: { target: new THREE.Vector3(0, 0, 8), position: new THREE.Vector3(0, 12, 23) },
};

const STATUS_COLORS: Record<LiveTableStatus | 'selected', string> = {
  available: '#16a34a',
  occupied: '#dc2626',
  reserved: '#eab308',
  selected: '#1664fe',
};
const TABLE_LABELS: Record<string, string> = {
  ...Object.fromEntries(Array.from({ length: 4 }, (_, i) => [`main-${i + 1}`, `Meja 0${i + 1}`])),
  ...Object.fromEntries(Array.from({ length: 3 }, (_, i) => [`sofa-${i + 1}`, `Sofa L-${i + 1}`])),
  ...Object.fromEntries(Array.from({ length: 3 }, (_, i) => [`lesehan-${i + 1}`, `Lesehan ${i + 1}`])),
  'outdoor-1': 'Semi 01', 'outdoor-2': 'Semi 02', 'outdoor-3': 'Depan 01', 'outdoor-4': 'Depan 02',
  'outdoor-5': 'Trotoar 01', 'outdoor-6': 'Trotoar 02', 'outdoor-7': 'Trotoar 03',
};

const TABLE_LAYOUT: TablePlacement[] = [
  ...[-5.2, -2.9, -0.6, 1.5].map((z, i) => ({ id: `main-${i + 1}`, area: 'main' as const, position: new THREE.Vector3(-4.4, 0, z) })),
  ...[-5, -2.8, -0.6].map((z, i) => ({ id: `lesehan-${i + 1}`, area: 'lesehan' as const, position: new THREE.Vector3(4, 0.25, z) })),
  ...[-0.2, 1.7, 3.6].map((z, i) => ({ id: `sofa-${i + 1}`, area: 'sofa' as const, position: new THREE.Vector3(3.3, 0, z) })),
  { id: 'outdoor-1', area: 'outdoor', position: new THREE.Vector3(-2.6, 0, 4.9) },
  { id: 'outdoor-2', area: 'outdoor', position: new THREE.Vector3(2.6, 0, 4.9) },
  { id: 'outdoor-3', area: 'outdoor', position: new THREE.Vector3(-2.6, 0, 7.7) },
  { id: 'outdoor-4', area: 'outdoor', position: new THREE.Vector3(2.6, 0, 7.7) },
  { id: 'outdoor-5', area: 'outdoor', position: new THREE.Vector3(-4.7, 0, 11.3) },
  { id: 'outdoor-6', area: 'outdoor', position: new THREE.Vector3(0, 0, 11.3) },
  { id: 'outdoor-7', area: 'outdoor', position: new THREE.Vector3(4.7, 0, 11.3) },
];

const guestKeys = new Set<string>();

function box(
  parent: THREE.Object3D,
  geometry: THREE.BufferGeometry,
  material: THREE.Material,
  position: THREE.Vector3 | [number, number, number],
  scale?: [number, number, number],
) {
  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.copy(Array.isArray(position) ? new THREE.Vector3(...position) : position);
  if (scale) mesh.scale.set(...scale);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

function buildTable(
  scene: THREE.Scene,
  placement: TablePlacement,
  selectableMeshes: THREE.Object3D[],
  materials: Record<string, THREE.Material>,
) {
  const group = new THREE.Group();
  group.position.copy(placement.position);
  group.userData.tableId = placement.id;
  scene.add(group);

  const tabletopSize = placement.area === 'sofa' ? [1.12, 0.1, 0.82] as const : [1.5, 0.12, 0.95] as const;
  const finish = placement.area === 'main' || placement.area === 'sofa' ? materials.table : placement.area === 'outdoor' && Number(placement.id.split('-')[1]) >= 3 ? materials.darkTable : materials.wood;
  const tabletop = box(group, new THREE.BoxGeometry(...tabletopSize), finish, [0, placement.area === 'lesehan' ? 0.45 : 0.82, 0]);
  tabletop.userData.tableId = placement.id;
  selectableMeshes.push(tabletop);
  for (const x of [-0.58, 0.58]) {
    for (const z of [-0.32, 0.32]) box(group, new THREE.BoxGeometry(0.08, 0.78, 0.08), materials.wood, [x, 0.4, z]);
  }

  if (placement.area === 'main') {
    // Slim laptop and desk lamp details keep the work tables recognizable at the overview scale.
    box(group, new THREE.BoxGeometry(0.42, 0.035, 0.28), materials.laptop, [0.18, 0.91, 0]);
    box(group, new THREE.BoxGeometry(0.09, 0.22, 0.09), materials.handle, [-0.5, 0.98, -0.28]);
    box(group, new THREE.BoxGeometry(0.28, 0.035, 0.2), materials.art, [-0.5, 1.1, -0.28]);
    for (const z of [-0.78, 0.78]) {
      box(group, new THREE.BoxGeometry(0.48, 0.08, 0.48), materials.blue, [0, 0.53, z]);
      box(group, new THREE.BoxGeometry(0.46, 0.58, 0.08), materials.chair, [0, 0.24, z + (z < 0 ? -0.2 : 0.2)]);
    }
  } else if (placement.area === 'lesehan') {
    tabletop.scale.set(0.88, 0.8, 0.88);
    tabletop.position.y = 0.45;
    for (const x of [-0.62, 0.62]) {
      const cushion = box(group, new THREE.BoxGeometry(0.55, 0.2, 0.58), materials.cushion, [x, 0.1, 0]);
      cushion.userData.tableId = placement.id;
      selectableMeshes.push(cushion);
    }
  } else if (placement.area === 'sofa') {
    for (const [x, z] of [[0, -0.78], [0, 0.78]]) {
      box(group, new THREE.BoxGeometry(0.42, 0.07, 0.42), materials.chair, [x, 0.5, z]);
      box(group, new THREE.BoxGeometry(0.4, 0.48, 0.07), materials.chair, [x, 0.25, z + (z < 0 ? -0.17 : 0.17)]);
    }
  } else {
    for (const [x, z] of [[-0.82, 0], [0.82, 0], [0, -0.72], [0, 0.72]]) {
      box(group, new THREE.BoxGeometry(0.42, 0.07, 0.42), materials.chair, [x, 0.5, z]);
      box(group, new THREE.BoxGeometry(0.4, 0.48, 0.07), materials.chair, [x + (x < 0 ? -0.17 : x > 0 ? 0.17 : 0), 0.25, z + (z < 0 ? -0.17 : z > 0 ? 0.17 : 0)]);
    }
  }
}

function makeRoom(scene: THREE.Scene, mats: Record<string, THREE.Material>) {
  box(scene, new THREE.BoxGeometry(15, 0.22, 10.8), mats.floor, [0, -0.12, -3.2]);
  // Open-front U-shaped cutaway room with a dark rear wall and narrow side walls.
  box(scene, new THREE.BoxGeometry(15, 3.8, 0.2), mats.navy, [0, 1.78, -8.6]);
  box(scene, new THREE.BoxGeometry(0.2, 3.8, 10.8), mats.navy, [-7.5, 1.78, -3.2]);
  box(scene, new THREE.BoxGeometry(0.2, 3.8, 10.8), mats.navy, [7.5, 1.78, -3.2]);
  box(scene, new THREE.BoxGeometry(0.72, 3.8, 0.72), mats.navy, [0, 1.78, -1.15]);
  box(scene, new THREE.BoxGeometry(15, 0.06, 0.12), mats.trim, [0, 0.02, -8.45]);

  // Raised timber lesehan platform at the rear-right.
  box(scene, new THREE.BoxGeometry(6.2, 0.3, 5.8), mats.stage, [4, 0.03, -4.1]);
  box(scene, new THREE.BoxGeometry(6, 0.06, 5.6), mats.wood, [4, 0.21, -4.1]);

  // Bright semi-outdoor tile, a thin timber threshold, and the front sidewalk.
  box(scene, new THREE.BoxGeometry(15, 0.16, 4.1), mats.floor, [0, -0.18, 4.9]);
  box(scene, new THREE.BoxGeometry(15, 0.16, 1.05), mats.wood, [0, -0.06, 7.45]);
  box(scene, new THREE.BoxGeometry(16.5, 0.22, 5.6), mats.paving, [0, -0.12, 10.8]);
  for (let x = -7.7; x <= 7.7; x += 1.4) box(scene, new THREE.BoxGeometry(1.05, 0.22, 0.42), Math.round((x + 8) / 1.4) % 2 ? mats.navy : mats.white, [x, -0.06, 13.55]);

  // Glass wall spans the room opening; side return creates the glazed front-right corner.
  const frameZ = 2.7;
  for (const x of [-7.2, -4.8, -2.4, 4.8, 7.2]) box(scene, new THREE.BoxGeometry(0.08, 2.8, 0.08), mats.frame, [x, 1.35, frameZ]);
  for (const y of [0.04, 2.68]) box(scene, new THREE.BoxGeometry(14.5, 0.08, 0.1), mats.frame, [0, y, frameZ]);
  const glassMaterial = mats.glass as THREE.MeshPhysicalMaterial;
  for (const x of [-6, -3.6, -1.2, 4.8, 6]) {
    const panel = box(scene, new THREE.BoxGeometry(2.28, 2.5, 0.035), glassMaterial, [x, 1.35, frameZ]);
    panel.castShadow = false;
  }
  const door = new THREE.Group();
  door.position.set(0, 0, frameZ);
  scene.add(door);
  box(door, new THREE.BoxGeometry(2.25, 2.65, 0.09), mats.frame, [0, 1.35, 0]);
  box(door, new THREE.BoxGeometry(2.05, 2.42, 0.035), glassMaterial, [0, 1.35, 0]);
  box(door, new THREE.BoxGeometry(0.06, 0.3, 0.06), mats.handle, [0.88, 1.35, -0.06]);
  box(scene, new THREE.BoxGeometry(0.08, 2.8, 0.08), mats.frame, [7.2, 1.35, 5.1]);
  box(scene, new THREE.BoxGeometry(0.08, 2.8, 4.8), glassMaterial, [7.2, 1.35, 4.9]);

  // Three framed pictures on the rear wall.
  for (const x of [2.5, 4, 5.5]) {
    box(scene, new THREE.BoxGeometry(0.95, 1.25, 0.08), mats.frame, [x, 2.45, -8.43]);
    box(scene, new THREE.BoxGeometry(0.78, 1.08, 0.045), mats.white, [x, 2.45, -8.37]);
    box(scene, new THREE.SphereGeometry(0.12, 10, 8), mats.art, [x, 2.55, -8.32]);
  }

  // Electric-blue L sofa along the indoor right side and forward edge.
  box(scene, new THREE.BoxGeometry(0.8, 0.55, 6.2), mats.blue, [6.45, 0.32, 0.1]);
  box(scene, new THREE.BoxGeometry(2.5, 0.55, 0.8), mats.blue, [5.6, 0.32, 3.15]);
  box(scene, new THREE.BoxGeometry(0.18, 0.95, 6.2), mats.blue, [6.83, 0.66, 0.1]);
  box(scene, new THREE.BoxGeometry(2.4, 0.95, 0.18), mats.blue, [5.6, 0.66, 3.52]);

  // Potted foliage in the semi-outdoor strip.
  for (const [x, z] of [[-0.2, 4.6], [5.2, 4.6], [-6.6, 5.8], [6.6, 5.8]] as const) {
    const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.3, 0.5, 12), mats.pot);
    pot.position.set(x, 0.18, z);
    pot.castShadow = true;
    scene.add(pot);
    const leaves = new THREE.Mesh(new THREE.SphereGeometry(0.55, 12, 10), mats.leaves);
    leaves.position.set(x, 0.76, z);
    leaves.scale.set(0.9, 1.2, 0.9);
    leaves.castShadow = true;
    scene.add(leaves);
  }

  return door;
}

function createMaterials() {
  return {
    floor: new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.83 }),
    white: new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.38 }),
    navy: new THREE.MeshStandardMaterial({ color: NAVY, roughness: 0.76 }),
    trim: new THREE.MeshStandardMaterial({ color: 0x222b3c, roughness: 0.65 }),
    stage: new THREE.MeshStandardMaterial({ color: 0xd6dce7, roughness: 0.82 }),
    paving: new THREE.MeshStandardMaterial({ color: 0xcfd4dc, roughness: 0.9 }),
    wood: new THREE.MeshStandardMaterial({ color: 0x9b6840, roughness: 0.66 }),
    table: new THREE.MeshStandardMaterial({ color: 0xe5e7eb, roughness: 0.45 }),
    darkTable: new THREE.MeshStandardMaterial({ color: 0x273449, roughness: 0.5 }),
    laptop: new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.25, roughness: 0.32 }),
    chair: new THREE.MeshStandardMaterial({ color: 0x242c3b, roughness: 0.6 }),
    blue: new THREE.MeshStandardMaterial({ color: BLUE, roughness: 0.45 }),
    cushion: new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.88 }),
    frame: new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.42 }),
    glass: new THREE.MeshPhysicalMaterial({ color: 0x9ddcf8, roughness: 0.12, metalness: 0.12, transparent: true, opacity: 0.25, transmission: 0.4, thickness: 0.08 }),
    handle: new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.75, roughness: 0.28 }),
    art: new THREE.MeshStandardMaterial({ color: 0x7dd3fc, roughness: 0.65 }),
    pot: new THREE.MeshStandardMaterial({ color: 0x996342, roughness: 0.78 }),
    leaves: new THREE.MeshStandardMaterial({ color: 0x218354, roughness: 0.83 }),
  };
}

export default function LiveTable3D({ tables, selectedId, onSelectTable, activeArea, onSwitchToGrid }: LiveTable3DProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const propsRef = useRef({ tables, selectedId, onSelectTable, activeArea });
  propsRef.current = { tables, selectedId, onSelectTable, activeArea };
  const apiRef = useRef<{
    setNight: (night: boolean) => void;
    setDoor: (open: boolean) => void;
    setView: (view: CameraView) => void;
    setGuest: (guest: boolean) => void;
    entrance: () => void;
    reset: () => void;
    zoom: (factor: number) => void;
  } | null>(null);
  const [night, setNight] = useState(false);
  const [doorOpen, setDoorOpen] = useState(false);
  const [guestMode, setGuestMode] = useState(false);
  const [rendererError, setRendererError] = useState<string | null>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host || rendererError) return;

    let webglSupported = false;
    try {
      const probe = document.createElement('canvas');
      const context = probe.getContext('webgl2') ?? probe.getContext('webgl') ?? probe.getContext('experimental-webgl');
      webglSupported = Boolean(context);
      if (context && 'getExtension' in context) {
        (context as WebGLRenderingContext).getExtension('WEBGL_lose_context')?.loseContext();
      }
    } catch {
      webglSupported = false;
    }
    if (!webglSupported) {
      setRendererError('WebGL tidak didukung atau dinonaktifkan di browser ini.');
      return;
    }

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#ffffff');
    scene.fog = new THREE.Fog('#ffffff', 34, 70);
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    camera.position.copy(AREA_VIEWS.all.position);
    camera.lookAt(AREA_VIEWS.all.target);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
    } catch {
      setRendererError('WebGL gagal diinisialisasi pada perangkat ini.');
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.domElement.className = 'absolute inset-0 h-full w-full touch-none';
    renderer.domElement.setAttribute('aria-label', 'Denah 3D interaktif Digidreams Cafe & Space');
    host.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.075;
    controls.minDistance = 8;
    controls.maxDistance = 35;
    controls.maxPolarAngle = Math.PI / 2.15;
    controls.target.copy(AREA_VIEWS.all.target);

    const hemisphere = new THREE.HemisphereLight(0xffffff, 0x738096, 2.1);
    scene.add(hemisphere);
    const ambient = new THREE.AmbientLight(0xffffff, 0.65);
    scene.add(ambient);
    const sun = new THREE.DirectionalLight(0xffffff, 3.1);
    sun.position.set(-7, 14, 9);
    sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024);
    scene.add(sun);
    const fill = new THREE.DirectionalLight(0x9ebcff, 0.8);
    fill.position.set(9, 8, -5);
    scene.add(fill);

    const mats = createMaterials();
    const door = makeRoom(scene, mats);
    const tableMeshes: THREE.Object3D[] = [];
    for (const placement of TABLE_LAYOUT) buildTable(scene, placement, tableMeshes, mats);

    const floor = scene.children.find((child) => child instanceof THREE.Mesh) as THREE.Mesh | undefined;
    if (floor) floor.receiveShadow = true;

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    const targetPosition = AREA_VIEWS.all.position.clone();
    const targetLookAt = AREA_VIEWS.all.target.clone();
    const cameraTarget = AREA_VIEWS.all.position.clone();
    let doorDestination = 0;
    let doorProgress = 0;
    let guest = false;
    let yaw = Math.PI * 0.25;
    let pitch = -0.18;
    let dragging = false;
    let previousX = 0;
    let previousY = 0;
    let frame = 0;
    let disposed = false;

    const labels = new Map<string, HTMLButtonElement>();
    const labelHandlers = new Map<HTMLButtonElement, () => void>();
    for (const placement of TABLE_LAYOUT) {
      const label = document.createElement('button');
      label.type = 'button';
      label.className = 'pointer-events-auto absolute z-10 rounded-full border-2 px-2 py-1 text-[10px] font-bold leading-none text-white shadow-lg transition-transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-blue-400';
      label.setAttribute('aria-label', `Pilih ${placement.area} ${placement.id.split('-')[1]}`);
      const onLabelClick = () => propsRef.current.onSelectTable(placement.id);
      label.addEventListener('click', onLabelClick);
      labelHandlers.set(label, onLabelClick);
      label.dataset.tableId = placement.id;
      host.appendChild(label);
      labels.set(placement.id, label);
    }

    const resize = () => {
      const width = Math.max(host.clientWidth, 1);
      const height = Math.max(host.clientHeight, 1);
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(host);
    resize();

    const onClick = (event: PointerEvent) => {
      if (guest || event.button !== 0) return;
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.set(((event.clientX - rect.left) / rect.width) * 2 - 1, -((event.clientY - rect.top) / rect.height) * 2 + 1);
      raycaster.setFromCamera(pointer, camera);
      const hit = raycaster.intersectObjects(tableMeshes, false)[0];
      if (hit?.object.userData.tableId) onSelectTable(hit.object.userData.tableId as string);
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!guest) return;
      dragging = true;
      previousX = event.clientX;
      previousY = event.clientY;
      renderer.domElement.setPointerCapture(event.pointerId);
    };
    const onPointerMove = (event: PointerEvent) => {
      if (!guest || !dragging) return;
      yaw -= (event.clientX - previousX) * 0.004;
      pitch = THREE.MathUtils.clamp(pitch - (event.clientY - previousY) * 0.003, -0.9, 0.45);
      previousX = event.clientX;
      previousY = event.clientY;
    };
    const onPointerUp = () => { dragging = false; };
    const onKeyDown = (event: KeyboardEvent) => {
      if (guest && event.key.toLowerCase() === 'e') doorDestination = doorDestination > 0.5 ? 0 : 1;
      if (['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' ', 'shift'].includes(event.key.toLowerCase())) {
        if (guest) event.preventDefault();
        guestKeys.add(event.key.toLowerCase());
      }
    };
    const onKeyUp = (event: KeyboardEvent) => guestKeys.delete(event.key.toLowerCase());
    renderer.domElement.addEventListener('click', onClick);
    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointermove', onPointerMove);
    renderer.domElement.addEventListener('pointerup', onPointerUp);
    renderer.domElement.addEventListener('pointercancel', onPointerUp);
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);

    apiRef.current = {
      setNight: (isNight) => {
        ambient.intensity = isNight ? 0.35 : 0.65;
        hemisphere.intensity = isNight ? 0.48 : 2.1;
        sun.intensity = isNight ? 0.65 : 3.1;
        fill.intensity = isNight ? 1.2 : 0.8;
        scene.fog?.color.set(isNight ? '#d7deed' : '#ffffff');
      },
      setDoor: (isOpen) => { doorDestination = isOpen ? 1 : 0; },
      setView: (view) => {
        targetPosition.copy(view.position);
        targetLookAt.copy(view.target);
        cameraTarget.copy(view.position);
      },
      setGuest: (enabled) => {
        guest = enabled;
        controls.enabled = !enabled;
        guestKeys.clear();
        if (enabled) {
          camera.position.set(8.8, 1.7, 10.5);
          yaw = Math.atan2(-(targetLookAt.x - camera.position.x), -(targetLookAt.z - camera.position.z));
          pitch = -0.18;
        }
      },
      entrance: () => {
        guest = false;
        controls.enabled = true;
        targetPosition.set(8.8, 2.15, 10.5);
        targetLookAt.set(0.8, 1, 0.4);
        cameraTarget.copy(targetPosition);
      },
      reset: () => {
        guest = false;
        controls.enabled = true;
        doorDestination = 0;
        targetPosition.copy(AREA_VIEWS.all.position);
        targetLookAt.copy(AREA_VIEWS.all.target);
        cameraTarget.copy(targetPosition);
      },
      zoom: (factor) => {
        const direction = camera.position.clone().sub(controls.target).multiplyScalar(factor);
        cameraTarget.copy(controls.target).add(direction);
        targetPosition.copy(cameraTarget);
      },
    };

    const updateLabels = () => {
      const occupiedLabelRects: Array<{ left: number; top: number; right: number; bottom: number }> = [];
      const latest = propsRef.current;
      const placements = [...TABLE_LAYOUT].sort((a, b) => Number(b.id === latest.selectedId) - Number(a.id === latest.selectedId));
      for (const placement of placements) {
        const label = labels.get(placement.id);
        if (!label) continue;
        const table = latest.tables.find((item) => item.id === placement.id);
        const status = placement.id === latest.selectedId ? 'selected' : table?.status ?? 'available';
        const marker = placement.position.clone().add(new THREE.Vector3(0, placement.area === 'lesehan' ? 1.45 : 1.75, 0));
        marker.project(camera);
        const visible = marker.z > -1 && marker.z < 1 && (latest.activeArea === 'all' || placement.area === latest.activeArea);
        label.style.display = visible ? 'block' : 'none';
        if (visible) {
          const labelWidth = Math.max(label.offsetWidth, 68);
          const labelHeight = Math.max(label.offsetHeight, 23);
          const left = THREE.MathUtils.clamp((marker.x * 0.5 + 0.5) * host.clientWidth, labelWidth / 2 + 8, host.clientWidth - labelWidth / 2 - 8);
          let top = THREE.MathUtils.clamp((-marker.y * 0.5 + 0.5) * host.clientHeight, labelHeight / 2 + 30, host.clientHeight - labelHeight / 2 - 48);
          let rect = { left: left - labelWidth / 2, right: left + labelWidth / 2, top: top - labelHeight / 2, bottom: top + labelHeight / 2 };
          let attempts = 0;
          while (occupiedLabelRects.some((other) => rect.left < other.right + 4 && rect.right > other.left - 4 && rect.top < other.bottom + 4 && rect.bottom > other.top - 4) && attempts < 8) {
            top = THREE.MathUtils.clamp(top + (attempts % 2 === 0 ? 1 : -2) * (labelHeight + 4), labelHeight / 2 + 30, host.clientHeight - labelHeight / 2 - 48);
            rect = { left: left - labelWidth / 2, right: left + labelWidth / 2, top: top - labelHeight / 2, bottom: top + labelHeight / 2 };
            attempts += 1;
          }
          occupiedLabelRects.push(rect);
          label.style.left = `${left}px`;
          label.style.top = `${top}px`;
          label.style.transform = `translate(-50%, -50%) scale(${placement.id === latest.selectedId ? 1.08 : 1})`;
          label.style.backgroundColor = STATUS_COLORS[status];
          label.style.borderColor = placement.id === latest.selectedId ? '#bfdbfe' : STATUS_COLORS[status];
          const statusText = status === 'selected' || status === 'available' ? 'Kosong' : status === 'occupied' ? 'Terisi' : 'Booked';
          label.innerHTML = `<span style="display:block">${TABLE_LABELS[placement.id] ?? placement.id}</span><span style="display:block;font-size:8px;opacity:.9">${statusText}</span>`;
          label.disabled = !table;
        }
      }
    };

    const animate = () => {
      if (disposed) return;
      frame = window.requestAnimationFrame(animate);
      try {
        doorProgress = THREE.MathUtils.damp(doorProgress, doorDestination, 4.5, 1 / 60);
        door.position.x = THREE.MathUtils.lerp(0, 2.4, doorProgress);
        if (guest) {
          const forward = new THREE.Vector3(-Math.sin(yaw), 0, -Math.cos(yaw));
          const right = new THREE.Vector3(-forward.z, 0, forward.x);
          const movement = new THREE.Vector3();
          if (guestKeys.has('w') || guestKeys.has('arrowup')) movement.add(forward);
          if (guestKeys.has('s') || guestKeys.has('arrowdown')) movement.sub(forward);
          if (guestKeys.has('d') || guestKeys.has('arrowright')) movement.add(right);
          if (guestKeys.has('a') || guestKeys.has('arrowleft')) movement.sub(right);
          if (movement.lengthSq()) camera.position.add(movement.normalize().multiplyScalar(guestKeys.has('shift') ? 0.13 : 0.075));
          camera.position.y = 1.7 + (guestKeys.has(' ') ? 0.45 : 0);
          camera.lookAt(camera.position.clone().add(new THREE.Vector3(-Math.sin(yaw) * 8, Math.sin(pitch) * 8, -Math.cos(yaw) * 8)));
        } else {
          camera.position.lerp(cameraTarget, 0.045);
          controls.target.lerp(targetLookAt, 0.055);
          controls.update();
        }
        updateLabels();
        renderer.render(scene, camera);
      } catch {
        disposed = true;
        window.cancelAnimationFrame(frame);
        setRendererError('Denah 3D mengalami kendala saat dirender.');
      }
    };
    animate();

    return () => {
      disposed = true;
      window.cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener('click', onClick);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('pointercancel', onPointerUp);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      controls.dispose();
      labels.forEach((label) => {
        const handler = labelHandlers.get(label);
        if (handler) label.removeEventListener('click', handler);
        label.remove();
      });
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh || object instanceof THREE.Line || object instanceof THREE.Points) {
          object.geometry.dispose();
          const material = object.material;
          for (const item of Array.isArray(material) ? material : [material]) item.dispose();
        }
      });
      renderer.dispose();
      renderer.domElement.remove();
      apiRef.current = null;
      guestKeys.clear();
    };
    // Three scene is created once; changing props updates camera and labels below.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rendererError]);

  useEffect(() => {
    apiRef.current?.setView(AREA_VIEWS[activeArea]);
  }, [activeArea]);

  useEffect(() => { apiRef.current?.setNight(night); }, [night]);
  useEffect(() => { apiRef.current?.setDoor(doorOpen); }, [doorOpen]);

  if (rendererError) {
    return (
      <div className="flex h-[460px] w-full items-center justify-center bg-slate-50 px-4 text-center sm:h-[520px]">
        <div className="max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-brand-light text-brand"><span className="text-xl font-bold">3D</span></span>
          <h3 className="font-display mt-4 text-2xl font-extrabold uppercase text-slate-900">Denah 3D belum tersedia</h3>
          <p className="mt-2 text-sm leading-6 text-slate-600">{rendererError} Kamu bisa tetap memilih meja melalui Grid 2D atau membuka Live POS.</p>
          <div className="mt-5 flex flex-col justify-center gap-2 sm:flex-row">
            <button type="button" onClick={onSwitchToGrid} className="rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-dark">Pindah ke Grid 2D</button>
            <a href="https://digidreams.id/live-tables" target="_blank" rel="noreferrer" className="rounded-full border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:border-brand hover:text-brand">Buka Live POS</a>
          </div>
        </div>
      </div>
    );
  }

  const toggleGuestMode = () => {
    const next = !guestMode;
    setGuestMode(next);
    apiRef.current?.setGuest(next);
  };

  return (
    <div className="relative h-[460px] w-full overflow-hidden bg-white sm:h-[520px]" ref={hostRef}>
      <div className="pointer-events-none absolute inset-x-0 top-0 z-20 flex flex-wrap justify-end gap-1.5 p-2 sm:gap-2 sm:p-3">
        <button type="button" onClick={toggleGuestMode} className={`pointer-events-auto rounded-full px-2.5 py-2 text-[10px] font-bold shadow-md sm:px-3 sm:text-xs ${guestMode ? 'bg-brand text-white' : 'bg-brand text-white'}`}>{guestMode ? 'Keluar Mode Tamu' : 'Mode Tamu'}</button>
        <button type="button" onClick={() => { setGuestMode(false); apiRef.current?.entrance(); }} className="pointer-events-auto rounded-lg bg-white px-2.5 py-2 text-[10px] font-bold text-slate-800 shadow-md sm:px-3 sm:text-xs">Pintu Masuk</button>
        <button type="button" onClick={() => setNight((value) => !value)} className="pointer-events-auto rounded-lg bg-white px-2.5 py-2 text-[10px] font-bold text-slate-800 shadow-md sm:px-3 sm:text-xs">{night ? 'Siang Terang' : 'Sore'}</button>
        <button type="button" onClick={() => { setGuestMode(false); setDoorOpen(false); setNight(false); apiRef.current?.reset(); }} className="pointer-events-auto rounded-lg bg-slate-900 px-2.5 py-2 text-[10px] font-bold text-white shadow-md sm:px-3 sm:text-xs">Reset 3D</button>
      </div>
      <div className="pointer-events-none absolute bottom-2 right-2 z-20 flex flex-col gap-1.5 sm:bottom-3 sm:right-3">
        <button type="button" aria-label="Perbesar denah" onClick={() => apiRef.current?.zoom(0.88)} className="pointer-events-auto h-9 w-9 rounded-full bg-white text-lg font-bold text-slate-800 shadow-md">+</button>
        <button type="button" aria-label="Perkecil denah" onClick={() => apiRef.current?.zoom(1.12)} className="pointer-events-auto h-9 w-9 rounded-full bg-white text-lg font-bold text-slate-800 shadow-md">−</button>
      </div>
      <div className="pointer-events-none absolute bottom-2 left-1/2 z-20 -translate-x-1/2 sm:bottom-3">
        <button type="button" onClick={() => setDoorOpen((open) => !open)} className="pointer-events-auto whitespace-nowrap rounded-full border border-emerald-400/40 bg-slate-900/90 px-4 py-2 text-[10px] font-bold text-white shadow-lg sm:text-xs"><span className="mr-2 text-emerald-300">[E]</span>Pintu Geser Semi-Outdoor Digidreams <span className="ml-2 text-emerald-300">[Aksi]</span></button>
      </div>
      <div className="pointer-events-none absolute bottom-2 left-2 z-20 rounded-xl border border-slate-200 bg-white/95 px-3 py-2 text-[10px] shadow-md sm:bottom-3 sm:left-3 sm:text-xs">
        <p className="text-slate-700">{guestMode ? 'W A S D Jalan · SPACE Lompat · SHIFT Lari · E Aksi / Duduk' : 'Drag untuk memutar · klik meja untuk memilih'}</p>
      </div>
      <div className="pointer-events-none absolute left-1/2 top-2 z-20 -translate-x-1/2 rounded-full bg-white/85 px-3 py-1 text-[10px] font-bold text-slate-600 shadow sm:text-xs">DIGIDREAMS CAFE &amp; SPACE</div>
    </div>
  );
}
