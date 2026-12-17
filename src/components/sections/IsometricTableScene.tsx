import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { Maximize2, Minimize2, Moon, Move3D, RotateCcw, Sparkles, Sun, ZoomIn, ZoomOut } from 'lucide-react';
import type { CafeTable, TableStatus, TableZoneId } from '../../data/tables';

interface IsometricTableSceneProps {
  tables: CafeTable[];
  activeZone: TableZoneId;
  selectedTableId: string;
  onlyAvailable: boolean;
  defaultNight?: boolean;
  isFullscreen?: boolean;
  onToggleFullscreen?: () => void;
  onSelectTable: (table: CafeTable) => void;
  onWebGLError?: () => void;
}

interface TableMeshRecord {
  id: string;
  tableData: CafeTable;
  group: THREE.Group;
  hitMesh: THREE.Mesh;
  statusRing: THREE.Mesh;
  statusRingMat: THREE.MeshBasicMaterial;
  statusLed: THREE.Mesh;
  statusLedMat: THREE.MeshBasicMaterial;
  selectionHalo: THREE.Mesh;
  badgeSprite: THREE.Sprite;
  badgeMat: THREE.SpriteMaterial;
  baseBadgeY: number;
  occupantGroup: THREE.Group;
}

const CAMERA_PRESETS: Record<TableZoneId, { pos: [number, number, number]; lookAt: [number, number, number] }> = {
  all: { pos: [0, 60, 68], lookAt: [0, 2, 10] },
  meja_utama: { pos: [-36, 26, 6], lookAt: [-18, 2, -2] },
  sofa_l: { pos: [34, 25, 26], lookAt: [18, 2, 10] },
  lesehan: { pos: [34, 25, -28], lookAt: [18, 2, -15] },
  outdoor: { pos: [-4, 24, 58], lookAt: [-4, 1.5, 29] },
};

function getStatusHex(status: TableStatus): string {
  if (status === 'available') return '#10b981';
  if (status === 'occupied') return '#e11d48';
  return '#d97706';
}

function createRingTexture(status: TableStatus): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const stroke = getStatusHex(status);
    ctx.clearRect(0, 0, 256, 256);
    ctx.beginPath();
    ctx.roundRect(10, 10, 236, 236, 36);
    ctx.fillStyle =
      status === 'occupied'
        ? 'rgba(225, 29, 72, 0.11)'
        : status === 'available'
          ? 'rgba(16, 185, 129, 0.09)'
          : 'rgba(217, 119, 6, 0.11)';
    ctx.fill();
    ctx.lineWidth = 6;
    ctx.strokeStyle = stroke;
    if (status === 'booked') ctx.setLineDash([18, 12]);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

function createStatusBadgeTexture(table: CafeTable, isDimmed: boolean, isSelected: boolean): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 440;
  canvas.height = 176;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const isAvail = table.status === 'available';
    const isOcc = table.status === 'occupied';
    const color = getStatusHex(table.status);
    const subText = isAvail
      ? `Kosong • ${table.capacity}P`
      : isOcc
        ? `Dipakai • ${table.occupiedSeats}/${table.capacity}`
        : 'Booked';

    ctx.clearRect(0, 0, 440, 176);
    ctx.globalAlpha = isDimmed ? 0.35 : 1;

    ctx.save();
    ctx.shadowColor = 'rgba(0, 0, 0, 0.38)';
    ctx.shadowBlur = 14;
    ctx.shadowOffsetY = 4;
    ctx.beginPath();
    ctx.roundRect(14, 10, 412, 134, 26);
    ctx.fillStyle = isSelected ? '#0f172a' : 'rgba(15, 23, 42, 0.92)';
    ctx.fill();
    ctx.restore();

    ctx.beginPath();
    ctx.roundRect(14, 10, 412, 134, 26);
    ctx.lineWidth = isSelected ? 5 : 2.5;
    ctx.strokeStyle = isSelected ? '#38bdf8' : 'rgba(148, 163, 184, 0.38)';
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(206, 144);
    ctx.lineTo(220, 166);
    ctx.lineTo(234, 144);
    ctx.closePath();
    ctx.fillStyle = isSelected ? '#0f172a' : 'rgba(15, 23, 42, 0.92)';
    ctx.fill();

    ctx.fillStyle = '#f8fafc';
    ctx.font = '800 36px system-ui, -apple-system, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(table.mapBox.shortLabel, 220, 48);

    ctx.beginPath();
    ctx.roundRect(44, 78, 352, 48, 24);
    ctx.fillStyle = isAvail
      ? 'rgba(16, 185, 129, 0.18)'
      : isOcc
        ? 'rgba(225, 29, 72, 0.2)'
        : 'rgba(217, 119, 6, 0.18)';
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = color;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(82, 102, 8, 0, 2 * Math.PI);
    ctx.fillStyle = color;
    ctx.fill();

    ctx.fillStyle = isAvail ? '#6ee7b7' : isOcc ? '#fda4af' : '#fcd34d';
    ctx.font = '700 25px system-ui, -apple-system, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(subText, 230, 103);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

function createTextCanvasTexture(
  w: number,
  h: number,
  draw: (ctx: CanvasRenderingContext2D) => void,
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (ctx) draw(ctx);
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

function createOfficeChair(): THREE.Group {
  const g = new THREE.Group();
  const seatMat = new THREE.MeshStandardMaterial({ color: '#111827', roughness: 0.6 });
  const stemMat = new THREE.MeshStandardMaterial({ color: '#475569', metalness: 0.8, roughness: 0.3 });
  const baseMat = new THREE.MeshStandardMaterial({ color: '#1e293b', metalness: 0.6, roughness: 0.4 });

  const seat = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.15, 1.4), seatMat);
  seat.position.y = 1.35;
  const back = new THREE.Mesh(new THREE.BoxGeometry(1.3, 1.5, 0.12), seatMat);
  back.position.set(0, 2.1, 0.65);
  back.rotation.x = -0.1;
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 1.3, 8), stemMat);
  stem.position.y = 0.65;
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 0.8, 0.08, 5), baseMat);
  base.position.y = 0.08;

  g.add(seat, back, stem, base);
  return g;
}

function createCampingChair(isDark: boolean): THREE.Group {
  const g = new THREE.Group();
  const clothMat = new THREE.MeshStandardMaterial({ color: isDark ? '#1e293b' : '#334155', roughness: 0.85 });
  const legMat = new THREE.MeshStandardMaterial({ color: '#0f172a', roughness: 0.5 });

  const seat = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.12, 1.3), clothMat);
  seat.position.y = 1.05;
  const back = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.45, 0.12), clothMat);
  back.position.set(0, 1.72, -0.62);
  back.rotation.x = -0.18;
  const leftArm = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.15, 1.2), legMat);
  leftArm.position.set(-0.68, 0.58, 0);
  const rightArm = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.15, 1.2), legMat);
  rightArm.position.set(0.68, 0.58, 0);

  g.add(seat, back, leftArm, rightArm);
  return g;
}

function createLaptopProp(seed: number): THREE.Group {
  const g = new THREE.Group();
  const bodyColors = ['#cbd5e1', '#94a3b8', '#334155'];
  const screenColors = ['#e0f2fe', '#bae6fd', '#cbd5e1'];
  const bodyMat = new THREE.MeshStandardMaterial({
    color: bodyColors[seed % bodyColors.length],
    metalness: 0.78,
    roughness: 0.25,
  });
  const kbMat = new THREE.MeshStandardMaterial({ color: '#0f172a', roughness: 0.45 });

  const base = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.05, 0.78), bodyMat);
  base.position.set(0, 0.025, 0);
  base.castShadow = true;
  const kb = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.02, 0.42), kbMat);
  kb.position.set(0, 0.052, 0.05);

  const lidPivot = new THREE.Group();
  lidPivot.position.set(0, 0.05, 0.37);
  lidPivot.rotation.x = 0.22;
  const lid = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.76, 0.04), bodyMat);
  lid.position.set(0, 0.38, 0);
  const scr = new THREE.Mesh(
    new THREE.PlaneGeometry(1.03, 0.64),
    new THREE.MeshBasicMaterial({ color: screenColors[seed % screenColors.length], side: THREE.DoubleSide }),
  );
  scr.position.set(0, 0.38, -0.024);
  lidPivot.add(lid, scr);

  g.add(base, kb, lidPivot);
  return g;
}

