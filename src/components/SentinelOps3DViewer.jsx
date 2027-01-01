import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

const STATUS_HEX = {
  source: 0x141413,
  process: 0x57554e,
  gate: 0xb91c1c,
  healthy: 0x1d6f42,
  alert: 0xd97706,
  orange: 0xe84a1a,
};

function createLabelSprite(indexText, titleText, subText) {
  const canvas = document.createElement('canvas');
  const dpr = 2;
  canvas.width = 320 * dpr;
  canvas.height = 96 * dpr;
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);

  // Warm paper pill with carbon border
  ctx.fillStyle = '#FAF9F5';
  ctx.fillRect(6, 6, 308, 84);
  ctx.strokeStyle = '#141413';
  ctx.lineWidth = 2.5;
  ctx.strokeRect(6, 6, 308, 84);

  // Left index tag
  ctx.fillStyle = '#141413';
  ctx.fillRect(6, 6, 44, 84);
  ctx.fillStyle = '#FAF9F5';
  ctx.font = '700 18px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(indexText, 28, 48);

  // Title
  ctx.fillStyle = '#141413';
  ctx.font = '700 19px "Space Grotesk", "Inter", sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(titleText, 64, 42);

  // Sublabel
  ctx.fillStyle = '#57554E';
  ctx.font = '500 14px "JetBrains Mono", monospace';
  ctx.fillText(subText, 64, 68);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;

  const material = new THREE.SpriteMaterial({
    map: texture,
    transparent: true,
    depthTest: false,
  });
  const sprite = new THREE.Sprite(material);
  sprite.scale.set(2.55, 0.76, 1);
  return { sprite, texture, material };
}

