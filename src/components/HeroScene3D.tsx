import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import {
  HERITAGE_THEMES,
  type ColorMode,
  type HeritageThemeId,
} from '../data/heritageThemes';

interface HeroScene3DProps {
  themeId: HeritageThemeId;
  colorMode: ColorMode;
}

// Pre-allocated math helpers (zero GC inside animation loop)
const _dummy = new THREE.Object3D();
const _vec3 = new THREE.Vector3();
const _color = new THREE.Color();
const _targetColor = new THREE.Color();

function detectSoftwareGl(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function createBrushedMetalTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 0, size, size);
    for (let y = 0; y < size; y++) {
      const v = 115 + Math.floor(Math.sin(y * 0.7) * 10 + (Math.random() - 0.5) * 26);
      ctx.fillStyle = `rgb(${v},${v},${v})`;
      ctx.fillRect(0, y, size, 1);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  tex.anisotropy = maxAnisotropy;
  return tex;
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(
      size / 2,
      size / 2,
      size * 0.05,
      size / 2,
      size / 2,
      size * 0.48
    );
    grad.addColorStop(0, 'rgba(0, 0, 0, 0.34)');
    grad.addColorStop(0.5, 'rgba(0, 0, 0, 0.12)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createChamferedRingGeometry(
  outerR: number,
  innerR: number,
  depth: number,
  bevelSize = 0.03
): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  shape.absarc(0, 0, outerR, 0, Math.PI * 2, false);
  const hole = new THREE.Path();
  hole.absarc(0, 0, innerR, 0, Math.PI * 2, true);
  shape.holes.push(hole);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelSegments: 4,
    steps: 1,
    bevelSize,
    bevelThickness: bevelSize,
    curveSegments: 64,
  });
  geo.center();
  return geo;
}

function createArcFinGeometry(
  outerR: number,
  innerR: number,
  startAngle: number,
  endAngle: number,
  depth: number
): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  shape.absarc(0, 0, outerR, startAngle, endAngle, false);
  shape.absarc(0, 0, innerR, endAngle, startAngle, true);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelSegments: 3,
    steps: 1,
    bevelSize: 0.018,
    bevelThickness: 0.018,
    curveSegments: 32,
  });
  geo.translate(0, 0, -depth / 2);
  return geo;
}