function createStylizedPerson(opts: {
  x: number;
  y: number;
  z: number;
  rotY: number;
  pose: 'chair' | 'sofa' | 'lesehan' | 'camping' | 'stand';
  shirtColor: string;
  isBarista?: boolean;
}): THREE.Group {
  const g = new THREE.Group();
  g.position.set(opts.x, opts.y, opts.z);
  g.rotation.y = opts.rotY;

  const torso = new THREE.Mesh(
    new THREE.BoxGeometry(1.2, 1.3, 0.75),
    new THREE.MeshStandardMaterial({ color: opts.shirtColor, roughness: 0.6 }),
  );
  torso.position.y = 1.7;
  torso.castShadow = true;
  g.add(torso);

  if (opts.isBarista) {
    const apron = new THREE.Mesh(
      new THREE.BoxGeometry(0.9, 1.1, 0.04),
      new THREE.MeshStandardMaterial({ color: '#0f172a' }),
    );
    apron.position.set(0, 1.65, 0.39);
    const badge = new THREE.Mesh(
      new THREE.BoxGeometry(0.35, 0.18, 0.02),
      new THREE.MeshBasicMaterial({ color: '#38bdf8' }),
    );
    badge.position.set(0.2, 1.9, 0.42);
    g.add(apron, badge);
  }

  const head = new THREE.Mesh(
    new THREE.BoxGeometry(0.85, 0.85, 0.85),
    new THREE.MeshStandardMaterial({ color: '#fed7aa', roughness: 0.6 }),
  );
  head.position.y = 2.75;
  head.castShadow = true;
  const hair = new THREE.Mesh(
    new THREE.BoxGeometry(0.95, 0.35, 0.95),
    new THREE.MeshStandardMaterial({ color: '#1e1b18', roughness: 0.8 }),
  );
  hair.position.y = 3.22;
  g.add(head, hair);

  const armGeo = new THREE.BoxGeometry(0.45, 1.1, 0.45);
  const armMat = new THREE.MeshStandardMaterial({ color: opts.shirtColor, roughness: 0.6 });
  const lArm = new THREE.Mesh(armGeo, armMat);
  lArm.position.set(-0.82, 1.85, 0.25);
  lArm.rotation.x = opts.pose === 'stand' ? 0 : -Math.PI / 3.4;
  const rArm = new THREE.Mesh(armGeo, armMat);
  rArm.position.set(0.82, 1.85, 0.25);
  rArm.rotation.x = opts.pose === 'stand' ? 0 : -Math.PI / 3.4;
  g.add(lArm, rArm);

  const legGeo = new THREE.BoxGeometry(0.5, 1.15, 0.5);
  const legMat = new THREE.MeshStandardMaterial({ color: '#0f172a', roughness: 0.7 });
  const lLeg = new THREE.Mesh(legGeo, legMat);
  const rLeg = new THREE.Mesh(legGeo, legMat);
  if (opts.pose === 'stand') {
    lLeg.position.set(-0.3, 0.6, 0);
    rLeg.position.set(0.3, 0.6, 0);
  } else {
    lLeg.position.set(-0.3, 1.0, 0.35);
    rLeg.position.set(0.3, 1.0, 0.35);
    lLeg.rotation.x = -Math.PI / 2.2;
    rLeg.rotation.x = -Math.PI / 2.2;
    if (opts.pose === 'chair') g.position.y += 0.35;
    if (opts.pose === 'sofa') g.position.y += 0.2;
    if (opts.pose === 'camping') g.position.y += 0.22;
  }
  g.add(lLeg, rLeg);

  return g;
}

