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
  all: { target: new THREE.Vector3(0, 0, 0), position: new THREE.Vector3(15, 14, 19) },
  main: { target: new THREE.Vector3(-4.2, 0, -0.7), position: new THREE.Vector3(-0.5, 8.3, 9.5) },
  lesehan: { target: new THREE.Vector3(1.2, 0.35, -3.6), position: new THREE.Vector3(8.5, 7.5, 4.3) },
  sofa: { target: new THREE.Vector3(1.15, 0, 1.3), position: new THREE.Vector3(9.5, 7, 8.7) },
  outdoor: { target: new THREE.Vector3(7.5, 0, 0), position: new THREE.Vector3(13.7, 9, 12.2) },
};

const STATUS_COLORS: Record<LiveTableStatus | 'selected', string> = {
  available: '#16a34a',
  occupied: '#dc2626',
  reserved: '#eab308',
  selected: '#1664fe',
};

const TABLE_LAYOUT: TablePlacement[] = [
  ...[-4.2, -2.1, 0, 2.1].map((z, i) => ({ id: `main-${i + 1}`, area: 'main' as const, position: new THREE.Vector3(-4.7, 0, z) })),
  ...[-4.4, -2.3, -0.2].map((z, i) => ({ id: `lesehan-${i + 1}`, area: 'lesehan' as const, position: new THREE.Vector3(1.35, 0.38, z) })),
  ...[0, 2.1, 4.2].map((z, i) => ({ id: `sofa-${i + 1}`, area: 'sofa' as const, position: new THREE.Vector3(1.25, 0, z) })),
  { id: 'outdoor-1', area: 'outdoor', position: new THREE.Vector3(5.45, 0, -3.55) },
  { id: 'outdoor-2', area: 'outdoor', position: new THREE.Vector3(5.45, 0, -1.25) },
  { id: 'outdoor-3', area: 'outdoor', position: new THREE.Vector3(6.9, 0, 1.6) },
  { id: 'outdoor-4', area: 'outdoor', position: new THREE.Vector3(8.8, 0, 1.6) },
  { id: 'outdoor-5', area: 'outdoor', position: new THREE.Vector3(9.7, 0, -2.7) },
  { id: 'outdoor-6', area: 'outdoor', position: new THREE.Vector3(9.7, 0, -0.4) },
  { id: 'outdoor-7', area: 'outdoor', position: new THREE.Vector3(9.7, 0, 2) },
];

const guestKeys = new Set<string>();

function box(
  parent: THREE.Object3D,
  geometry: THREE.BoxGeometry,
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
  const tabletop = box(group, new THREE.BoxGeometry(...tabletopSize), materials.wood, [0, placement.area === 'lesehan' ? 0.45 : 0.82, 0]);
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
    for (const z of [-0.78, 0.78]) {
      box(group, new THREE.BoxGeometry(0.44, 0.07, 0.44), materials.chair, [0, 0.5, z]);
      box(group, new THREE.BoxGeometry(0.42, 0.48, 0.07), materials.chair, [0, 0.25, z + (z < 0 ? -0.17 : 0.17)]);
    }
  } else {
    for (const z of [-0.78, 0.78]) {
      box(group, new THREE.BoxGeometry(0.44, 0.07, 0.44), materials.chair, [0, 0.5, z]);
      box(group, new THREE.BoxGeometry(0.42, 0.48, 0.07), materials.chair, [0, 0.25, z + (z < 0 ? -0.17 : 0.17)]);
    }
  }
}

