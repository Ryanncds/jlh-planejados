"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

function drawStar(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  outerRadius: number,
  innerRadius: number,
  points = 5
) {
  let rot = (Math.PI / 2) * 3;
  const step = Math.PI / points;

  ctx.beginPath();
  ctx.moveTo(cx, cy - outerRadius);
  for (let i = 0; i < points; i++) {
    ctx.lineTo(
      cx + Math.cos(rot) * outerRadius,
      cy + Math.sin(rot) * outerRadius
    );
    rot += step;
    ctx.lineTo(
      cx + Math.cos(rot) * innerRadius,
      cy + Math.sin(rot) * innerRadius
    );
    rot += step;
  }
  ctx.closePath();
  ctx.fill();
}

function drawArcTextTop(
  ctx: CanvasRenderingContext2D,
  text: string,
  cx: number,
  cy: number,
  radius: number,
  letterSpreadRad: number
) {
  const chars = text.split("");
  const totalAngle = (chars.length - 1) * letterSpreadRad;
  let angle = -Math.PI / 2 - totalAngle / 2;

  ctx.save();
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  for (const ch of chars) {
    ctx.save();
    ctx.translate(
      cx + Math.cos(angle) * radius,
      cy + Math.sin(angle) * radius
    );
    ctx.rotate(angle + Math.PI / 2);
    ctx.fillText(ch, 0, 0);
    ctx.restore();
    angle += letterSpreadRad;
  }
  ctx.restore();
}

function drawArcTextBottom(
  ctx: CanvasRenderingContext2D,
  text: string,
  cx: number,
  cy: number,
  radius: number,
  letterSpreadRad: number
) {
  const chars = text.split("");
  const totalAngle = (chars.length - 1) * letterSpreadRad;
  let angle = Math.PI / 2 + totalAngle / 2;

  ctx.save();
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  for (const ch of chars) {
    ctx.save();
    ctx.translate(
      cx + Math.cos(angle) * radius,
      cy + Math.sin(angle) * radius
    );
    ctx.rotate(angle - Math.PI / 2);
    ctx.fillText(ch, 0, 0);
    ctx.restore();
    angle -= letterSpreadRad;
  }
  ctx.restore();
}

function paintBrushedMetalMaps(
  roughCanvas: HTMLCanvasElement,
  bumpCanvas: HTMLCanvasElement
) {
  const size = 512;
  const cx = size / 2;
  const cy = size / 2;

  roughCanvas.width = size;
  roughCanvas.height = size;
  bumpCanvas.width = size;
  bumpCanvas.height = size;

  const rctx = roughCanvas.getContext("2d");
  const bctx = bumpCanvas.getContext("2d");
  if (!rctx || !bctx) return;

  // Base roughness around ~0.26 (grayscale ~66) with fine concentric machined grooves
  rctx.fillStyle = "rgb(68, 68, 68)";
  rctx.fillRect(0, 0, size, size);

  bctx.fillStyle = "rgb(128, 128, 128)";
  bctx.fillRect(0, 0, size, size);

  for (let r = 8; r < size * 0.72; r += 2) {
    const shadeR = 54 + ((r * 17) % 28);
    rctx.strokeStyle = `rgb(${shadeR}, ${shadeR}, ${shadeR})`;
    rctx.lineWidth = 1.1;
    rctx.beginPath();
    rctx.arc(cx, cy, r, 0, Math.PI * 2);
    rctx.stroke();

    const shadeB = 118 + ((r * 13) % 20);
    bctx.strokeStyle = `rgb(${shadeB}, ${shadeB}, ${shadeB})`;
    bctx.lineWidth = 1;
    bctx.beginPath();
    bctx.arc(cx, cy, r, 0, Math.PI * 2);
    bctx.stroke();
  }
}