function buildCafeArchitecture(scene: THREE.Scene, isMobile: boolean): { slidingDoor: THREE.Group } {
  const wallNavy = '#111e38';
  const cyanMat = new THREE.MeshBasicMaterial({ color: '#38bdf8' });

  // 1. Terrazzo Indoor Floor (62 x 52)
  const terrazzoTex = createTextCanvasTexture(isMobile ? 256 : 512, isMobile ? 256 : 512, (ctx) => {
    const size = isMobile ? 256 : 512;
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, size, size);
    const chips = ['#cbd5e1', '#94a3b8', '#e2e8f0', '#64748b', '#334155'];
    for (let i = 0; i < (isMobile ? 160 : 750); i++) {
      ctx.fillStyle = chips[i % chips.length];
      ctx.beginPath();
      ctx.arc(((i * 97) % size), ((i * 53) % size), 1.5 + (i % 3), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.strokeStyle = 'rgba(203, 213, 225, 0.45)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(0, 0, size, size);
  });
  terrazzoTex.wrapS = THREE.RepeatWrapping;
  terrazzoTex.wrapT = THREE.RepeatWrapping;
  terrazzoTex.repeat.set(8, 8);

  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(62, 52),
    new THREE.MeshStandardMaterial({ map: terrazzoTex, roughness: 0.25, metalness: 0.04 }),
  );
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);

  // 2. Indoor Navy Walls + Vertical Ribbing + Cloud Wall Trim
  const wallMat = new THREE.MeshStandardMaterial({ color: wallNavy, roughness: 0.8 });
  const backWall = new THREE.Mesh(new THREE.PlaneGeometry(62, 9.5), wallMat);
  backWall.position.set(0, 4.75, -26);
  backWall.receiveShadow = true;

  const leftWall = new THREE.Mesh(new THREE.PlaneGeometry(52, 9.5), wallMat);
  leftWall.rotation.y = Math.PI / 2;
  leftWall.position.set(-31, 4.75, 0);
  leftWall.receiveShadow = true;

  const rightWall = new THREE.Mesh(new THREE.PlaneGeometry(52, 9.5), wallMat);
  rightWall.rotation.y = -Math.PI / 2;
  rightWall.position.set(31, 4.75, 0);
  rightWall.receiveShadow = true;
  scene.add(backWall, leftWall, rightWall);

  const ribMat = new THREE.MeshStandardMaterial({ color: '#152445', roughness: 0.5 });
  const ribGeo = new THREE.BoxGeometry(0.25, 9.1, 0.38);
  const ribStep = isMobile ? 3.2 : 1.5;
  for (let z = -23; z <= 22; z += ribStep) {
    const rL = new THREE.Mesh(ribGeo, ribMat);
    rL.position.set(-30.85, 4.75, z);
    const rR = new THREE.Mesh(ribGeo, ribMat);
    rR.position.set(30.85, 4.75, z);
    scene.add(rL, rR);
  }

  // Cyan Light Strips along left & right walls
  const neonL = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.16, 46), cyanMat);
  neonL.position.set(-30.6, 3.25, 0);
  const neonR = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.16, 46), cyanMat);
  neonR.position.set(30.6, 3.25, 0);
  scene.add(neonL, neonR);

  // DIGIDREAMS Wall Neon Letters + AC Unit + Left Selfie Mirror
  const signTex = createTextCanvasTexture(640, 128, (ctx) => {
    ctx.fillStyle = '#0b1426';
    ctx.fillRect(0, 0, 640, 128);
    ctx.shadowColor = '#38bdf8';
    ctx.shadowBlur = 18;
    ctx.fillStyle = '#ffffff';
    ctx.font = '800 56px system-ui, -apple-system, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('D I G I D R E A M S', 320, 66);
  });
  const wallSign = new THREE.Mesh(new THREE.PlaneGeometry(14, 2.2), new THREE.MeshBasicMaterial({ map: signTex }));
  wallSign.rotation.y = Math.PI / 2;
  wallSign.position.set(-30.5, 6.6, -1);
  const acUnit = new THREE.Mesh(
    new THREE.BoxGeometry(0.7, 1, 3.6),
    new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.2 }),
  );
  acUnit.position.set(-30.3, 8.2, -1);
  scene.add(wallSign, acUnit);

  // Selfie Mirror Back Left
  const selfieGroup = new THREE.Group();
  selfieGroup.position.set(-30.5, 3.8, -19);
  const mirrorFrame = new THREE.Mesh(
    new THREE.BoxGeometry(0.4, 4.6, 3.4),
    new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.2 }),
  );
  const mirrorGlass = new THREE.Mesh(
    new THREE.BoxGeometry(0.32, 4.2, 3),
    new THREE.MeshStandardMaterial({ color: '#bae6fd', metalness: 0.85, roughness: 0.1 }),
  );
  const selfieTex = createTextCanvasTexture(256, 128, (ctx) => {
    ctx.clearRect(0, 0, 256, 128);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'italic bold 52px cursive, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Selfie', 128, 76);
  });
  const selfieLbl = new THREE.Mesh(
    new THREE.PlaneGeometry(2.4, 1.2),
    new THREE.MeshBasicMaterial({ map: selfieTex, transparent: true }),
  );
  selfieLbl.rotation.y = Math.PI / 2;
  selfieLbl.position.set(0.24, 0.8, 0);
  selfieGroup.add(mirrorFrame, mirrorGlass, selfieLbl);
  scene.add(selfieGroup);

  // 3. Central Pillar, Bookshelf & Water Dispenser
  const pillar = new THREE.Mesh(new THREE.BoxGeometry(2.4, 9.5, 2.4), wallMat);
  pillar.position.set(0, 4.75, 2);
  pillar.castShadow = true;
  scene.add(pillar);

  const rack = new THREE.Group();
  rack.position.set(3.5, 0, 1.5);
  const shelfMat = new THREE.MeshStandardMaterial({ color: '#e2d0b5', roughness: 0.4 });
  const goldMat = new THREE.MeshStandardMaterial({ color: '#d4af37', metalness: 0.8, roughness: 0.3 });
  for (let i = 1; i <= 4; i++) {
    const sh = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.08, 4.2), shelfMat);
    sh.position.y = 1.35 * i;
    rack.add(sh);
  }
  [
    [-0.55, -2],
    [0.55, -2],
    [-0.55, 2],
    [0.55, 2],
  ].forEach(([px, pz]) => {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 5.5, 8), goldMat);
    post.position.set(px, 2.75, pz);
    rack.add(post);
  });
  const gallon = new THREE.Mesh(
    new THREE.CylinderGeometry(0.18, 0.28, 0.7, 12),
    new THREE.MeshStandardMaterial({ color: '#bae6fd', roughness: 0.15 }),
  );
  gallon.position.set(0, 4.4, -0.8);
  rack.add(gallon);
  scene.add(rack);

  // 4. Raised Lesehan Vinyl Panggung (24 x 1 x 18 at (18, 0.5, -16)) + 3 Mountain Paintings
  const panggung = new THREE.Mesh(
    new THREE.BoxGeometry(24, 1, 18),
    new THREE.MeshStandardMaterial({ color: '#f1f5f9', roughness: 0.35 }),
  );
  panggung.position.set(18, 0.5, -16);
  panggung.receiveShadow = true;
  const panggungRim = new THREE.Mesh(new THREE.BoxGeometry(24.2, 0.6, 18.2), wallMat);
  panggungRim.position.set(18, 0.3, -16);
  const stairs = new THREE.Mesh(
    new THREE.BoxGeometry(3.6, 0.5, 3),
    new THREE.MeshStandardMaterial({ color: '#cbd5e1' }),
  );
  stairs.position.set(5.5, 0.25, -8);
  scene.add(panggung, panggungRim, stairs);

  for (let t = 0; t < 3; t++) {
    const artTex = createTextCanvasTexture(256, 360, (ctx) => {
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(0, 0, 256, 360);
      ctx.fillStyle = t === 1 ? '#ef4444' : '#cbd5e1';
      ctx.beginPath();
      ctx.arc(t === 1 ? 128 : t === 0 ? 170 : 86, 115, t === 1 ? 42 : 34, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#334155';
      ctx.beginPath();
      ctx.moveTo(0, 360);
      ctx.lineTo(0, 270);
      ctx.lineTo(95, 190);
      ctx.lineTo(175, 240);
      ctx.lineTo(256, 210);
      ctx.lineTo(256, 360);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = 6;
      ctx.strokeRect(3, 3, 250, 354);
    });
    const painting = new THREE.Mesh(
      new THREE.PlaneGeometry(3.6, 4.8),
      new THREE.MeshBasicMaterial({ map: artTex }),
    );
    painting.position.set(11.5 + 4.8 * t, 5.8, -25.85);
    scene.add(painting);
  }

  // 5. Blue-White L-Shaped Sofa Booth + Cloud Logo Plaques
  const sofaGroup = new THREE.Group();
  const baseMat = new THREE.MeshStandardMaterial({ color: wallNavy, roughness: 0.7 });
  const backWhiteMat = new THREE.MeshStandardMaterial({ color: '#f8fafc', roughness: 0.35 });
  const cushionMat = new THREE.MeshStandardMaterial({ color: '#1d4ed8', roughness: 0.55 });

  const sTopBase = new THREE.Mesh(new THREE.BoxGeometry(19.2, 1.1, 3.8), baseMat);
  sTopBase.position.set(20.6, 0.55, -3.8);
  const sTopBack = new THREE.Mesh(new THREE.BoxGeometry(19.2, 2.4, 0.85), backWhiteMat);
  sTopBack.position.set(20.6, 2, -5.3);
  sofaGroup.add(sTopBase, sTopBack);

  [13.8, 19.2, 24.4].forEach((sx) => {
    const csh = new THREE.Mesh(new THREE.BoxGeometry(4.9, 0.28, 2.85), cushionMat);
    csh.position.set(sx, 1.22, -3.35);
    sofaGroup.add(csh);
  });

  const sSideBase = new THREE.Mesh(new THREE.BoxGeometry(3.8, 1.1, 16.2), baseMat);
  sSideBase.position.set(28.3, 0.55, 2.4);
  const sSideBack = new THREE.Mesh(new THREE.BoxGeometry(0.85, 2.4, 16.2), backWhiteMat);
  sSideBack.position.set(29.8, 2, 2.4);
  sofaGroup.add(sSideBase, sSideBack);

  [-3.35, 1.6, 6.8].forEach((sz) => {
    const csh = new THREE.Mesh(new THREE.BoxGeometry(2.85, 0.28, 4.7), cushionMat);
    csh.position.set(27.85, 1.22, sz);
    sofaGroup.add(csh);
  });
  scene.add(sofaGroup);

  const cloudTex = createTextCanvasTexture(512, 256, (ctx) => {
    const grad = ctx.createLinearGradient(0, 0, 512, 256);
    grad.addColorStop(0, '#0284c7');
    grad.addColorStop(1, '#0369a1');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 256);
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(130, 128, 30, 0, Math.PI * 2);
    ctx.arc(165, 115, 24, 0, Math.PI * 2);
    ctx.arc(195, 128, 20, 0, Math.PI * 2);
    ctx.fill();
    ctx.font = 'bold 44px sans-serif';
    ctx.fillText('digidreams', 230, 136);
    ctx.font = '300 24px sans-serif';
    ctx.fillStyle = '#bae6fd';
    ctx.fillText('s p a c e', 235, 172);
  });
  [-1, 1].forEach((dir) => {
    const plaque = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 2.2), new THREE.MeshBasicMaterial({ map: cloudTex }));
    plaque.rotation.y = -Math.PI / 2;
    plaque.position.set(30.75, 6.2, 9 + 2.3 * dir);
    scene.add(plaque);
  });

  // 6. Sticky-Note Wall Board ("How do you feel today?")
  const stickyTex = createTextCanvasTexture(512, 640, (ctx) => {
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, 512, 640);
    ctx.fillStyle = wallNavy;
    ctx.fillRect(0, 0, 512, 64);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 26px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('How do you feel today?', 256, 42);
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(280, 110, 170, 220);
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 48px sans-serif';
    ctx.fillText('DO', 365, 190);
    ctx.fillText('IT', 365, 250);
    [
      ['#fef08a', 60, 110],
      ['#fbcfe8', 165, 140],
      ['#bbf7d0', 70, 250],
      ['#fed7aa', 175, 290],
      ['#bae6fd', 100, 400],
      ['#fef08a', 260, 390],
    ].forEach(([c, nx, ny]) => {
      ctx.fillStyle = String(c);
      ctx.fillRect(Number(nx), Number(ny), 85, 85);
    });
  });
  const stickyGroup = new THREE.Group();
  stickyGroup.position.set(8, 0, 12.2);
  const boardFront = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 4.5), new THREE.MeshBasicMaterial({ map: stickyTex }));
  boardFront.position.y = 3.2;
  const boardFrame = new THREE.Mesh(
    new THREE.BoxGeometry(3.7, 4.6, 0.15),
    new THREE.MeshStandardMaterial({ color: '#f8fafc', roughness: 0.3 }),
  );
  boardFrame.position.y = 3.2;
  stickyGroup.add(boardFront, boardFrame);
  scene.add(stickyGroup);

  // 7. Reception / Bar Counter (L-Shaped) at (23.5, 0, 21) + Barista
  const barGroup = new THREE.Group();
  barGroup.position.set(23.5, 0, 21);
  const barWhite = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.25 });
  const barNavy = new THREE.MeshStandardMaterial({ color: wallNavy, roughness: 0.45 });
  const counterFront = new THREE.Mesh(new THREE.BoxGeometry(11.4, 3.55, 0.8), barNavy);
  counterFront.position.set(-0.2, 1.775, -2.5);
  const counterTop = new THREE.Mesh(new THREE.BoxGeometry(11.8, 0.24, 1.45), barWhite);
  counterTop.position.set(-0.2, 3.65, -2.42);
  const counterSide = new THREE.Mesh(new THREE.BoxGeometry(0.8, 3.55, 6.8), barNavy);
  counterSide.position.set(-5.5, 1.775, 0.5);
  const recTex = createTextCanvasTexture(512, 128, (ctx) => {
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, 512, 128);
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 4;
    ctx.strokeRect(8, 8, 496, 112);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 42px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('RECEPTION', 256, 56);
    ctx.fillStyle = '#38bdf8';
    ctx.font = '600 20px sans-serif';
    ctx.fillText('DIGIDREAMS SPACE', 256, 94);
  });
  const recSign = new THREE.Mesh(new THREE.PlaneGeometry(5.2, 1.3), new THREE.MeshBasicMaterial({ map: recTex }));
  recSign.rotation.y = Math.PI;
  recSign.position.set(0, 1.95, -2.96);

  const posScreen = new THREE.Mesh(
    new THREE.BoxGeometry(2.1, 1.3, 0.1),
    new THREE.MeshStandardMaterial({ color: '#0f172a' }),
  );
  posScreen.position.set(0.4, 3.65, -1.25);
  const posDisplay = new THREE.Mesh(
    new THREE.PlaneGeometry(1.9, 1.12),
    new THREE.MeshBasicMaterial({ color: '#38bdf8' }),
  );
  posDisplay.position.set(0.4, 3.65, -1.19);

  const barista = createStylizedPerson({
    x: 0.4,
    y: 0,
    z: 1.6,
    rotY: Math.PI,
    pose: 'stand',
    shirtColor: '#0284c7',
    isBarista: true,
  });
  barGroup.add(counterFront, counterTop, counterSide, recSign, posScreen, posDisplay, barista);
  scene.add(barGroup);

  // 8. Glass Partition + Sliding Door ("PINTU GESER • MASUK") + Semi-Outdoor (2 Meja)
  const glassMat = new THREE.MeshStandardMaterial({
    color: '#bae6fd',
    roughness: 0.08,
    metalness: 0.45,
    transparent: true,
    opacity: 0.25,
    side: THREE.DoubleSide,
  });
  const frameDarkMat = new THREE.MeshStandardMaterial({ color: '#0f172a', roughness: 0.35 });

  // Right Reception Front Glass Wall (z = 26, x: 12.5..31)
  const frontGlass = new THREE.Mesh(new THREE.PlaneGeometry(18.5, 8.5), glassMat);
  frontGlass.position.set(21.75, 4.25, 26);
  scene.add(frontGlass);
  [12.5, 18.5, 24.8, 31].forEach((gx) => {
    const mullion = new THREE.Mesh(new THREE.BoxGeometry(0.26, 8.5, 0.26), frameDarkMat);
    mullion.position.set(gx, 4.25, 26);
    scene.add(mullion);
  });

  // Back wall between Indoor & Semi-Outdoor (z = 15, x: -31..12.5)
  const semiBackGlass = new THREE.Mesh(new THREE.PlaneGeometry(43.5, 8.2), glassMat);
  semiBackGlass.position.set(-9.25, 4.1, 15);
  scene.add(semiBackGlass);
  [-31, -22, -13, -4, 5, 12.5].forEach((gx) => {
    const mullion = new THREE.Mesh(new THREE.BoxGeometry(0.28, 8.2, 0.28), frameDarkMat);
    mullion.position.set(gx, 4.1, 15);
    scene.add(mullion);
  });

  const semiBannerTex = createTextCanvasTexture(512, 96, (ctx) => {
    ctx.fillStyle = 'rgba(15, 23, 42, 0.92)';
    ctx.fillRect(0, 0, 512, 96);
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.5)';
    ctx.lineWidth = 3;
    ctx.strokeRect(4, 4, 504, 88);
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 30px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('SEMI-OUTDOOR (2 MEJA)', 256, 48);
  });
  const semiBanner = new THREE.Mesh(
    new THREE.PlaneGeometry(6.8, 1.28),
    new THREE.MeshBasicMaterial({ map: semiBannerTex, side: THREE.DoubleSide }),
  );
  semiBanner.position.set(-9.25, 7.2, 15.16);
  scene.add(semiBanner);

  // Sliding Door Pivot at (12.32, 0, 18.3)
  const doorTex = createTextCanvasTexture(360, 84, (ctx) => {
    ctx.fillStyle = 'rgba(15, 23, 42, 0.94)';
    ctx.beginPath();
    ctx.roundRect(4, 4, 352, 76, 14);
    ctx.fill();
    ctx.fillStyle = '#f8fafc';
    ctx.font = '800 24px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('PINTU GESER • MASUK', 180, 42);
  });
  const doorSign = new THREE.Mesh(
    new THREE.PlaneGeometry(3.5, 0.82),
    new THREE.MeshBasicMaterial({ map: doorTex, side: THREE.DoubleSide, transparent: true }),
  );
  doorSign.rotation.y = -Math.PI / 2;
  doorSign.position.set(12.32, 7.1, 18.3);
  scene.add(doorSign);

  const slidingDoor = new THREE.Group();
  slidingDoor.position.set(12.32, 0, 18.3);
  const doorGlass = new THREE.Mesh(
    new THREE.BoxGeometry(0.08, 5.85, 4.3),
    new THREE.MeshStandardMaterial({
      color: '#93c5fd',
      roughness: 0.08,
      metalness: 0.45,
      transparent: true,
      opacity: 0.38,
    }),
  );
  doorGlass.position.y = 3.05;
  slidingDoor.add(doorGlass);
  scene.add(slidingDoor);

  // Semi-Outdoor Floor Tiles
  const semiTileTex = createTextCanvasTexture(256, 256, (ctx) => {
    ctx.fillStyle = '#e7e0d4';
    ctx.fillRect(0, 0, 256, 256);
    ctx.strokeStyle = 'rgba(120, 113, 108, 0.25)';
    ctx.lineWidth = 2;
    for (let p = 0; p <= 256; p += 64) {
      ctx.beginPath();
      ctx.moveTo(p, 0);
      ctx.lineTo(p, 256);
      ctx.moveTo(0, p);
      ctx.lineTo(256, p);
      ctx.stroke();
    }
  });
  semiTileTex.wrapS = THREE.RepeatWrapping;
  semiTileTex.wrapT = THREE.RepeatWrapping;
  semiTileTex.repeat.set(8, 2);
  const semiFloor = new THREE.Mesh(
    new THREE.BoxGeometry(43.3, 0.14, 11),
    new THREE.MeshStandardMaterial({ map: semiTileTex, roughness: 0.55 }),
  );
  semiFloor.position.set(-9.25, 0.07, 20.5);
  semiFloor.receiveShadow = true;
  scene.add(semiFloor);

  // Wood Entrance Steps
  const stepMat = new THREE.MeshStandardMaterial({ color: '#d6a87c', roughness: 0.65 });
  const step1 = new THREE.Mesh(new THREE.BoxGeometry(62, 0.22, 1.3), stepMat);
  step1.position.set(0, 0.11, 26.6);
  const step2 = new THREE.Mesh(new THREE.BoxGeometry(62, 0.11, 1.3), stepMat);
  step2.position.set(0, 0.055, 27.9);
  scene.add(step1, step2);

  // 9. Outdoor Depan Paving & Trotoar + Black-White Curbs
  const pavingTex = createTextCanvasTexture(256, 256, (ctx) => {
    ctx.fillStyle = '#8a796d';
    ctx.fillRect(0, 0, 256, 256);
    for (let row = 0; row < 8; row++) {
      const off = (row % 2) * 16;
      for (let col = -1; col < 8; col++) {
        ctx.fillStyle = (row + col) % 3 === 0 ? '#7e6e62' : '#968579';
        ctx.fillRect(col * 32 + off + 1, row * 32 + 1, 30, 30);
      }
    }
  });
  pavingTex.wrapS = THREE.RepeatWrapping;
  pavingTex.wrapT = THREE.RepeatWrapping;
  pavingTex.repeat.set(10, 3);
  const pavingFloor = new THREE.Mesh(
    new THREE.BoxGeometry(64, 0.08, 13.5),
    new THREE.MeshStandardMaterial({ map: pavingTex, roughness: 0.85 }),
  );
  pavingFloor.position.set(0, 0.02, 35.2);
  pavingFloor.receiveShadow = true;
  scene.add(pavingFloor);

  for (let cx = -30; cx <= 30; cx += 4) {
    const even = ((cx + 30) / 4) % 2 === 0;
    const curb = new THREE.Mesh(
      new THREE.BoxGeometry(3.9, 0.35, 0.55),
      new THREE.MeshStandardMaterial({ color: even ? '#1e293b' : '#f1f5f9', roughness: 0.8 }),
    );
    curb.position.set(cx, 0.175, 41.8);
    scene.add(curb);
  }

  const addGroundLabel = (text: string, x: number, z: number) => {
    const tex = createTextCanvasTexture(480, 76, (ctx) => {
      ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
      ctx.beginPath();
      ctx.roundRect(4, 4, 472, 68, 16);
      ctx.fill();
      ctx.fillStyle = '#f8fafc';
      ctx.font = '700 25px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(text, 240, 38);
    });
    const plane = new THREE.Mesh(
      new THREE.PlaneGeometry(7.6, 1.2),
      new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false }),
    );
    plane.rotation.x = -Math.PI / 2;
    plane.position.set(x, 0.12, z);
    scene.add(plane);
  };
  addGroundLabel('OUTDOOR DEPAN (2 MEJA)', -11.2, 28.9);
  addGroundLabel('AREA TROTOAR (3 MEJA)', 4, 40.8);

  // Wooden vertical louvers flanking Semi-Outdoor + Entrance Side Pot Plant
  const louverMat = new THREE.MeshStandardMaterial({ color: '#8b6b4a', roughness: 0.7 });
  [-30.4, 11.9].forEach((lx) => {
    for (let s = 0; s < 3; s++) {
      const slat = new THREE.Mesh(new THREE.BoxGeometry(0.16, 7.6, 1.35), louverMat);
      slat.position.set(lx + (lx < 0 ? 0.22 * s : -0.22 * s), 3.9, 25.3);
      scene.add(slat);
    }
  });

  // Standing Mirror beside Sofa L + 3 White Wall Panels beside Lesehan + Reception Gold Pendant Lamp
  const standMirrorGroup = new THREE.Group();
  standMirrorGroup.position.set(29.8, 0, 13.5);
  const standFrame = new THREE.Mesh(
    new THREE.BoxGeometry(0.3, 5.2, 2.2),
    new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.2 }),
  );
  standFrame.position.y = 2.6;
  standFrame.rotation.y = -0.15;
  const standGlass = new THREE.Mesh(
    new THREE.PlaneGeometry(1.8, 4.6),
    new THREE.MeshStandardMaterial({ color: '#bae6fd', metalness: 0.9, roughness: 0.08 }),
  );
  standGlass.rotation.y = -Math.PI / 2;
  standGlass.position.set(-0.16, 2.6, 0);
  standMirrorGroup.add(standFrame, standGlass);
  scene.add(standMirrorGroup);

  for (let p = 0; p < 3; p++) {
    const panel = new THREE.Mesh(
      new THREE.BoxGeometry(0.12, 5.4, 2.6),
      new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.2 }),
    );
    panel.position.set(30.8, 5.2, -21 + 3.4 * p);
    scene.add(panel);
  }

  const lampStem = new THREE.Mesh(
    new THREE.CylinderGeometry(0.32, 0.36, 0.1, 16),
    new THREE.MeshStandardMaterial({ color: '#0f172a', roughness: 0.4 }),
  );
  lampStem.position.set(20.3, 3.82, 18.58);
  const lampShade = new THREE.Mesh(
    new THREE.SphereGeometry(0.26, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2),
    new THREE.MeshStandardMaterial({ color: '#fbbf24', metalness: 0.85, roughness: 0.2 }),
  );
  lampShade.position.set(20.3, 3.86, 18.58);
  const recPlantPot = new THREE.Mesh(
    new THREE.CylinderGeometry(0.85, 0.65, 1.7, 16),
    new THREE.MeshStandardMaterial({ color: '#334155', roughness: 0.35 }),
  );
  recPlantPot.position.set(29.7, 0.85, 18.6);
  const recPlantLeaf = new THREE.Mesh(
    new THREE.DodecahedronGeometry(1.45, 0),
    new THREE.MeshStandardMaterial({ color: '#15803d', roughness: 0.65 }),
  );
  recPlantLeaf.position.set(29.7, 3, 18.6);
  scene.add(lampStem, lampShade, recPlantPot, recPlantLeaf);

  // Decorative Green Potted Plants
  [
    [-28.5, 13],
    [11, 13.2],
    [-22, -18],
    [-29.2, 24.4],
    [10.6, 24.4],
  ].forEach(([px, pz]) => {
    const pot = new THREE.Mesh(
      new THREE.CylinderGeometry(0.65, 0.45, 1.3, 12),
      new THREE.MeshStandardMaterial({ color: '#f8fafc', roughness: 0.3 }),
    );
    pot.position.set(px, 0.65, pz);
    const foliage = new THREE.Mesh(
      new THREE.DodecahedronGeometry(1.1, 0),
      new THREE.MeshStandardMaterial({ color: '#15803d', roughness: 0.65 }),
    );
    foliage.position.set(px, 1.85, pz);
    scene.add(pot, foliage);
  });

  return { slidingDoor };
}