function makeRoom(scene: THREE.Scene, mats: Record<string, THREE.Material>) {
  box(scene, new THREE.BoxGeometry(11.2, 0.22, 12.2), mats.floor, [-1.5, -0.12, 0]);
  box(scene, new THREE.BoxGeometry(11.2, 3.5, 0.22), mats.navy, [-1.5, 1.62, -6]);
  box(scene, new THREE.BoxGeometry(0.22, 3.5, 12.2), mats.navy, [-7.1, 1.62, 0]);
  box(scene, new THREE.BoxGeometry(11.2, 0.06, 0.12), mats.trim, [-1.5, 0.04, -5.86]);

  // Raised lesehan platform, its low tables and cushions sit on this plinth.
  box(scene, new THREE.BoxGeometry(3.2, 0.5, 6.5), mats.stage, [1.05, 0.12, -2.65]);
  // Outdoor paving and wooden patio.
  box(scene, new THREE.BoxGeometry(6.7, 0.18, 5), mats.paving, [7.35, -0.2, 0]);
  box(scene, new THREE.BoxGeometry(3.5, 0.12, 3.4), mats.wood, [7.15, -0.04, 1.8]);

  // Black framed sliding glass wall, with one animated door panel.
  const frameX = 4.58;
  for (const z of [-5.7, -3.6, -1.5, 0.6, 2.7, 4.9]) box(scene, new THREE.BoxGeometry(0.1, 2.9, 0.1), mats.frame, [frameX, 1.45, z]);
  for (const y of [0.08, 2.82]) box(scene, new THREE.BoxGeometry(0.12, 0.1, 10.7), mats.frame, [frameX, y, -0.4]);
  const glassMaterial = mats.glass as THREE.MeshPhysicalMaterial;
  for (const z of [-4.65, -2.55, -0.45, 1.65]) {
    const panel = box(scene, new THREE.BoxGeometry(0.035, 2.6, 1.95), glassMaterial, [frameX, 1.45, z]);
    panel.castShadow = false;
  }
  const door = new THREE.Group();
  door.position.set(frameX, 0, 3.75);
  scene.add(door);
  box(door, new THREE.BoxGeometry(0.1, 2.7, 1.85), mats.frame, [0, 1.4, 0]);
  box(door, new THREE.BoxGeometry(0.035, 2.45, 1.58), glassMaterial, [0, 1.4, 0]);
  box(door, new THREE.BoxGeometry(0.04, 0.28, 0.06), mats.handle, [-0.06, 1.35, -0.65]);

  // Three framed pictures on the rear wall.
  for (const x of [-0.2, 1.25, 2.7]) {
    box(scene, new THREE.BoxGeometry(1.05, 0.72, 0.08), mats.frame, [x, 2.2, -5.84]);
    box(scene, new THREE.BoxGeometry(0.88, 0.55, 0.045), mats.art, [x, 2.2, -5.77]);
  }

  // Electric-blue L sofa against the indoor right wall.
  box(scene, new THREE.BoxGeometry(0.64, 0.48, 6.5), mats.blue, [3.35, 0.3, 1.35]);
  box(scene, new THREE.BoxGeometry(1.9, 0.48, 0.65), mats.blue, [2.75, 0.3, 4.55]);
  box(scene, new THREE.BoxGeometry(0.16, 0.85, 6.5), mats.blue, [3.55, 0.55, 1.35]);
  box(scene, new THREE.BoxGeometry(1.8, 0.85, 0.16), mats.blue, [2.75, 0.55, 4.78]);

  // Potted foliage in the semi-outdoor strip.
  for (const [x, z] of [[5.6, -5.2], [5.7, 0.6], [8.4, -4.6], [10.5, 3.8]] as const) {
    const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.3, 0.5, 12), mats.pot);
    pot.position.set(x, 0.2, z);
    pot.castShadow = true;
    scene.add(pot);
    const leaves = new THREE.Mesh(new THREE.SphereGeometry(0.55, 12, 10), mats.leaves);
    leaves.position.set(x, 0.85, z);
    leaves.scale.set(0.9, 1.2, 0.9);
    leaves.castShadow = true;
    scene.add(leaves);
  }

  return door;
}