function resolveMedalFonts() {
  if (typeof window === "undefined") {
    return {
      display: '"Plus Jakarta Sans", system-ui, sans-serif',
      sans: '"DM Sans", system-ui, sans-serif',
    };
  }
  const styles = getComputedStyle(document.documentElement);
  const displayFamily = styles.getPropertyValue("--font-plus-jakarta").trim();
  const sansFamily = styles.getPropertyValue("--font-dm-sans").trim();
  const bodyFont = getComputedStyle(document.body).fontFamily.trim();
  return {
    display: displayFamily || '"Plus Jakarta Sans", system-ui, sans-serif',
    sans: sansFamily || bodyFont || '"DM Sans", system-ui, sans-serif',
  };
}

function paintMedalFace(
  colorCanvas: HTMLCanvasElement,
  bumpCanvas: HTMLCanvasElement
) {
  const size = 1024;
  const cx = size / 2;
  const cy = size / 2;
  const fonts = resolveMedalFonts();

  colorCanvas.width = size;
  colorCanvas.height = size;
  bumpCanvas.width = size;
  bumpCanvas.height = size;

  const ctx = colorCanvas.getContext("2d");
  const bctx = bumpCanvas.getContext("2d");
  if (!ctx || !bctx) return;

  // --- COLOR CANVAS ---
  ctx.clearRect(0, 0, size, size);

  const bgGrad = ctx.createRadialGradient(
    cx - 80,
    cy - 100,
    30,
    cx,
    cy,
    size * 0.52
  );
  bgGrad.addColorStop(0, "#241E19");
  bgGrad.addColorStop(0.58, "#171411");
  bgGrad.addColorStop(1, "#0F0D0B");
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, size, size);

  // Subtle radial brushed dark satin grain
  ctx.save();
  ctx.translate(cx, cy);
  for (let i = 0; i < 180; i++) {
    const a = (i / 180) * Math.PI * 2;
    ctx.strokeStyle =
      i % 2 === 0 ? "rgba(255,244,228,0.016)" : "rgba(0,0,0,0.08)";
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * 52, Math.sin(a) * 52);
    ctx.lineTo(Math.cos(a) * 490, Math.sin(a) * 490);
    ctx.stroke();
  }
  ctx.restore();

  const goldGrad = ctx.createLinearGradient(180, 160, 840, 860);
  goldGrad.addColorStop(0, "#F4E2C5");
  goldGrad.addColorStop(0.32, "#C9A77A");
  goldGrad.addColorStop(0.65, "#EAD2B0");
  goldGrad.addColorStop(1, "#9E7C50");

  // Outer fine hairline ring safely inside the 512px disc edge (40px margin)
  ctx.strokeStyle = goldGrad;
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.arc(cx, cy, 472, 0, Math.PI * 2);
  ctx.stroke();

  // Inner fine architectural ring cleanly separating arc text from center
  ctx.strokeStyle = "rgba(201, 167, 122, 0.52)";
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.arc(cx, cy, 352, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = "rgba(201, 167, 122, 0.22)";
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.arc(cx, cy, 338, 0, Math.PI * 2);
  ctx.stroke();

  // Circular arc typography strictly centered at r=412 (zero clipping with 3D rim)
  ctx.fillStyle = goldGrad;
  ctx.font = `600 32px ${fonts.display}`;
  drawArcTextTop(ctx, "JLH PLANEJADOS", cx, cy, 412, 0.088);

  ctx.font = `500 26px ${fonts.sans}`;
  drawArcTextBottom(ctx, "MARCENARIA SOB MEDIDA", cx, cy, 412, 0.064);

  // Side architectural diamonds at r=412
  for (const angle of [0, Math.PI]) {
    const dx = cx + Math.cos(angle) * 412;
    const dy = cy + Math.sin(angle) * 412;
    ctx.save();
    ctx.translate(dx, dy);
    ctx.rotate(Math.PI / 4);
    ctx.fillStyle = goldGrad;
    ctx.fillRect(-6, -6, 12, 12);
    ctx.restore();
  }

  // Top embossed stars inside inner ring
  ctx.fillStyle = goldGrad;
  const starAngles = [-0.32, -0.16, 0, 0.16, 0.32];
  for (let i = 0; i < starAngles.length; i++) {
    const a = -Math.PI / 2 + starAngles[i];
    const r = 248;
    const isCenter = i === 2;
    drawStar(
      ctx,
      cx + Math.cos(a) * r,
      cy + Math.sin(a) * r,
      isCenter ? 18 : 12,
      isCenter ? 8 : 5.4
    );
  }

  // Monumental "5+"
  ctx.save();
  ctx.shadowColor = "rgba(0, 0, 0, 0.65)";
  ctx.shadowBlur = 16;
  ctx.shadowOffsetY = 5;
  ctx.fillStyle = goldGrad;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = `700 236px ${fonts.display}`;
  ctx.fillText("5+", cx + 6, cy - 16);
  ctx.restore();

  // Divider line
  ctx.strokeStyle = "rgba(201, 167, 122, 0.45)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(cx - 154, cy + 114);
  ctx.lineTo(cx + 154, cy + 114);
  ctx.stroke();

  // "ANOS DE GARANTIA" well inside inner ring
  ctx.fillStyle = "#F5F2EB";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = `600 28px ${fonts.display}`;
  const label = "ANOS DE GARANTIA";
  const labelWidth = 360;
  const startX = cx - labelWidth / 2;
  const stepX = labelWidth / (label.length - 1);
  for (let i = 0; i < label.length; i++) {
    ctx.fillText(label[i], startX + i * stepX, cy + 164);
  }

  // --- BUMP CANVAS (relief map) ---
  bctx.fillStyle = "#3E3E3E";
  bctx.fillRect(0, 0, size, size);

  bctx.strokeStyle = "#DCDCDC";
  bctx.lineWidth = 4;
  bctx.beginPath();
  bctx.arc(cx, cy, 472, 0, Math.PI * 2);
  bctx.stroke();

  bctx.strokeStyle = "#B8B8B8";
  bctx.lineWidth = 2.5;
  bctx.beginPath();
  bctx.arc(cx, cy, 352, 0, Math.PI * 2);
  bctx.stroke();

  bctx.fillStyle = "#E8E8E8";
  bctx.font = `600 32px ${fonts.display}`;
  drawArcTextTop(bctx, "JLH PLANEJADOS", cx, cy, 412, 0.088);

  bctx.font = `500 26px ${fonts.sans}`;
  drawArcTextBottom(bctx, "MARCENARIA SOB MEDIDA", cx, cy, 412, 0.064);

  for (let i = 0; i < starAngles.length; i++) {
    const a = -Math.PI / 2 + starAngles[i];
    const r = 248;
    const isCenter = i === 2;
    drawStar(
      bctx,
      cx + Math.cos(a) * r,
      cy + Math.sin(a) * r,
      isCenter ? 18 : 12,
      isCenter ? 8 : 5.4
    );
  }

  bctx.fillStyle = "#FFFFFF";
  bctx.textAlign = "center";
  bctx.textBaseline = "middle";
  bctx.font = `700 236px ${fonts.display}`;
  bctx.fillText("5+", cx + 6, cy - 16);

  bctx.font = `600 28px ${fonts.display}`;
  for (let i = 0; i < label.length; i++) {
    bctx.fillText(label[i], startX + i * stepX, cy + 164);
  }
}