function buildTableMesh(table: CafeTable, isSelected: boolean, isDimmed: boolean): TableMeshRecord {
  const { x, y, z, type, isDarkCamping } = table.scene3d;
  const group = new THREE.Group();
  group.position.set(x, y, z);

  const statusHex = getStatusHex(table.status);
  const ringDims: [number, number] =
    type === 'coworking'
      ? [9.2, 6.2]
      : type === 'lesehan'
        ? [8.4, 4.6]
        : type === 'camping'
          ? [7.2, 4.4]
          : [4.6, 4.4];

  const statusRingMat = new THREE.MeshBasicMaterial({
    map: createRingTexture(table.status),
    side: THREE.DoubleSide,
    transparent: true,
    depthWrite: false,
  });
  const statusRing = new THREE.Mesh(new THREE.PlaneGeometry(ringDims[0], ringDims[1]), statusRingMat);
  statusRing.rotation.x = -Math.PI / 2;
  statusRing.position.y = type === 'lesehan' ? 1.04 : 0.05;
  group.add(statusRing);

  const selectionHalo = new THREE.Mesh(
    new THREE.RingGeometry(Math.max(ringDims[0], ringDims[1]) * 0.48, Math.max(ringDims[0], ringDims[1]) * 0.56, 32),
    new THREE.MeshBasicMaterial({ color: '#38bdf8', side: THREE.DoubleSide, transparent: true, opacity: 0.9 }),
  );
  selectionHalo.rotation.x = -Math.PI / 2;
  selectionHalo.position.y = type === 'lesehan' ? 1.06 : 0.08;
  selectionHalo.visible = isSelected;
  group.add(selectionHalo);

  const statusLedMat = new THREE.MeshBasicMaterial({ color: statusHex });
  let statusLed: THREE.Mesh;

  if (type === 'coworking') {
    const top = new THREE.Mesh(
      new THREE.BoxGeometry(8, 0.32, 3.6),
      new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.18 }),
    );
    top.position.y = 2.4;
    top.castShadow = true;
    top.receiveShadow = true;
    group.add(top);

    const legMat = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.3 });
    [
      [-3.6, -1.5],
      [3.6, -1.5],
      [-3.6, 1.5],
      [3.6, 1.5],
    ].forEach(([lx, lz]) => {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.2, 2.4, 0.2), legMat);
      leg.position.set(lx, 1.2, lz);
      group.add(leg);
    });
    statusLed = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.06, 0.36), statusLedMat);
    statusLed.position.set(0, 2.58, 0);
    group.add(statusLed);

    [
      [-2.4, -2.4, 0],
      [2.4, -2.4, 0],
      [-2.4, 2.4, Math.PI],
      [2.4, 2.4, Math.PI],
    ].forEach(([cx, cz, ry]) => {
      const ch = createOfficeChair();
      ch.position.set(cx, 0, cz);
      ch.rotation.y = ry;
      group.add(ch);
    });
  } else if (type === 'sofa') {
    const top = new THREE.Mesh(
      new THREE.BoxGeometry(3.2, 0.22, 2.8),
      new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.2 }),
    );
    top.position.y = 2.2;
    top.castShadow = true;
    const pole = new THREE.Mesh(
      new THREE.CylinderGeometry(0.14, 0.14, 2.2, 12),
      new THREE.MeshStandardMaterial({ color: '#0f172a', roughness: 0.3 }),
    );
    pole.position.y = 1.1;
    const base = new THREE.Mesh(
      new THREE.BoxGeometry(1.4, 0.06, 1.4),
      new THREE.MeshStandardMaterial({ color: '#0f172a', roughness: 0.3 }),
    );
    base.position.y = 0.03;
    statusLed = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.05, 0.24), statusLedMat);
    statusLed.position.set(0, 2.33, 0);
    group.add(top, pole, base, statusLed);

    const oppChair = new THREE.Group();
    const sMat = new THREE.MeshStandardMaterial({ color: '#f8fafc', roughness: 0.3 });
    const cSeat = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.1, 1.2), sMat);
    cSeat.position.y = 1.2;
    const cBack = new THREE.Mesh(new THREE.BoxGeometry(1.2, 1.2, 0.08), sMat);
    cBack.position.set(0, 1.8, -0.55);
    oppChair.add(cSeat, cBack);
    if (table.id === '7') {
      oppChair.position.set(-2.3, 0, 0);
      oppChair.rotation.y = Math.PI / 2;
    } else {
      oppChair.position.set(0, 0, 2.3);
      oppChair.rotation.y = Math.PI;
    }
    group.add(oppChair);
  } else if (type === 'lesehan') {
    const top = new THREE.Mesh(
      new THREE.BoxGeometry(7.2, 0.22, 2.4),
      new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.2 }),
    );
    top.position.y = 1.8;
    top.castShadow = true;
    const body = new THREE.Mesh(
      new THREE.BoxGeometry(6.8, 0.75, 2),
      new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.3 }),
    );
    body.position.y = 1.38;
    statusLed = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.05, 0.26), statusLedMat);
    statusLed.position.set(0, 1.93, 0);
    group.add(top, body, statusLed);

    const cushMat = new THREE.MeshStandardMaterial({ color: '#64748b', roughness: 0.85 });
    [-2.2, 0, 2.2].forEach((lx) => {
      [-1.6, 1.6].forEach((lz) => {
        const cush = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.7, 0.2, 16), cushMat);
        cush.position.set(lx, 1.1, lz);
        group.add(cush);
      });
    });
  } else {
    const top = new THREE.Mesh(
      new THREE.BoxGeometry(3.4, 0.16, 2.2),
      new THREE.MeshStandardMaterial({ color: isDarkCamping ? '#334155' : '#d6b28d', roughness: 0.45 }),
    );
    top.position.y = 1.55;
    top.castShadow = true;
    const legMat = new THREE.MeshStandardMaterial({ color: '#0f172a', roughness: 0.5 });
    [
      [-1.4, -0.8],
      [1.4, -0.8],
      [-1.4, 0.8],
      [1.4, 0.8],
    ].forEach(([lx, lz]) => {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.55, 8), legMat);
      leg.position.set(lx, 0.77, lz);
      group.add(leg);
    });
    statusLed = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.05, 0.24), statusLedMat);
    statusLed.position.set(0, 1.65, 0);
    group.add(top, statusLed);

    [
      [-2.5, 0, Math.PI / 2],
      [2.5, 0, -Math.PI / 2],
    ].forEach(([cx, cz, ry]) => {
      const ch = createCampingChair(!!isDarkCamping);
      ch.position.set(cx, 0, cz);
      ch.rotation.y = ry;
      group.add(ch);
    });
  }

  // Floating Badge Sprite
  const baseBadgeY = type === 'lesehan' ? 5.55 : type === 'camping' ? 4.45 : 5.25;
  const badgeMat = new THREE.SpriteMaterial({
    map: createStatusBadgeTexture(table, isDimmed, isSelected),
    transparent: true,
    depthWrite: false,
  });
  const badgeSprite = new THREE.Sprite(badgeMat);
  badgeSprite.scale.set(5.3, 2.2, 1);
  badgeSprite.position.set(0, baseBadgeY, 0);
  group.add(badgeSprite);

  // Raycast Invisible Hit Box
  const hitSize: [number, number, number] =
    type === 'sofa' ? [5.2, 6.4, 5.2] : type === 'camping' ? [7.2, 5.6, 4.8] : [8.6, 6.4, 6];
  const hitMesh = new THREE.Mesh(
    new THREE.BoxGeometry(hitSize[0], hitSize[1], hitSize[2]),
    new THREE.MeshBasicMaterial({ visible: false }),
  );
  hitMesh.position.y = type === 'camping' ? 2.8 : 3.2;
  hitMesh.userData = { tableId: table.id };
  group.add(hitMesh);

  const occupantGroup = new THREE.Group();
  group.add(occupantGroup);

  return {
    id: table.id,
    tableData: table,
    group,
    hitMesh,
    statusRing,
    statusRingMat,
    statusLed,
    statusLedMat,
    selectionHalo,
    badgeSprite,
    badgeMat,
    baseBadgeY,
    occupantGroup,
  };
}