function createMaterials() {
  return {
    floor: new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.83 }),
    navy: new THREE.MeshStandardMaterial({ color: NAVY, roughness: 0.76 }),
    trim: new THREE.MeshStandardMaterial({ color: 0x222b3c, roughness: 0.65 }),
    stage: new THREE.MeshStandardMaterial({ color: 0xd6dce7, roughness: 0.82 }),
    paving: new THREE.MeshStandardMaterial({ color: 0xcfd4dc, roughness: 0.9 }),
    wood: new THREE.MeshStandardMaterial({ color: 0x9b6840, roughness: 0.66 }),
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
    scene.background = new THREE.Color('#f8fafc');
    scene.fog = new THREE.Fog('#f8fafc', 30, 62);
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
      if (['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(event.key.toLowerCase())) {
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
        hemisphere.intensity = isNight ? 0.48 : 2.1;
        sun.intensity = isNight ? 0.65 : 3.1;
        fill.intensity = isNight ? 1.2 : 0.8;
        scene.fog?.color.set(isNight ? '#d7deed' : '#f8fafc');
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
          label.textContent = placement.id.replace('-', ' ').replace(/\b\w/g, (letter) => letter.toUpperCase());
          label.disabled = !table;
        }
      }
    };

    const animate = () => {
      if (disposed) return;
      frame = window.requestAnimationFrame(animate);
      try {
        doorProgress = THREE.MathUtils.damp(doorProgress, doorDestination, 4.5, 1 / 60);
        door.position.z = THREE.MathUtils.lerp(3.75, 6.1, doorProgress);
        if (guest) {
          const forward = new THREE.Vector3(-Math.sin(yaw), 0, -Math.cos(yaw));
          const right = new THREE.Vector3(-forward.z, 0, forward.x);
          const movement = new THREE.Vector3();
          if (guestKeys.has('w') || guestKeys.has('arrowup')) movement.add(forward);
          if (guestKeys.has('s') || guestKeys.has('arrowdown')) movement.sub(forward);
          if (guestKeys.has('d') || guestKeys.has('arrowright')) movement.add(right);
          if (guestKeys.has('a') || guestKeys.has('arrowleft')) movement.sub(right);
          if (movement.lengthSq()) camera.position.add(movement.normalize().multiplyScalar(0.075));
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
        <button type="button" onClick={toggleGuestMode} className={`pointer-events-auto rounded-lg px-2.5 py-2 text-[10px] font-bold shadow-md sm:px-3 sm:text-xs ${guestMode ? 'bg-brand text-white' : 'bg-white text-slate-800'}`}>{guestMode ? 'Keluar Mode Tamu' : 'Mode Tamu'}</button>
        <button type="button" onClick={() => { setGuestMode(false); apiRef.current?.entrance(); }} className="pointer-events-auto rounded-lg bg-white px-2.5 py-2 text-[10px] font-bold text-slate-800 shadow-md sm:px-3 sm:text-xs">Pintu Masuk</button>
        <button type="button" onClick={() => setDoorOpen((open) => !open)} className="pointer-events-auto rounded-lg bg-white px-2.5 py-2 text-[10px] font-bold text-slate-800 shadow-md sm:px-3 sm:text-xs">{doorOpen ? 'Tutup Pintu' : 'Pintu Geser'}</button>
        <button type="button" onClick={() => setNight((value) => !value)} className="pointer-events-auto rounded-lg bg-white px-2.5 py-2 text-[10px] font-bold text-slate-800 shadow-md sm:px-3 sm:text-xs">{night ? 'Siang Terang' : 'Malam'}</button>
        <button type="button" onClick={() => { setGuestMode(false); setDoorOpen(false); setNight(false); apiRef.current?.reset(); }} className="pointer-events-auto rounded-lg bg-slate-900 px-2.5 py-2 text-[10px] font-bold text-white shadow-md sm:px-3 sm:text-xs">Reset 3D</button>
      </div>
      <div className="pointer-events-none absolute bottom-2 right-2 z-20 flex flex-col gap-1.5 sm:bottom-3 sm:right-3">
        <button type="button" aria-label="Perbesar denah" onClick={() => apiRef.current?.zoom(0.88)} className="pointer-events-auto h-9 w-9 rounded-lg bg-white text-lg font-bold text-slate-800 shadow-md">+</button>
        <button type="button" aria-label="Perkecil denah" onClick={() => apiRef.current?.zoom(1.12)} className="pointer-events-auto h-9 w-9 rounded-lg bg-white text-lg font-bold text-slate-800 shadow-md">−</button>
      </div>
      <div className="pointer-events-none absolute bottom-2 left-2 z-20 rounded-xl border border-slate-200 bg-white/95 px-3 py-2 text-[10px] shadow-md sm:bottom-3 sm:left-3 sm:text-xs">
        <div className="flex gap-3 font-semibold text-slate-700"><span><i className="mr-1 inline-block h-2 w-2 rounded-full bg-green-600" />Kosong</span><span><i className="mr-1 inline-block h-2 w-2 rounded-full bg-red-600" />Terisi</span><span><i className="mr-1 inline-block h-2 w-2 rounded-full bg-yellow-500" />Booked</span></div>
        <p className="mt-1 text-slate-500">{guestMode ? 'WASD jalan · drag untuk melihat' : 'Drag untuk memutar · klik pin untuk memilih'}</p>
      </div>
      <div className="pointer-events-none absolute left-1/2 top-2 z-20 -translate-x-1/2 rounded-full bg-white/85 px-3 py-1 text-[10px] font-bold text-slate-600 shadow sm:text-xs">DIGIDREAMS CAFE &amp; SPACE</div>
    </div>
  );
}