function MedalFallbackSvg() {
  return (
    <div className="relative flex h-full w-full items-center justify-center p-6">
      <svg
        viewBox="0 0 320 320"
        className="h-full max-h-[290px] w-full max-w-[290px] drop-shadow-[0_24px_48px_rgba(0,0,0,0.6)]"
        role="img"
        aria-label="Medalha JLH Planejados — 5+ anos de garantia"
      >
        <defs>
          <linearGradient id="jlhChampagne" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F4E2C5" />
            <stop offset="45%" stopColor="#C9A77A" />
            <stop offset="100%" stopColor="#947247" />
          </linearGradient>
        </defs>
        <circle
          cx="160"
          cy="160"
          r="146"
          fill="#171411"
          stroke="url(#jlhChampagne)"
          strokeWidth="14"
        />
        <circle
          cx="160"
          cy="160"
          r="116"
          fill="none"
          stroke="url(#jlhChampagne)"
          strokeOpacity="0.45"
          strokeWidth="1.5"
        />
        <text
          x="160"
          y="78"
          textAnchor="middle"
          fill="url(#jlhChampagne)"
          fontSize="12"
          fontWeight="600"
          letterSpacing="3"
        >
          JLH PLANEJADOS
        </text>
        <text
          x="162"
          y="176"
          textAnchor="middle"
          fill="url(#jlhChampagne)"
          fontSize="76"
          fontWeight="700"
        >
          5+
        </text>
        <text
          x="160"
          y="218"
          textAnchor="middle"
          fill="#F5F2EB"
          fontSize="12.5"
          fontWeight="600"
          letterSpacing="3"
        >
          ANOS DE GARANTIA
        </text>
      </svg>
    </div>
  );
}