function populateOccupants(record: TableMeshRecord) {
  record.occupantGroup.clear();
  if (record.tableData.status !== 'occupied') return;

  const count = Math.max(1, Math.min(record.tableData.occupiedSeats || 1, record.tableData.capacity));
  const shirts = ['#1e293b', '#334155', '#1d4ed8', '#0284c7', '#475569'];
  const type = record.tableData.scene3d.type;

  const slots: Array<{
    x: number;
    y: number;
    z: number;
    ry: number;
    pose: 'chair' | 'sofa' | 'lesehan' | 'camping';
    px: number;
    py: number;
    pz: number;
  }> =
    type === 'coworking'
      ? [
          { x: -2.4, y: 0, z: -2.4, ry: 0, pose: 'chair', px: -2.4, py: 2.58, pz: -0.95 },
          { x: 2.4, y: 0, z: -2.4, ry: 0, pose: 'chair', px: 2.4, py: 2.58, pz: -0.95 },
          { x: -2.4, y: 0, z: 2.4, ry: Math.PI, pose: 'chair', px: -2.4, py: 2.58, pz: 0.95 },
          { x: 2.4, y: 0, z: 2.4, ry: Math.PI, pose: 'chair', px: 2.4, py: 2.58, pz: 0.95 },
        ]
      : type === 'sofa'
        ? record.id === '7'
          ? [
              { x: 3.1, y: 0, z: -0.8, ry: -Math.PI / 2, pose: 'sofa', px: 0.72, py: 2.31, pz: -0.68 },
              { x: -2.3, y: 0, z: 0, ry: Math.PI / 2, pose: 'chair', px: -0.75, py: 2.31, pz: 0 },
              { x: 3.1, y: 0, z: 0.9, ry: -Math.PI / 2, pose: 'sofa', px: 0.72, py: 2.31, pz: 0.68 },
              { x: 0, y: 0, z: -2.3, ry: 0, pose: 'sofa', px: 0, py: 2.31, pz: -0.78 },
            ]
          : [
              { x: -0.9, y: 0, z: -3.2, ry: 0, pose: 'sofa', px: -0.72, py: 2.31, pz: -0.62 },
              { x: 0, y: 0, z: 2.3, ry: Math.PI, pose: 'chair', px: -0.25, py: 2.31, pz: 0.62 },
              { x: 0.9, y: 0, z: -3.2, ry: 0, pose: 'sofa', px: 0.72, py: 2.31, pz: -0.62 },
              { x: 1.4, y: 0, z: 2.3, ry: Math.PI, pose: 'chair', px: 0.85, py: 2.31, pz: 0.62 },
            ]
        : type === 'lesehan'
          ? [
              { x: -2, y: 1, z: -1.6, ry: 0, pose: 'lesehan', px: -2, py: 1.91, pz: -0.52 },
              { x: 0, y: 1, z: 1.6, ry: Math.PI, pose: 'lesehan', px: 0, py: 1.91, pz: 0.52 },
              { x: 2, y: 1, z: -1.6, ry: 0, pose: 'lesehan', px: 2, py: 1.91, pz: -0.52 },
              { x: -2, y: 1, z: 1.6, ry: Math.PI, pose: 'lesehan', px: -2, py: 1.91, pz: 0.52 },
              { x: 0, y: 1, z: -1.6, ry: 0, pose: 'lesehan', px: 0, py: 1.91, pz: -0.52 },
              { x: 2, y: 1, z: 1.6, ry: Math.PI, pose: 'lesehan', px: 2, py: 1.91, pz: 0.52 },
            ]
          : [
              { x: -2.5, y: 0, z: 0, ry: Math.PI / 2, pose: 'camping', px: -0.95, py: 1.63, pz: 0 },
              { x: 2.5, y: 0, z: 0, ry: -Math.PI / 2, pose: 'camping', px: 0.95, py: 1.63, pz: 0 },
              { x: 0, y: 0, z: -2.05, ry: 0, pose: 'camping', px: 0, py: 1.63, pz: -0.58 },
              { x: 0, y: 0, z: 2.05, ry: Math.PI, pose: 'camping', px: 0, py: 1.63, pz: 0.58 },
            ];

  for (let i = 0; i < Math.min(count, slots.length); i++) {
    const s = slots[i];
    const seed = record.tableData.number + i;
    const person = createStylizedPerson({
      x: s.x,
      y: s.y,
      z: s.z,
      rotY: s.ry,
      pose: s.pose,
      shirtColor: shirts[seed % shirts.length],
    });
    const laptop = createLaptopProp(seed);
    laptop.position.set(s.px, s.py, s.pz);
    laptop.rotation.y = s.ry;
    record.occupantGroup.add(person, laptop);
  }
}