export function HeroScene3D({ themeId, colorMode }: HeroScene3DProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  // Sync theme/mode via ref so WebGL canvas NEVER unmounts or flickers on theme switches
  const visualStateRef = useRef({ themeId, colorMode });
  visualStateRef.current = { themeId, colorMode };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isSoftwareGl = detectSoftwareGl();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglUnavailable(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.setClearColor(0x000000, 0);

    const width = container.clientWidth || 640;
    const height = container.clientHeight || 640;
    renderer.setSize(width, height);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.cursor = 'grab';
    container.appendChild(renderer.domElement);

    const initialTheme = HERITAGE_THEMES[visualStateRef.current.themeId];
    const initialDark = visualStateRef.current.colorMode === 'dark';

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(initialDark ? 0x0a0a09 : 0xfaf9f5, 0.028);

    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100);
    camera.position.set(0, 0.35, 8.2);
    camera.lookAt(0, 0, 0);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envRT = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envRT.texture;
    pmremGenerator.dispose();

    // Balanced 3-point museum studio lighting
    const hemiLight = new THREE.HemisphereLight(0xfff4e6, 0x241f1a, 1.0);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff5e4, 2.4);
    keyLight.position.set(5.5, 7.0, 6.0);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 22;
    keyLight.shadow.camera.left = -4.5;
    keyLight.shadow.camera.right = 4.5;
    keyLight.shadow.camera.top = 4.5;
    keyLight.shadow.camera.bottom = -4.5;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xffcfb8, 1.45);
    rimLight.position.set(-6.0, -1.8, -5.0);
    scene.add(rimLight);

    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const brushedTex = createBrushedMetalTexture(maxAniso);
    const shadowTex = createContactShadowTexture();

    const matOuterRing = new THREE.MeshPhysicalMaterial({
      color: initialDark ? initialTheme.threeColors.ringDark : initialTheme.threeColors.ringLight,
      roughness: 0.42,
      metalness: 0.38,
      clearcoat: 0.55,
      clearcoatRoughness: 0.22,
    });

    const matGimbal = new THREE.MeshPhysicalMaterial({
      color: initialTheme.threeColors.metal,
      roughness: 0.24,
      metalness: 0.9,
      roughnessMap: brushedTex,
      anisotropy: 0.72,
    });

    const matTitanium = new THREE.MeshPhysicalMaterial({
      color: initialTheme.threeColors.metal,
      roughness: 0.22,
      metalness: 0.88,
      roughnessMap: brushedTex,
    });

    const matAccentMain = new THREE.MeshPhysicalMaterial({
      color: initialTheme.threeColors.accentMain,
      roughness: 0.18,
      metalness: 0.16,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
    });

    const matAccentDeep = new THREE.MeshPhysicalMaterial({
      color: initialTheme.threeColors.accentDeep,
      roughness: 0.24,
      metalness: 0.28,
      clearcoat: 0.85,
      clearcoatRoughness: 0.14,
    });

    const matAccentBright = new THREE.MeshPhysicalMaterial({
      color: initialTheme.threeColors.accentBright,
      roughness: 0.26,
      metalness: 0.12,
      clearcoat: 0.75,
    });

    const matAccentSoft = new THREE.MeshPhysicalMaterial({
      color: initialTheme.threeColors.accentSoft,
      roughness: 0.4,
      metalness: 0.1,
      clearcoat: 0.35,
    });

    const matFrostedGlass = new THREE.MeshPhysicalMaterial({
      color: 0xfff8ef,
      roughness: 0.14,
      metalness: 0.0,
      transmission: isSoftwareGl ? 0 : 0.86,
      transparent: true,
      opacity: isSoftwareGl ? 0.3 : 1.0,
      ior: 1.48,
      thickness: 0.65,
      clearcoat: 1.0,
      depthWrite: false,
    });

    const rootGroup = new THREE.Group();
    rootGroup.position.set(0, 0.1, 0);
    scene.add(rootGroup);

    const geometriesToDispose: THREE.BufferGeometry[] = [];
    const materialsToDispose: THREE.Material[] = [
      matOuterRing,
      matGimbal,
      matTitanium,
      matAccentMain,
      matAccentDeep,
      matAccentBright,
      matAccentSoft,
      matFrostedGlass,
    ];

    // Part 1: Outer Architectural Lacquer/Stone Ring
    const outerRingGeo = createChamferedRingGeometry(2.16, 1.88, 0.15, 0.032);
    geometriesToDispose.push(outerRingGeo);
    const outerRingGroup = new THREE.Group();
    const outerRingMesh = new THREE.Mesh(outerRingGeo, matOuterRing);
    outerRingMesh.castShadow = !isSoftwareGl;
    outerRingMesh.receiveShadow = !isSoftwareGl;
    outerRingGroup.add(outerRingMesh);

    // Part 2: 4 Cardinal Gold/Brass Index Pins
    const pinGeo = new THREE.CylinderGeometry(0.038, 0.038, 0.34, 16);
    geometriesToDispose.push(pinGeo);
    for (let i = 0; i < 4; i++) {
      const angle = (i * Math.PI) / 2;
      const pin = new THREE.Mesh(pinGeo, matTitanium);
      pin.position.set(Math.cos(angle) * 2.02, Math.sin(angle) * 2.02, 0);
      pin.rotation.z = angle + Math.PI / 2;
      outerRingGroup.add(pin);
    }
    outerRingGroup.rotation.set(0.32, -0.25, 0.18);
    rootGroup.add(outerRingGroup);

    // Part 3: Brushed Gold/Bronze Gimbal Ring (LatheGeometry)
    const lathePoints = [
      new THREE.Vector2(1.42, -0.07),
      new THREE.Vector2(1.56, -0.07),
      new THREE.Vector2(1.6, -0.04),
      new THREE.Vector2(1.6, 0.04),
      new THREE.Vector2(1.56, 0.07),
      new THREE.Vector2(1.42, 0.07),
      new THREE.Vector2(1.38, 0.04),
      new THREE.Vector2(1.38, -0.04),
      new THREE.Vector2(1.42, -0.07),
    ];
    const gimbalGeo = new THREE.LatheGeometry(lathePoints, 72);
    geometriesToDispose.push(gimbalGeo);
    const gimbalGroup = new THREE.Group();
    const gimbalMesh = new THREE.Mesh(gimbalGeo, matGimbal);
    gimbalMesh.rotation.x = Math.PI / 2;
    gimbalMesh.castShadow = !isSoftwareGl;
    gimbalGroup.add(gimbalMesh);

    // Part 4: 4-Shade Accent Calibrated Arc Fins
    const shadeMaterials = [matAccentDeep, matAccentMain, matAccentBright, matAccentSoft];
    for (let i = 0; i < 4; i++) {
      const baseAngle = i * (Math.PI / 2) + 0.22;
      const finGeo = createArcFinGeometry(1.74, 1.59, baseAngle, baseAngle + 0.56, 0.085);
      geometriesToDispose.push(finGeo);
      const fin = new THREE.Mesh(finGeo, shadeMaterials[i]);
      fin.castShadow = !isSoftwareGl;
      gimbalGroup.add(fin);
    }
    gimbalGroup.rotation.set(-0.42, 0.52, -0.2);
    rootGroup.add(gimbalGroup);

    // Part 5: Primary Accent Kinetic Ring
    const accentRingGeo = createChamferedRingGeometry(1.16, 1.03, 0.095, 0.02);
    geometriesToDispose.push(accentRingGeo);
    const accentRingGroup = new THREE.Group();
    const accentRing = new THREE.Mesh(accentRingGeo, matAccentMain);
    accentRing.castShadow = !isSoftwareGl;
    accentRingGroup.add(accentRing);
    accentRingGroup.rotation.set(0.75, 0.35, 0.4);
    rootGroup.add(accentRingGroup);

    // Part 6: Central Multi-Layered Core Assembly
    const coreGroup = new THREE.Group();
    const heartGeo = new THREE.OctahedronGeometry(0.43, 0);
    geometriesToDispose.push(heartGeo);
    const heartMesh = new THREE.Mesh(heartGeo, matAccentDeep);
    coreGroup.add(heartMesh);

    const shellGeo = new THREE.IcosahedronGeometry(0.72, 0);
    geometriesToDispose.push(shellGeo);
    const shellMesh = new THREE.Mesh(shellGeo, matFrostedGlass);
    shellMesh.renderOrder = 2;
    coreGroup.add(shellMesh);

    const wireGeo = new THREE.EdgesGeometry(shellGeo);
    geometriesToDispose.push(wireGeo);
    const wireMat = new THREE.LineBasicMaterial({
      color: initialTheme.threeColors.metal,
      transparent: true,
      opacity: 0.55,
    });
    materialsToDispose.push(wireMat);
    const wireLines = new THREE.LineSegments(wireGeo, wireMat);
    coreGroup.add(wireLines);

    const collarGeo = new THREE.TorusGeometry(0.8, 0.02, 16, 64);
    geometriesToDispose.push(collarGeo);
    const collarMesh = new THREE.Mesh(collarGeo, matTitanium);
    collarMesh.rotation.x = Math.PI / 2.6;
    coreGroup.add(collarMesh);

    rootGroup.add(coreGroup);

    // Part 7: Instanced Orbiting Geometric Vector Nodes
    const NODE_COUNT = 44;
    const nodeGeo = new THREE.OctahedronGeometry(0.055, 0);
    geometriesToDispose.push(nodeGeo);
    const nodeMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.28,
      metalness: 0.42,
    });
    materialsToDispose.push(nodeMat);

    const nodesMesh = new THREE.InstancedMesh(nodeGeo, nodeMat, NODE_COUNT);
    nodesMesh.frustumCulled = false;

    interface OrbitNode {
      radius: number;
      theta: number;
      phi: number;
      speed: number;
      scale: number;
      phase: number;
    }

    const nodeData: OrbitNode[] = [];
    for (let i = 0; i < NODE_COUNT; i++) {
      const goldenRatio = (1 + Math.sqrt(5)) / 2;
      const theta = (2 * Math.PI * i) / goldenRatio;
      const phi = Math.acos(1 - (2 * (i + 0.5)) / NODE_COUNT);
      const radius = i % 3 === 0 ? 2.48 : 1.78 + (i % 5) * 0.14;
      const scale = 0.85 + ((i * 37) % 30) / 100;
      nodeData.push({
        radius,
        theta,
        phi,
        speed: (i % 2 === 0 ? 1 : -1) * (0.08 + (i % 4) * 0.03),
        scale,
        phase: i * 0.65,
      });
    }

    const applyNodePalette = (tId: HeritageThemeId) => {
      const tc = HERITAGE_THEMES[tId].threeColors;
      const palette = [
        tc.accentMain,
        tc.accentDeep,
        tc.accentBright,
        tc.accentSoft,
        tc.metal,
        tc.ringLight,
      ];
      for (let i = 0; i < NODE_COUNT; i++) {
        _color.setHex(palette[i % palette.length]);
        nodesMesh.setColorAt(i, _color);
      }
      if (nodesMesh.instanceColor) nodesMesh.instanceColor.needsUpdate = true;
    };
    applyNodePalette(initialTheme.id);
    rootGroup.add(nodesMesh);

    // Part 8: Semantic Graph Links
    const linkCount = 14;
    const linkPositions = new Float32Array(linkCount * 2 * 3);
    const linkGeo = new THREE.BufferGeometry();
    linkGeo.setAttribute('position', new THREE.BufferAttribute(linkPositions, 3));
    geometriesToDispose.push(linkGeo);
    const linkMat = new THREE.LineBasicMaterial({
      color: initialTheme.threeColors.accentMain,
      transparent: true,
      opacity: 0.28,
    });
    materialsToDispose.push(linkMat);
    const graphLinks = new THREE.LineSegments(linkGeo, linkMat);
    rootGroup.add(graphLinks);

    // Part 9: Contact shadow grounding
    const shadowPlaneGeo = new THREE.PlaneGeometry(5.6, 5.6);
    geometriesToDispose.push(shadowPlaneGeo);
    const shadowPlaneMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
      opacity: initialDark ? 0.45 : 0.72,
    });
    materialsToDispose.push(shadowPlaneMat);
    const shadowPlane = new THREE.Mesh(shadowPlaneGeo, shadowPlaneMat);
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = -2.45;
    scene.add(shadowPlane);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const pointer = { x: 0, y: 0 };
    const drag = { active: false, lastX: 0, lastY: 0, rotY: 0, rotX: 0 };
    let scrollFactor = 0;
    let lastAppliedTheme = initialTheme.id;

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
      pointer.y = -(((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1);

      if (drag.active) {
        const dx = e.clientX - drag.lastX;
        const dy = e.clientY - drag.lastY;
        drag.rotY += dx * 0.008;
        drag.rotX = THREE.MathUtils.clamp(drag.rotX + dy * 0.006, -0.75, 0.75);
        drag.lastX = e.clientX;
        drag.lastY = e.clientY;
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      drag.active = true;
      drag.lastX = e.clientX;
      drag.lastY = e.clientY;
      renderer.domElement.style.cursor = 'grabbing';
    };

    const onPointerUp = () => {
      drag.active = false;
      renderer.domElement.style.cursor = 'grab';
    };

    const onScroll = () => {
      scrollFactor = Math.min(window.scrollY / Math.max(window.innerHeight, 1), 1.5);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointerup', onPointerUp, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = Math.max(entry.contentRect.width, 1);
        const h = Math.max(entry.contentRect.height, 1);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      }
    });
    resizeObserver.observe(container);

    const onContextLost = (e: Event) => {
      e.preventDefault();
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);

    const clock = new THREE.Clock();
    let frameId = 0;
    let disposed = false;

    const updateScene = (elapsed: number, delta: number) => {
      const safeDelta = Math.min(delta, 0.05);
      const { themeId: curThemeId, colorMode: curMode } = visualStateRef.current;
      const themeCfg = HERITAGE_THEMES[curThemeId];
      const isDark = curMode === 'dark';

      if (curThemeId !== lastAppliedTheme) {
        applyNodePalette(curThemeId);
        lastAppliedTheme = curThemeId;
      }

      // Smoothly interpolate PBR material colors toward active cultural heritage palette
      const lerpAlpha = 1 - Math.exp(-5.5 * safeDelta);
      _targetColor.setHex(isDark ? themeCfg.threeColors.ringDark : themeCfg.threeColors.ringLight);
      matOuterRing.color.lerp(_targetColor, lerpAlpha);

      _targetColor.setHex(themeCfg.threeColors.metal);
      matGimbal.color.lerp(_targetColor, lerpAlpha);
      matTitanium.color.lerp(_targetColor, lerpAlpha);
      wireMat.color.lerp(_targetColor, lerpAlpha);

      _targetColor.setHex(themeCfg.threeColors.accentMain);
      matAccentMain.color.lerp(_targetColor, lerpAlpha);
      linkMat.color.lerp(_targetColor, lerpAlpha);

      _targetColor.setHex(themeCfg.threeColors.accentDeep);
      matAccentDeep.color.lerp(_targetColor, lerpAlpha);

      _targetColor.setHex(themeCfg.threeColors.accentBright);
      matAccentBright.color.lerp(_targetColor, lerpAlpha);

      _targetColor.setHex(themeCfg.threeColors.accentSoft);
      matAccentSoft.color.lerp(_targetColor, lerpAlpha);

      if (scene.fog instanceof THREE.FogExp2) {
        _targetColor.setHex(isDark ? 0x0a0a09 : 0xfaf9f5);
        scene.fog.color.lerp(_targetColor, lerpAlpha);
      }
      shadowPlaneMat.opacity = THREE.MathUtils.damp(
        shadowPlaneMat.opacity,
        isDark ? 0.42 : 0.72,
        4.0,
        safeDelta
      );

      // Smoothly damp root orientation + scroll depth zoom choreography
      const targetRotY = drag.rotY + pointer.x * 0.3 + scrollFactor * 0.65;
      const targetRotX = drag.rotX - pointer.y * 0.2 + scrollFactor * 0.22;

      rootGroup.rotation.y = THREE.MathUtils.damp(rootGroup.rotation.y, targetRotY, 4.2, safeDelta);
      rootGroup.rotation.x = THREE.MathUtils.damp(rootGroup.rotation.x, targetRotX, 4.2, safeDelta);
      rootGroup.position.y = THREE.MathUtils.damp(
        rootGroup.position.y,
        0.1 + Math.sin(elapsed * 0.9) * 0.08 - scrollFactor * 0.32,
        4.0,
        safeDelta
      );
      camera.position.z = THREE.MathUtils.damp(camera.position.z, 8.2 - scrollFactor * 0.85, 3.6, safeDelta);

      // Harmonic gimbal kinematics
      outerRingGroup.rotation.z = 0.18 + elapsed * 0.11;
      gimbalGroup.rotation.y = 0.52 - elapsed * 0.22;
      gimbalGroup.rotation.x = -0.42 + Math.sin(elapsed * 0.35) * 0.12;
      accentRingGroup.rotation.x = 0.75 + elapsed * 0.34;
      accentRingGroup.rotation.y = 0.35 - elapsed * 0.19;

      coreGroup.rotation.y = elapsed * 0.28;
      coreGroup.rotation.z = Math.sin(elapsed * 0.4) * 0.16;

      // Update instanced orbiting vector nodes + graph links
      const posAttr = linkGeo.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < NODE_COUNT; i++) {
        const n = nodeData[i];
        const t = n.theta + elapsed * n.speed;
        const r = n.radius + Math.sin(elapsed * 1.1 + n.phase) * 0.06;
        const sinPhi = Math.sin(n.phi);

        _vec3.set(r * sinPhi * Math.cos(t), r * Math.cos(n.phi), r * sinPhi * Math.sin(t));
        _dummy.position.copy(_vec3);
        _dummy.rotation.set(elapsed * 0.6 + n.phase, elapsed * 0.8, 0);
        _dummy.scale.setScalar(n.scale);
        _dummy.updateMatrix();
        nodesMesh.setMatrixAt(i, _dummy.matrix);

        if (i < linkCount) {
          const idx = i * 6;
          posAttr.array[idx] = 0;
          posAttr.array[idx + 1] = 0;
          posAttr.array[idx + 2] = 0;
          posAttr.array[idx + 3] = _vec3.x;
          posAttr.array[idx + 4] = _vec3.y;
          posAttr.array[idx + 5] = _vec3.z;
        }
      }
      nodesMesh.instanceMatrix.needsUpdate = true;
      posAttr.needsUpdate = true;
    };

    const afterDraw = (cb: () => void) => {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (typeof gl.fenceSync === 'function') {
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          if (disposed) {
            if (sync) gl.deleteSync(sync);
            return;
          }
          const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
          if (state === gl.UNSIGNALED) {
            frameId = window.setTimeout(poll, 5);
          } else {
            if (sync) gl.deleteSync(sync);
            frameId = window.setTimeout(cb, 80);
          }
        };
        frameId = window.setTimeout(poll, 5);
      } else {
        frameId = window.setTimeout(cb, 80);
      }
    };

    updateScene(1.2, 0.016);
    renderer.render(scene, camera);

    const tick = () => {
      if (disposed) return;
      const delta = clock.getDelta();
      const elapsed = clock.getElapsedTime();
      updateScene(elapsed + 1.2, delta);
      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    if (!prefersReducedMotion) {
      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('scroll', onScroll);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);

      geometriesToDispose.forEach((g) => g.dispose());
      materialsToDispose.forEach((m) => m.dispose());
      brushedTex.dispose();
      shadowTex.dispose();
      envRT.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (webglUnavailable) {
    return (
      <div className="relative w-full h-full flex items-center justify-center">
        <svg viewBox="0 0 320 320" className="w-72 h-72 svg-slow-orbit" aria-label="Geometric kinetic sculpture">
          <circle cx="160" cy="160" r="126" fill="none" stroke="var(--border-hairline)" strokeWidth="12" />
          <circle cx="160" cy="160" r="92" fill="none" stroke="var(--color-gold)" strokeWidth="5" />
          <circle cx="160" cy="160" r="62" fill="none" stroke="var(--color-accent)" strokeWidth="4" />
          <polygon points="160,124 192,160 160,196 128,160" fill="var(--color-accent-1)" />
        </svg>
      </div>
    );
  }

  return (
    <div
      ref={mountRef}
      className="w-full h-full relative select-none"
      aria-label="Interactive 3D heritage kinetic sculpture — drag to rotate"
    />
  );
}