export function GuaranteeMedal3D() {
  const hostRef = useRef<HTMLDivElement>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const container = hostRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    let rafId = 0;
    let isDisposed = false;
    let isInView = false;
    let isPageVisible = !document.hidden;

    const disposables: Array<{ dispose: () => void }> = [];
    let envRenderTarget: THREE.WebGLRenderTarget | null = null;
    let resizeObserver: ResizeObserver | null = null;
    let intersectionObserver: IntersectionObserver | null = null;

    const handleContextLost = (event: Event) => {
      event.preventDefault();
      if (!isDisposed) {
        setWebglFailed(true);
      }
    };

    try {
      const width = Math.max(container.clientWidth, 260);
      const height = Math.max(container.clientHeight, 260);

      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height, false);
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.2;
      renderer.outputColorSpace = THREE.SRGBColorSpace;

      const canvas = renderer.domElement;
      canvas.style.width = "100%";
      canvas.style.height = "100%";
      canvas.style.display = "block";
      canvas.style.touchAction = "pan-y";
      canvas.addEventListener("webglcontextlost", handleContextLost);
      container.appendChild(canvas);

      const scene = new THREE.Scene();

      // Studio light-box environment via PMREMGenerator
      const pmremGenerator = new THREE.PMREMGenerator(renderer);
      const envScene = new THREE.Scene();
      envScene.background = new THREE.Color(0x141210);

      const envGeos: THREE.BufferGeometry[] = [];
      const envMats: THREE.Material[] = [];

      const addSoftbox = (
        w: number,
        h: number,
        color: number,
        pos: [number, number, number]
      ) => {
        const g = new THREE.PlaneGeometry(w, h);
        const m = new THREE.MeshBasicMaterial({
          color,
          side: THREE.DoubleSide,
        });
        const mesh = new THREE.Mesh(g, m);
        mesh.position.set(...pos);
        mesh.lookAt(0, 0, 0);
        envScene.add(mesh);
        envGeos.push(g);
        envMats.push(m);
      };

      addSoftbox(14, 14, 0xfff5e4, [0, 8, 6]);
      addSoftbox(12, 12, 0xedd0a6, [9, 3, 5]);
      addSoftbox(10, 10, 0xc9a77a, [-9, -2, 4]);
      addSoftbox(12, 8, 0x5c4d3b, [0, -8, 2]);
      addSoftbox(10, 10, 0xdfc196, [0, 3, -9]);

      envRenderTarget = pmremGenerator.fromScene(envScene, 0.04);
      scene.environment = envRenderTarget.texture;
      pmremGenerator.dispose();
      envGeos.forEach((g) => g.dispose());
      envMats.forEach((m) => m.dispose());

      const camera = new THREE.PerspectiveCamera(32, width / height, 0.1, 40);
      camera.position.set(0, 0, 7.2);

      // Calibrated 3-point studio lighting + ambient bounce
      const ambientLight = new THREE.AmbientLight(0xfff1dc, 0.55);
      scene.add(ambientLight);

      const keyLight = new THREE.DirectionalLight(0xfff6e8, 2.75);
      keyLight.position.set(4.8, 5.4, 6.2);
      scene.add(keyLight);

      const rimLight = new THREE.DirectionalLight(0xdfc092, 2.35);
      rimLight.position.set(-5.4, 2.4, -4.0);
      scene.add(rimLight);

      const fillLight = new THREE.PointLight(0xc9a77a, 1.5, 22);
      fillLight.position.set(-1.2, -3.8, 4.8);
      scene.add(fillLight);

      const specularLight = new THREE.PointLight(0xfff8ec, 1.65, 16, 1.6);
      specularLight.position.set(0.8, 1.4, 3.8);
      scene.add(specularLight);

      // Medal root group
      const medalGroup = new THREE.Group();
      scene.add(medalGroup);

      // Machined radial brushed metal maps
      const metalRoughCanvas = document.createElement("canvas");
      const metalBumpCanvas = document.createElement("canvas");
      paintBrushedMetalMaps(metalRoughCanvas, metalBumpCanvas);

      const maxAnisotropy = Math.min(
        renderer.capabilities.getMaxAnisotropy(),
        8
      );

      const metalRoughMap = new THREE.CanvasTexture(metalRoughCanvas);
      metalRoughMap.anisotropy = maxAnisotropy;
      disposables.push(metalRoughMap);

      const metalBumpMap = new THREE.CanvasTexture(metalBumpCanvas);
      metalBumpMap.anisotropy = maxAnisotropy;
      disposables.push(metalBumpMap);

      const champagneGoldMat = new THREE.MeshPhysicalMaterial({
        color: 0xc9a77a,
        metalness: 0.92,
        roughness: 0.28,
        roughnessMap: metalRoughMap,
        bumpMap: metalBumpMap,
        bumpScale: 0.008,
        clearcoat: 0.22,
        clearcoatRoughness: 0.24,
        envMapIntensity: 1.45,
      });
      disposables.push(champagneGoldMat);

      const brightGoldMat = new THREE.MeshPhysicalMaterial({
        color: 0xe2c59a,
        metalness: 0.94,
        roughness: 0.2,
        clearcoat: 0.26,
        clearcoatRoughness: 0.2,
        envMapIntensity: 1.5,
      });
      disposables.push(brightGoldMat);

      // 1. Watertight sculpted LatheGeometry chassis with stepped architectural bezels
      const profile = [
        new THREE.Vector2(0.0, -0.105),
        new THREE.Vector2(1.38, -0.105),
        new THREE.Vector2(1.43, -0.185),
        new THREE.Vector2(1.48, -0.185),
        new THREE.Vector2(1.5, -0.165),
        new THREE.Vector2(1.53, -0.165),
        new THREE.Vector2(1.57, -0.225),
        new THREE.Vector2(1.65, -0.225),
        new THREE.Vector2(1.72, -0.175),
        new THREE.Vector2(1.72, 0.175),
        new THREE.Vector2(1.65, 0.225),
        new THREE.Vector2(1.57, 0.225),
        new THREE.Vector2(1.53, 0.165),
        new THREE.Vector2(1.5, 0.165),
        new THREE.Vector2(1.48, 0.185),
        new THREE.Vector2(1.43, 0.185),
        new THREE.Vector2(1.38, 0.105),
        new THREE.Vector2(0.0, 0.105),
      ];

      const chassisGeo = new THREE.LatheGeometry(profile, 96);
      chassisGeo.rotateX(Math.PI / 2);
      disposables.push(chassisGeo);
      const chassisMesh = new THREE.Mesh(chassisGeo, champagneGoldMat);
      medalGroup.add(chassisMesh);

      // 2. 84 machined circumferential ribs for crisp edge specular glints
      const ribCount = 84;
      const ribGeo = new THREE.BoxGeometry(0.036, 0.036, 0.33);
      disposables.push(ribGeo);
      const ribInstances = new THREE.InstancedMesh(
        ribGeo,
        brightGoldMat,
        ribCount
      );
      disposables.push(ribInstances);
      const dummy = new THREE.Object3D();
      for (let i = 0; i < ribCount; i++) {
        const angle = (i / ribCount) * Math.PI * 2;
        dummy.position.set(
          Math.cos(angle) * 1.724,
          Math.sin(angle) * 1.724,
          0
        );
        dummy.rotation.set(0, 0, angle);
        dummy.updateMatrix();
        ribInstances.setMatrixAt(i, dummy.matrix);
      }
      ribInstances.instanceMatrix.needsUpdate = true;
      medalGroup.add(ribInstances);

      // 3. Recessed front & back face discs with 0.030 Z clearance (zero Z-fighting, zero clipping)
      const colorCanvas = document.createElement("canvas");
      const bumpCanvas = document.createElement("canvas");
      paintMedalFace(colorCanvas, bumpCanvas);

      const faceTexture = new THREE.CanvasTexture(colorCanvas);
      faceTexture.colorSpace = THREE.SRGBColorSpace;
      faceTexture.anisotropy = maxAnisotropy;
      disposables.push(faceTexture);

      const bumpTexture = new THREE.CanvasTexture(bumpCanvas);
      bumpTexture.anisotropy = maxAnisotropy;
      disposables.push(bumpTexture);

      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => {
          if (isDisposed) return;
          paintMedalFace(colorCanvas, bumpCanvas);
          faceTexture.needsUpdate = true;
          bumpTexture.needsUpdate = true;
        });
      }

      const faceMaterial = new THREE.MeshStandardMaterial({
        map: faceTexture,
        bumpMap: bumpTexture,
        bumpScale: 0.022,
        metalness: 0.4,
        roughness: 0.35,
        envMapIntensity: 1.08,
      });
      disposables.push(faceMaterial);

      const faceGeo = new THREE.CircleGeometry(1.375, 96);
      disposables.push(faceGeo);

      const frontFace = new THREE.Mesh(faceGeo, faceMaterial);
      frontFace.position.z = 0.135;
      medalGroup.add(frontFace);

      const backFace = new THREE.Mesh(faceGeo, faceMaterial);
      backFace.position.z = -0.135;
      backFace.rotation.y = Math.PI;
      medalGroup.add(backFace);

      // Interaction state: idle spin + damped tilt + inertial drag (frame-rate independent)
      const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
      let prefersReducedMotion = motionQuery.matches;
      const onMotionChange = (e: MediaQueryListEvent) => {
        prefersReducedMotion = e.matches;
      };
      motionQuery.addEventListener("change", onMotionChange);

      const KEY_BASE = new THREE.Vector3(4.8, 5.4, 6.2);
      const RIM_BASE = new THREE.Vector3(-5.4, 2.4, -4.0);
      const FILL_BASE = new THREE.Vector3(-1.2, -3.8, 4.8);

      let targetTiltX = 0.08;
      let targetTiltY = -0.18;
      let currentTiltX = 0.08;
      let currentTiltY = -0.18;
      let dragTarget = 0;
      let dragCurrent = 0;
      let dragVelocity = 0;
      let isDragging = false;
      let activePointerId: number | null = null;
      let lastPointerX = 0;
      let lastPointerY = 0;
      let lastFrameTime = performance.now();

      const onPointerMove = (e: PointerEvent) => {
        if (isDragging && e.pointerId !== activePointerId) return;

        const rect = canvas.getBoundingClientRect();
        const nx = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
        const ny = ((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1;

        if (isDragging) {
          const dx = e.clientX - lastPointerX;
          const dy = e.clientY - lastPointerY;
          dragTarget += dx * 0.011;
          targetTiltX = THREE.MathUtils.clamp(
            targetTiltX + dy * 0.004,
            -0.38,
            0.38
          );
          lastPointerX = e.clientX;
          lastPointerY = e.clientY;
        } else if (e.pointerType === "mouse") {
          targetTiltY = THREE.MathUtils.clamp(nx, -1, 1) * 0.34;
          targetTiltX = THREE.MathUtils.clamp(-ny, -1, 1) * 0.22;
        }
      };

      const onPointerDown = (e: PointerEvent) => {
        isDragging = true;
        activePointerId = e.pointerId;
        lastPointerX = e.clientX;
        lastPointerY = e.clientY;
        dragVelocity = 0;
        try {
          canvas.setPointerCapture(e.pointerId);
        } catch {
          /* pointer capture opcional */
        }
      };

      const releaseDrag = (pointerType?: string) => {
        if (!isDragging) return;
        isDragging = false;
        activePointerId = null;
        dragTarget =
          dragCurrent + THREE.MathUtils.clamp(dragVelocity, -9, 9) * 0.42;
        if (pointerType && pointerType !== "mouse") {
          targetTiltX = 0.06;
          targetTiltY = 0;
        } else {
          targetTiltX = THREE.MathUtils.clamp(targetTiltX, -0.22, 0.22);
        }
      };

      const onPointerUp = (e: PointerEvent) => {
        if (activePointerId !== null && e.pointerId !== activePointerId) return;
        releaseDrag(e.pointerType);
      };

      const onPointerLeave = () => {
        if (isDragging) return;
        targetTiltX = 0.06;
        targetTiltY = 0;
      };

      canvas.addEventListener("pointermove", onPointerMove);
      canvas.addEventListener("pointerdown", onPointerDown);
      canvas.addEventListener("pointerup", onPointerUp);
      canvas.addEventListener("pointercancel", onPointerUp);
      canvas.addEventListener("pointerleave", onPointerLeave);

      const updateSize = () => {
        if (!renderer || !container) return;
        const w = Math.max(container.clientWidth, 240);
        const h = Math.max(container.clientHeight, 240);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h, false);

        const halfH =
          Math.tan(THREE.MathUtils.degToRad(camera.fov * 0.5)) *
          camera.position.z;
        const halfW = halfH * camera.aspect;
        const minHalfExtent = Math.min(halfW, halfH);
        const safeScale = Math.min(0.95, (minHalfExtent * 0.88) / 1.82);
        medalGroup.scale.setScalar(safeScale);
      };

      resizeObserver = new ResizeObserver(updateSize);
      resizeObserver.observe(container);
      updateSize();

      const startTime = performance.now();

      const stopLoop = () => {
        if (rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
      };

      const renderFrame = (now: number) => {
        if (isDisposed || !renderer) return;

        const dt = Math.min(
          Math.max((now - lastFrameTime) / 1000, 0.001),
          0.05
        );
        lastFrameTime = now;
        const elapsed = (now - startTime) * 0.001;

        const previousDrag = dragCurrent;
        const dragLambda = isDragging ? 20 : 2.5;
        dragCurrent +=
          (dragTarget - dragCurrent) * (1 - Math.exp(-dragLambda * dt));
        dragVelocity = THREE.MathUtils.lerp(
          dragVelocity,
          (dragCurrent - previousDrag) / dt,
          1 - Math.exp(-22 * dt)
        );

        const tiltDamp = 1 - Math.exp(-5.2 * dt);
        currentTiltX += (targetTiltX - currentTiltX) * tiltDamp;
        currentTiltY += (targetTiltY - currentTiltY) * tiltDamp;

        const autoSpin = prefersReducedMotion ? 0 : elapsed * 0.42;
        const floatY = prefersReducedMotion
          ? 0
          : Math.sin(elapsed * 1.45) * 0.065;
        const rotationY = autoSpin + dragCurrent + currentTiltY;

        medalGroup.rotation.y = rotationY;
        medalGroup.rotation.x = currentTiltX;
        medalGroup.position.y = floatY;

        // PBR specular tracking: studio lights + environment map glide with tilt & spin
        keyLight.position.set(
          KEY_BASE.x - currentTiltY * 5.2 + Math.sin(rotationY * 0.5) * 1.1,
          KEY_BASE.y + currentTiltX * 4.2,
          KEY_BASE.z
        );
        rimLight.position.set(
          RIM_BASE.x + currentTiltY * 3.6,
          RIM_BASE.y - currentTiltX * 3.2,
          RIM_BASE.z
        );
        fillLight.position.set(
          FILL_BASE.x + Math.cos(rotationY * 0.5) * 0.9,
          FILL_BASE.y + currentTiltX * 2.4,
          FILL_BASE.z
        );
        specularLight.position.set(
          -currentTiltY * 4.2 + Math.sin(rotationY) * 1.15,
          1.2 + currentTiltX * 3.8,
          3.8
        );

        const motionBoost = Math.min(0.55, Math.abs(dragVelocity) * 0.06);
        keyLight.intensity =
          2.75 + motionBoost + 0.24 * Math.abs(Math.sin(rotationY * 1.5));
        specularLight.intensity =
          1.65 + motionBoost * 0.75 + Math.hypot(currentTiltX, currentTiltY) * 0.9;

        scene.environmentRotation.set(
          -currentTiltX * 0.6,
          rotationY * 0.28 - currentTiltY * 0.85,
          0
        );

        renderer.render(scene, camera);
      };

      const animate = (now: number) => {
        rafId = 0;
        if (isDisposed || !renderer || !isInView || !isPageVisible) return;
        renderFrame(now);
        if (!isDisposed && isInView && isPageVisible) {
          rafId = window.requestAnimationFrame(animate);
        }
      };

      const startLoop = () => {
        if (isDisposed || !renderer || !isInView || !isPageVisible || rafId) {
          return;
        }
        lastFrameTime = performance.now();
        rafId = window.requestAnimationFrame(animate);
      };

      renderFrame(performance.now());

      intersectionObserver = new IntersectionObserver(
        (entries) => {
          isInView = entries.some((entry) => entry.isIntersecting);
          if (isInView) {
            startLoop();
          } else {
            stopLoop();
          }
        },
        { threshold: 0.05 }
      );
      intersectionObserver.observe(container);

      const onVisibilityChange = () => {
        isPageVisible = !document.hidden;
        if (isPageVisible) {
          startLoop();
        } else {
          stopLoop();
        }
      };
      document.addEventListener("visibilitychange", onVisibilityChange);

      return () => {
        isDisposed = true;
        stopLoop();
        resizeObserver?.disconnect();
        intersectionObserver?.disconnect();
        document.removeEventListener("visibilitychange", onVisibilityChange);
        motionQuery.removeEventListener("change", onMotionChange);
        canvas.removeEventListener("pointermove", onPointerMove);
        canvas.removeEventListener("pointerdown", onPointerDown);
        canvas.removeEventListener("pointerup", onPointerUp);
        canvas.removeEventListener("pointercancel", onPointerUp);
        canvas.removeEventListener("pointerleave", onPointerLeave);
        canvas.removeEventListener("webglcontextlost", handleContextLost);
        envRenderTarget?.dispose();
        disposables.forEach((d) => d.dispose());
        renderer?.dispose();
        if (canvas.parentNode === container) {
          container.removeChild(canvas);
        }
      };
    } catch {
      queueMicrotask(() => {
        if (!isDisposed) setWebglFailed(true);
      });
      envRenderTarget?.dispose();
      disposables.forEach((d) => d.dispose());
      if (renderer) {
        renderer.dispose();
      }
      return undefined;
    }
  }, []);

  if (webglFailed) {
    return <MedalFallbackSvg />;
  }

  return (
    <div
      ref={hostRef}
      aria-label="Medalha 3D interativa JLH Planejados — 5+ anos de garantia"
      role="img"
      className="relative h-full w-full cursor-grab active:cursor-grabbing select-none"
    />
  );
}