export default function IsometricTableScene({
  tables,
  activeZone,
  selectedTableId,
  onlyAvailable,
  defaultNight = false,
  isFullscreen = false,
  onToggleFullscreen,
  onSelectTable,
  onWebGLError,
}: IsometricTableSceneProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [lightingOverride, setLightingOverride] = useState<boolean | null>(null);
  const nightMode = lightingOverride ?? defaultNight;

  const tablesRef = useRef(tables);
  const onSelectRef = useRef(onSelectTable);
  const onErrorRef = useRef(onWebGLError);

  useEffect(() => {
    tablesRef.current = tables;
    onSelectRef.current = onSelectTable;
    onErrorRef.current = onWebGLError;
  }, [tables, onSelectTable, onWebGLError]);

  const sceneCtxRef = useRef<{
    scene: THREE.Scene;
    camera: THREE.PerspectiveCamera;
    controls: OrbitControls;
    renderer: THREE.WebGLRenderer;
    ambient: THREE.HemisphereLight;
    sun: THREE.DirectionalLight;
    coveLights: THREE.PointLight[];
    barLight: THREE.PointLight | null;
    records: TableMeshRecord[];
    camAnim: { pos: THREE.Vector3; lookAt: THREE.Vector3; active: boolean };
  } | null>(null);

  // Initialize Three.js WebGL Architecture Once
  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    } catch {
      onErrorRef.current?.();
      return;
    }

    const isMobile = window.innerWidth <= 768;
    const width = container.clientWidth || 720;
    const height = container.clientHeight || 480;

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2));
    renderer.shadowMap.enabled = !isMobile;
    if (!isMobile) renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#eef2f6');

    const camera = new THREE.PerspectiveCamera(width < 520 ? 52 : 42, width / Math.max(height, 1), 1, 1000);
    const initialCam = CAMERA_PRESETS.all;
    camera.position.set(...initialCam.pos);

    const controls = new OrbitControls(camera, canvas);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.maxPolarAngle = Math.PI / 2 - 0.05;
    controls.minDistance = 16;
    controls.maxDistance = 120;
    controls.target.set(...initialCam.lookAt);

    const camAnim = {
      pos: new THREE.Vector3(...initialCam.pos),
      lookAt: new THREE.Vector3(...initialCam.lookAt),
      active: false,
    };
    controls.addEventListener('start', () => {
      camAnim.active = false;
    });

    // Studio & Daylight Lighting
    const ambient = new THREE.HemisphereLight('#ffffff', '#cbd5e1', 1.25);
    scene.add(ambient);

    const sun = new THREE.DirectionalLight('#fffbeb', 1.45);
    sun.position.set(28, 58, 42);
    if (!isMobile) {
      sun.castShadow = true;
      sun.shadow.mapSize.set(2048, 2048);
      sun.shadow.camera.near = 10;
      sun.shadow.camera.far = 160;
      sun.shadow.camera.left = -45;
      sun.shadow.camera.right = 45;
      sun.shadow.camera.top = 45;
      sun.shadow.camera.bottom = -45;
      sun.shadow.bias = -0.0005;
    }
    scene.add(sun);

    const coveLights: THREE.PointLight[] = [];
    let barLight: THREE.PointLight | null = null;
    if (!isMobile) {
      const neonLeft = new THREE.PointLight('#38bdf8', 2.0, 32);
      neonLeft.position.set(-29, 3.8, 0);
      const neonRight = new THREE.PointLight('#38bdf8', 2.0, 32);
      neonRight.position.set(29, 3.8, 8);
      barLight = new THREE.PointLight('#fef08a', 1.4, 26);
      barLight.position.set(20, 7.5, 20);
      scene.add(neonLeft, neonRight, barLight);
      coveLights.push(neonLeft, neonRight);
    }

    const { slidingDoor } = buildCafeArchitecture(scene, isMobile);

    const records: TableMeshRecord[] = tablesRef.current.map((tbl) => {
      const rec = buildTableMesh(tbl, false, false);
      populateOccupants(rec);
      scene.add(rec.group);
      return rec;
    });

    sceneCtxRef.current = {
      scene,
      camera,
      controls,
      renderer,
      ambient,
      sun,
      coveLights,
      barLight,
      records,
      camAnim,
    };

    // Raycasting (Hover + Click selection)
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    const hitMeshes = records.map((r) => r.hitMesh);
    let downX = 0;
    let downY = 0;

    const updatePointer = (ev: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = ((ev.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((ev.clientY - rect.top) / rect.height) * 2 + 1;
    };

    const onPointerDown = (ev: PointerEvent) => {
      downX = ev.clientX;
      downY = ev.clientY;
    };
    const onPointerMove = (ev: PointerEvent) => {
      updatePointer(ev);
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(hitMeshes, false);
      canvas.style.cursor = hits.length > 0 ? 'pointer' : 'grab';
    };
    const onPointerUp = (ev: PointerEvent) => {
      if (Math.hypot(ev.clientX - downX, ev.clientY - downY) > 6) return;
      updatePointer(ev);
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(hitMeshes, false);
      if (hits.length > 0) {
        const hitId = hits[0].object.userData.tableId as string | undefined;
        const found = tablesRef.current.find((t) => t.id === hitId);
        if (found) onSelectRef.current(found);
      }
    };

    canvas.addEventListener('pointerdown', onPointerDown);
    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerup', onPointerUp);

    const resizeObserver = new ResizeObserver(() => {
      const w = container.clientWidth || 720;
      const h = container.clientHeight || 480;
      camera.fov = w < 520 ? 52 : 42;
      camera.aspect = w / Math.max(h, 1);
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    let rafId = 0;
    let isAnimating = false;
    const clock = new THREE.Clock();
    let isSceneVisible = false;
    let isPageVisible = document.visibilityState === 'visible';
    const animate = () => {
      if (!isSceneVisible || !isPageVisible || isAnimating) return;
      isAnimating = true;
      rafId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      // Gentle sliding door breath + badge float for selected table
      slidingDoor.position.z = 18.3 + Math.sin(elapsed * 0.55) * 0.35;
      for (const rec of records) {
        if (rec.selectionHalo.visible) {
          rec.badgeSprite.position.y = rec.baseBadgeY + Math.sin(elapsed * 3.2) * 0.16;
          rec.selectionHalo.rotation.z = elapsed * 0.6;
        } else {
          rec.badgeSprite.position.y = rec.baseBadgeY;
        }
      }

      if (camAnim.active) {
        camera.position.lerp(camAnim.pos, 0.08);
        controls.target.lerp(camAnim.lookAt, 0.08);
        if (camera.position.distanceTo(camAnim.pos) < 0.25) {
          camAnim.active = false;
        }
      }

      controls.update();
      renderer.render(scene, camera);
      isAnimating = false;
    };
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      isSceneVisible = entry.isIntersecting;
      if (isSceneVisible && isPageVisible) animate();
      else cancelAnimationFrame(rafId);
    });
    const onVisibilityChange = () => {
      isPageVisible = document.visibilityState === 'visible';
      if (isPageVisible && isSceneVisible) animate();
      else cancelAnimationFrame(rafId);
    };
    visibilityObserver.observe(container);
    document.addEventListener('visibilitychange', onVisibilityChange);

    return () => {
      cancelAnimationFrame(rafId);
      visibilityObserver.disconnect();
      document.removeEventListener('visibilitychange', onVisibilityChange);
      resizeObserver.disconnect();
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerup', onPointerUp);
      controls.dispose();
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh || obj instanceof THREE.Sprite) {
          if (obj instanceof THREE.Mesh) obj.geometry.dispose();
          const disposeMat = (m: THREE.Material) => {
            if ('map' in m && m.map instanceof THREE.Texture) {
              m.map.dispose();
            }
            m.dispose();
          };
          const mat = obj.material;
          if (Array.isArray(mat)) mat.forEach(disposeMat);
          else disposeMat(mat);
        }
      });
      renderer.dispose();
      sceneCtxRef.current = null;
    };
  }, []);

  // Sync tables status, occupants, filter dimming, and selection halo
  useEffect(() => {
    const ctx = sceneCtxRef.current;
    if (!ctx) return;

    for (const table of tables) {
      const rec = ctx.records.find((r) => r.id === table.id);
      if (!rec) continue;

      const isZoneMatch = activeZone === 'all' || table.zone === activeZone;
      const isAvailMatch = !onlyAvailable || table.status === 'available';
      const isDimmed = !(isZoneMatch && isAvailMatch);
      const isSelected = table.id === selectedTableId;
      const statusChanged =
        rec.tableData.status !== table.status || rec.tableData.occupiedSeats !== table.occupiedSeats;

      rec.tableData = table;
      rec.selectionHalo.visible = isSelected;

      if (statusChanged) {
        rec.statusRingMat.map?.dispose();
        rec.statusRingMat.map = createRingTexture(table.status);
        rec.statusRingMat.needsUpdate = true;
        rec.statusLedMat.color.set(getStatusHex(table.status));
        populateOccupants(rec);
      }

      rec.statusRingMat.opacity = isDimmed ? 0.2 : 1;
      rec.badgeMat.map?.dispose();
      rec.badgeMat.map = createStatusBadgeTexture(table, isDimmed, isSelected);
      rec.badgeMat.needsUpdate = true;
      rec.badgeMat.opacity = isDimmed ? 0.45 : 1;
    }
  }, [tables, activeZone, selectedTableId, onlyAvailable]);

  // Smooth camera flight when Zone Tab changes
  useEffect(() => {
    const ctx = sceneCtxRef.current;
    if (!ctx) return;
    const preset = CAMERA_PRESETS[activeZone];
    ctx.camAnim.pos.set(...preset.pos);
    ctx.camAnim.lookAt.set(...preset.lookAt);
    ctx.camAnim.active = true;
  }, [activeZone]);

  // Toggle Studio Daylight <-> Midnight Neon lighting
  useEffect(() => {
    const ctx = sceneCtxRef.current;
    if (!ctx) return;
    ctx.scene.background = new THREE.Color(nightMode ? '#090d16' : '#eef2f6');
    ctx.renderer.toneMappingExposure = nightMode ? 1.15 : 1.08;
    ctx.ambient.color.set(nightMode ? '#1e293b' : '#ffffff');
    ctx.ambient.intensity = nightMode ? 0.85 : 1.25;
    ctx.sun.color.set(nightMode ? '#38bdf8' : '#fffbeb');
    ctx.sun.intensity = nightMode ? 0.72 : 1.45;
    ctx.coveLights.forEach((l) => {
      l.intensity = nightMode ? 3.5 : 2.0;
    });
    if (ctx.barLight) {
      ctx.barLight.intensity = nightMode ? 2.5 : 1.4;
    }
  }, [nightMode]);

  const handleFindNextAvailable = () => {
    const pool = tables.filter((t) => (activeZone === 'all' || t.zone === activeZone) && t.status === 'available');
    const source = pool.length > 0 ? pool : tables.filter((t) => t.status === 'available');
    if (source.length === 0) return;
    const idx = source.findIndex((t) => t.id === selectedTableId);
    const next = source[(idx + 1) % source.length];
    onSelectTable(next);

    const ctx = sceneCtxRef.current;
    if (ctx) {
      const { x, y, z } = next.scene3d;
      ctx.camAnim.lookAt.set(x, y + 1.5, z);
      ctx.camAnim.pos.set(x + (x < 0 ? 18 : -18), 22, z + 24);
      ctx.camAnim.active = true;
    }
  };

  const handleZoom = (factor: number) => {
    const ctx = sceneCtxRef.current;
    if (!ctx) return;
    const offset = ctx.camera.position.clone().sub(ctx.controls.target);
    const nextLen = THREE.MathUtils.clamp(offset.length() * factor, 18, 115);
    offset.setLength(nextLen);
    ctx.camAnim.pos.copy(ctx.controls.target).add(offset);
    ctx.camAnim.lookAt.copy(ctx.controls.target);
    ctx.camAnim.active = true;
  };

  const handleResetCamera = () => {
    const ctx = sceneCtxRef.current;
    if (!ctx) return;
    const preset = CAMERA_PRESETS[activeZone];
    ctx.camAnim.pos.set(...preset.pos);
    ctx.camAnim.lookAt.set(...preset.lookAt);
    ctx.camAnim.active = true;
  };

  return (
    <div
      ref={containerRef}
      className={`relative w-full overflow-hidden border transition-colors ${
        isFullscreen ? 'h-[calc(100vh-140px)] min-h-[420px] rounded-2xl' : 'h-[460px] sm:h-[520px] rounded-3xl'
      } ${nightMode ? 'bg-[#090d16] border-slate-800' : 'bg-[#eef2f6] border-[var(--border-hairline)]'}`}
    >
      <canvas ref={canvasRef} className="block w-full h-full outline-none touch-none" />

      {/* Top Left HUD Pill */}
      <div className="absolute top-3 left-3 z-10 pointer-events-none flex flex-wrap items-center gap-2">
        <span className="px-2.5 py-1 rounded-lg bg-slate-900/90 backdrop-blur border border-slate-700/70 text-[10px] font-mono text-slate-100 inline-flex items-center gap-1.5 shadow-sm">
          <Move3D className="w-3 h-3 text-sky-400" />
          <span>3D Digidreams • Denah Demo</span>
        </span>
      </div>

      {/* Top Right Lighting, Quick Find Available, & Fullscreen Controls */}
      <div className="absolute top-3 right-3 z-10 flex items-center gap-1.5">
        <button
          type="button"
          onClick={handleFindNextAvailable}
          title="Fokus ke meja kosong berikutnya"
          className="px-2.5 py-1.5 rounded-lg bg-emerald-600/95 hover:bg-emerald-500 backdrop-blur border border-emerald-400/50 text-[11px] font-semibold text-white inline-flex items-center gap-1 shadow-sm cursor-pointer transition-colors"
        >
          <Sparkles className="w-3 h-3" />
          <span>Cari Kosong</span>
        </button>
        <button
          type="button"
          onClick={() => setLightingOverride(!nightMode)}
          title={nightMode ? 'Pencahayaan Siang Studio' : 'Pencahayaan Malam Neon'}
          className="px-2.5 py-1.5 rounded-lg bg-slate-900/90 hover:bg-slate-800 backdrop-blur border border-slate-700/70 text-[11px] font-semibold text-slate-100 inline-flex items-center gap-1.5 shadow-sm cursor-pointer transition-colors"
        >
          {nightMode ? <Sun className="w-3.5 h-3.5 text-amber-300" /> : <Moon className="w-3.5 h-3.5 text-sky-400" />}
          <span className="hidden sm:inline">{nightMode ? 'Siang' : 'Malam Neon'}</span>
        </button>
        {onToggleFullscreen && (
          <button
            type="button"
            onClick={onToggleFullscreen}
            title={isFullscreen ? 'Keluar Fullscreen (Esc)' : 'Perbesar Layar Penuh'}
            aria-label={isFullscreen ? 'Keluar layar penuh 3D' : 'Buka layar penuh 3D'}
            className="p-1.5 rounded-lg bg-slate-900/90 hover:bg-slate-800 backdrop-blur border border-slate-700/70 text-slate-100 shadow-sm cursor-pointer transition-colors"
          >
            {isFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
          </button>
        )}
      </div>

      {/* Bottom Camera Zoom + Reset HUD */}
      <div className="absolute bottom-3 left-3 right-3 z-10 flex items-center justify-between gap-2 pointer-events-none">
        <span className="hidden sm:inline-block px-2.5 py-1 rounded-lg bg-slate-900/65 backdrop-blur text-[10px] font-mono text-slate-300">
          Geser putar • Scroll zoom • Klik meja
        </span>

        <div className="inline-flex items-center gap-1 bg-slate-900/90 backdrop-blur border border-slate-700/70 p-1 rounded-xl pointer-events-auto shadow-md">
          <button
            type="button"
            onClick={() => handleZoom(0.8)}
            aria-label="Perbesar 3D"
            className="p-1.5 rounded-lg text-slate-200 hover:bg-slate-800 cursor-pointer transition-colors"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => handleZoom(1.22)}
            aria-label="Perkecil 3D"
            className="p-1.5 rounded-lg text-slate-200 hover:bg-slate-800 cursor-pointer transition-colors"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={handleResetCamera}
            title="Reset kamera ke zona aktif"
            aria-label="Reset sudut kamera 3D"
            className="p-1.5 rounded-lg text-sky-300 hover:bg-slate-800 cursor-pointer transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