export default function SentinelOps3DViewer({
  nodes,
  edges,
  selectedNodeId,
  onSelectNode,
  mode,
  incidentPhase,
  resetTrigger,
  prefersReducedMotion,
  onWebGLUnavailable,
}) {
  const mountRef = useRef(null);
  const stateRef = useRef({
    selectedNodeId,
    mode,
    incidentPhase,
    prefersReducedMotion,
    onSelectNode,
  });
  const controlsRef = useRef(null);
  const cameraRef = useRef(null);

  useEffect(() => {
    stateRef.current = {
      selectedNodeId,
      mode,
      incidentPhase,
      prefersReducedMotion,
      onSelectNode,
    };
  }, [selectedNodeId, mode, incidentPhase, prefersReducedMotion, onSelectNode]);

  // Imperative camera reset
  useEffect(() => {
    if (!resetTrigger || !cameraRef.current || !controlsRef.current) return;
    cameraRef.current.position.set(0.4, 8.6, 11.4);
    controlsRef.current.target.set(0.2, 0.3, 0.1);
    controlsRef.current.update();
  }, [resetTrigger]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: false,
        powerPreference: 'high-performance',
      });
    } catch {
      onWebGLUnavailable?.();
      return;
    }

    const width = container.clientWidth || 720;
    const height = container.clientHeight || 390;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0xfaf9f5, 1);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xfaf9f5);

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    camera.position.set(0.4, 8.6, 11.4);
    cameraRef.current = camera;

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.enablePan = false;
    controls.minDistance = 7;
    controls.maxDistance = 20;
    controls.minPolarAngle = 0.25;
    controls.maxPolarAngle = Math.PI / 2.25;
    controls.target.set(0.2, 0.3, 0.1);
    controls.update();
    controlsRef.current = controls;

    // Soft Swiss CAD Architectural Lighting
    const ambient = new THREE.AmbientLight(0xffffff, 0.85);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xfffdf8, 0.75);
    keyLight.position.set(8, 14, 10);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xeceae2, 0.4);
    rimLight.position.set(-10, 6, -8);
    scene.add(rimLight);

    // Subtle Swiss Blueprint Floor Grid
    const grid = new THREE.GridHelper(22, 22, 0xb8b4a8, 0xdfddd4);
    grid.position.y = -0.02;
    scene.add(grid);

    // Track disposable resources
    const disposables = [];
    const nodeGroups = {};
    const clickableMeshes = [];
    const nodeMap = {};

    const baseGeo = new THREE.BoxGeometry(2.1, 0.62, 1.35);
    const capGeo = new THREE.BoxGeometry(2.12, 0.1, 1.37);
    const shadowGeo = new THREE.PlaneGeometry(2.26, 1.5);
    const edgeGeo = new THREE.EdgesGeometry(baseGeo);
    const selectGeo = new THREE.EdgesGeometry(new THREE.BoxGeometry(2.3, 0.82, 1.55));
    disposables.push(baseGeo, capGeo, shadowGeo, edgeGeo, selectGeo);

    nodes.forEach((n) => {
      nodeMap[n.id] = n;
      const group = new THREE.Group();
      group.position.set(n.pos3D[0], 0, n.pos3D[2]);

      // Ground contact shadow plane
      const shadowMat = new THREE.MeshBasicMaterial({
        color: 0x141413,
        transparent: true,
        opacity: 0.08,
      });
      const shadowMesh = new THREE.Mesh(shadowGeo, shadowMat);
      shadowMesh.rotation.x = -Math.PI / 2;
      shadowMesh.position.y = 0.01;
      group.add(shadowMesh);
      disposables.push(shadowMat);

      // Lifted block container
      const blockGroup = new THREE.Group();
      blockGroup.position.y = 0.34;

      const bodyMat = new THREE.MeshStandardMaterial({
        color: 0xf4f3ee,
        roughness: 0.88,
        metalness: 0.04,
      });
      const bodyMesh = new THREE.Mesh(baseGeo, bodyMat);
      bodyMesh.userData = { nodeId: n.id };
      blockGroup.add(bodyMesh);
      clickableMeshes.push(bodyMesh);
      disposables.push(bodyMat);

      // Carbon ink architectural outline
      const outlineMat = new THREE.LineBasicMaterial({ color: 0x141413 });
      const outline = new THREE.LineSegments(edgeGeo, outlineMat);
      blockGroup.add(outline);
      disposables.push(outlineMat);

      // Status top cap strip
      const capColor = STATUS_HEX[n.status] || STATUS_HEX.process;
      const capMat = new THREE.MeshStandardMaterial({
        color: capColor,
        roughness: 0.6,
        metalness: 0.05,
      });
      const capMesh = new THREE.Mesh(capGeo, capMat);
      capMesh.position.y = 0.36;
      capMesh.userData = { nodeId: n.id };
      blockGroup.add(capMesh);
      clickableMeshes.push(capMesh);
      disposables.push(capMat);

      // Selection registration wireframe
      const selMat = new THREE.LineBasicMaterial({
        color: 0xe84a1a,
        transparent: true,
        opacity: 0,
      });
      const selFrame = new THREE.LineSegments(selectGeo, selMat);
      selFrame.position.y = 0.04;
      blockGroup.add(selFrame);
      disposables.push(selMat);

      // Crisp floating CAD label sprite
      const { sprite, texture, material: spriteMat } = createLabelSprite(
        n.index,
        n.shortLabel,
        n.sublabel
      );
      sprite.position.set(0, 1.05, 0);
      blockGroup.add(sprite);
      disposables.push(texture, spriteMat);

      group.add(blockGroup);
      scene.add(group);

      nodeGroups[n.id] = {
        group,
        blockGroup,
        bodyMat,
        capMat,
        selMat,
        baseCapColor: capColor,
      };
    });

    // Build 3D Edges & Animated Signal Packets
    const packetGeo = new THREE.SphereGeometry(0.11, 14, 14);
    disposables.push(packetGeo);

    const edgeObjects = edges.map((edge, idx) => {
      const from = nodeMap[edge.from];
      const to = nodeMap[edge.to];
      if (!from || !to) return null;

      const start = new THREE.Vector3(from.pos3D[0], 0.32, from.pos3D[2]);
      const end = new THREE.Vector3(to.pos3D[0], 0.32, to.pos3D[2]);
      const mid = start.clone().lerp(end, 0.5);
      mid.y += edge.incidentOnly ? 1.15 : 0.22;

      const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
      const pts = curve.getPoints(28);
      const lineGeo = new THREE.BufferGeometry().setFromPoints(pts);
      const lineMat = new THREE.LineBasicMaterial({
        color: edge.incidentOnly ? 0xb91c1c : 0x7a776e,
        transparent: true,
        opacity: edge.incidentOnly ? 0.0 : 0.85,
      });
      const line = new THREE.Line(lineGeo, lineMat);
      scene.add(line);
      disposables.push(lineGeo, lineMat);

      const packetMat = new THREE.MeshBasicMaterial({ color: 0xe84a1a });
      const packet = new THREE.Mesh(packetGeo, packetMat);
      packet.visible = !edge.incidentOnly;
      scene.add(packet);
      disposables.push(packetMat);

      return {
        edge,
        curve,
        lineMat,
        packet,
        packetMat,
        offset: (idx * 0.19) % 1,
      };
    }).filter(Boolean);

    // Raycasting for Click & Hover
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let downX = 0;
    let downY = 0;

    const getHitNode = (clientX, clientY) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(clickableMeshes, false);
      return hits[0]?.object?.userData?.nodeId || null;
    };

    const onPointerDown = (e) => {
      downX = e.clientX;
      downY = e.clientY;
    };

    const onPointerUp = (e) => {
      const moved = Math.hypot(e.clientX - downX, e.clientY - downY);
      if (moved > 6) return;
      const hitId = getHitNode(e.clientX, e.clientY);
      if (hitId) {
        stateRef.current.onSelectNode?.(hitId);
      }
    };

    const onPointerMove = (e) => {
      const hitId = getHitNode(e.clientX, e.clientY);
      renderer.domElement.style.cursor = hitId ? 'pointer' : 'grab';
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointerup', onPointerUp);
    renderer.domElement.addEventListener('pointermove', onPointerMove);

    // Resize observer
    const resizeObserver = new ResizeObserver(() => {
      if (!container) return;
      const w = container.clientWidth || 720;
      const h = container.clientHeight || 390;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    // Animation loop
    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();
      const {
        selectedNodeId: selId,
        mode: curMode,
        incidentPhase: phase,
        prefersReducedMotion: reduced,
      } = stateRef.current;

      // Update node elevation & status colors
      Object.entries(nodeGroups).forEach(([id, obj]) => {
        const isSel = id === selId;
        let targetY = isSel ? 0.56 : 0.34;
        let targetCap = obj.baseCapColor;
        let targetBody = isSel ? 0x141413 : 0xf4f3ee;

        if (curMode === 'incident') {
          if (phase === 0 && id === 'k8s') {
            targetCap = STATUS_HEX.gate;
            targetY = 0.52;
          } else if (phase === 1 && (id === 'k8s' || id === 'obs')) {
            targetCap = id === 'obs' ? STATUS_HEX.alert : STATUS_HEX.gate;
            targetY = 0.52;
          } else if (phase === 2 && (id === 'argocd' || id === 'k8s')) {
            targetCap = STATUS_HEX.orange;
            targetY = 0.54;
          } else if (phase === 3 && (id === 'k8s' || id === 'obs')) {
            targetCap = STATUS_HEX.healthy;
          }
        }

        obj.blockGroup.position.y += (targetY - obj.blockGroup.position.y) * 0.14;
        obj.capMat.color.setHex(targetCap);
        obj.bodyMat.color.setHex(targetBody);
        obj.selMat.opacity = isSel ? 1 : 0;
      });

      // Update edges & animated signal packets
      edgeObjects.forEach((eo) => {
        const { edge, curve, lineMat, packet, packetMat, offset } = eo;

        if (edge.incidentOnly) {
          const showIncidentEdge = curMode === 'incident' && (phase === 1 || phase === 2);
          lineMat.opacity = showIncidentEdge ? 0.95 : 0;
          packet.visible = showIncidentEdge && !reduced;
          packetMat.color.setHex(phase === 1 ? STATUS_HEX.gate : STATUS_HEX.orange);
        } else {
          let highlight = false;
          let colorHex = STATUS_HEX.orange;
          if (curMode === 'incident') {
            if (phase === 0 && edge.from === 'argocd' && edge.to === 'k8s') {
              highlight = true;
              colorHex = STATUS_HEX.gate;
            } else if (phase === 1 && edge.from === 'k8s' && edge.to === 'obs') {
              highlight = true;
              colorHex = STATUS_HEX.alert;
            } else if (phase === 2 && edge.from === 'argocd' && edge.to === 'k8s') {
              highlight = true;
              colorHex = STATUS_HEX.orange;
            } else if (phase === 3 && (edge.to === 'k8s' || edge.to === 'obs')) {
              highlight = true;
              colorHex = STATUS_HEX.healthy;
            }
          }
          lineMat.color.setHex(highlight ? colorHex : 0x7a776e);
          packetMat.color.setHex(colorHex);
          packet.visible = !reduced;
        }

        if (packet.visible) {
          const t = (elapsed * 0.34 + offset) % 1;
          curve.getPointAt(t, packet.position);
        }
      });

      controls.update();
      renderer.render(scene, camera);
    };

    animate();

    return () => {
      window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      controls.dispose();
      disposables.forEach((d) => d.dispose?.());
      renderer.dispose();
    };
  }, [nodes, edges, onWebGLUnavailable]);

  return (
    <div
      ref={mountRef}
      data-lenis-prevent
      className="w-full h-[360px] sm:h-[420px] bg-[#FAF9F5] relative cursor-grab active:cursor-grabbing"
      aria-label="Interactive 3D Swiss CAD SentinelOps Architecture"
    />
  );
}
