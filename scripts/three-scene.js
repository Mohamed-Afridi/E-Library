/* ============================================================
   BIBLIOVERSE — THREE.JS HERO SCENE
   Floating 3D books in the hero section
   ============================================================ */
'use strict';

(function initThreeScene() {
  const canvas = document.getElementById('three-canvas');
  if (!canvas || typeof THREE === 'undefined') return;

  /* ── Renderer ── */
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setClearColor(0x000000, 0);

  /* ── Scene / Camera ── */
  const scene  = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(55, window.innerWidth / window.innerHeight, 0.1, 100);
  camera.position.set(0, 0, 8);

  /* ── Lighting ── */
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
  scene.add(ambientLight);

  const dirLight = new THREE.DirectionalLight(0xa78bfa, 1.2);
  dirLight.position.set(5, 8, 5);
  scene.add(dirLight);

  const pointLight1 = new THREE.PointLight(0x7c3aed, 1.5, 20);
  pointLight1.position.set(-4, 3, 3);
  scene.add(pointLight1);

  const pointLight2 = new THREE.PointLight(0x0ea5e9, 1.0, 20);
  pointLight2.position.set(4, -2, 2);
  scene.add(pointLight2);

  /* ── Book color palettes ── */
  const bookColors = [
    [0x7c3aed, 0xa78bfa],
    [0x0ea5e9, 0x38bdf8],
    [0xf59e0b, 0xfcd34d],
    [0x10b981, 0x34d399],
    [0xf43f5e, 0xfb7185],
    [0x8b5cf6, 0xec4899],
    [0x0891b2, 0x06b6d4],
    [0xd97706, 0xf59e0b],
    [0x059669, 0x10b981],
    [0x818cf8, 0xa78bfa],
  ];

  /* ── Create a book mesh (box = spine/body) ── */
  function createBook(colorPair, x, y, z, rotX, rotY, scale) {
    const group = new THREE.Group();

    /* Book body */
    const bodyGeo = new THREE.BoxGeometry(0.6, 0.85, 0.12);
    const bodyMat = new THREE.MeshPhongMaterial({
      color: colorPair[0],
      shininess: 80,
      specular: new THREE.Color(colorPair[1]),
    });
    const body = new THREE.Mesh(bodyGeo, bodyMat);
    group.add(body);

    /* Book spine */
    const spineGeo = new THREE.BoxGeometry(0.06, 0.85, 0.12);
    const spineMat = new THREE.MeshPhongMaterial({
      color: colorPair[1],
      shininess: 40,
    });
    const spine = new THREE.Mesh(spineGeo, spineMat);
    spine.position.x = -0.33;
    group.add(spine);

    /* Pages (white edge) */
    const pagesGeo = new THREE.BoxGeometry(0.55, 0.80, 0.09);
    const pagesMat = new THREE.MeshPhongMaterial({
      color: 0xfafafa,
      shininess: 20,
    });
    const pages = new THREE.Mesh(pagesGeo, pagesMat);
    pages.position.z = 0.11;
    group.add(pages);

    group.position.set(x, y, z);
    group.rotation.set(rotX, rotY, 0);
    group.scale.setScalar(scale);
    scene.add(group);
    return group;
  }

  /* ── Spawn books spread across the canvas ── */
  const books = [];
  const bookDefs = [
    { x: -5.5, y:  1.5, z: -2.0, rx: 0.2,  ry: 0.6,  s: 1.4, speed: 0.8, amp: 0.6 },
    { x: -3.5, y: -1.8, z: -1.0, rx: -0.3, ry: -0.4, s: 1.1, speed: 1.1, amp: 0.5 },
    { x: -1.5, y:  2.5, z: -3.0, rx: 0.1,  ry: 0.8,  s: 1.6, speed: 0.6, amp: 0.8 },
    { x:  1.0, y: -2.2, z: -2.5, rx: -0.2, ry: -0.5, s: 1.0, speed: 1.3, amp: 0.4 },
    { x:  3.5, y:  1.0, z: -1.5, rx: 0.3,  ry: 0.7,  s: 1.3, speed: 0.9, amp: 0.7 },
    { x:  5.5, y: -1.0, z: -0.5, rx: -0.1, ry: -0.6, s: 1.5, speed: 0.7, amp: 0.6 },
    { x: -4.5, y:  0.0, z: -4.0, rx: 0.4,  ry: 1.0,  s: 0.8, speed: 1.4, amp: 0.3 },
    { x:  2.0, y:  3.0, z: -5.0, rx: -0.3, ry: -0.8, s: 1.2, speed: 0.5, amp: 0.9 },
    { x: -2.0, y: -3.0, z: -3.5, rx: 0.2,  ry: 0.4,  s: 0.9, speed: 1.2, amp: 0.5 },
    { x:  4.5, y:  2.5, z: -4.5, rx: -0.4, ry: -1.0, s: 1.0, speed: 0.8, amp: 0.7 },
  ];

  bookDefs.forEach((def, i) => {
    const pair = bookColors[i % bookColors.length];
    const book = createBook(pair, def.x, def.y, def.z, def.rx, def.ry, def.s);
    books.push({ mesh: book, ...def, originY: def.y, originX: def.x, phase: Math.random() * Math.PI * 2 });
  });

  /* ── Particle stars ── */
  const starCount  = 120;
  const starGeo    = new THREE.BufferGeometry();
  const starPos    = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount; i++) {
    starPos[i * 3]     = (Math.random() - 0.5) * 20;
    starPos[i * 3 + 1] = (Math.random() - 0.5) * 14;
    starPos[i * 3 + 2] = (Math.random() - 0.5) * 10 - 6;
  }
  starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
  const starMat  = new THREE.PointsMaterial({ color: 0xa78bfa, size: 0.04, transparent: true, opacity: 0.7 });
  const stars    = new THREE.Points(starGeo, starMat);
  scene.add(stars);

  /* ── Mouse parallax ── */
  const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
  document.addEventListener('mousemove', e => {
    mouse.targetX = (e.clientX / window.innerWidth  - 0.5) * 2;
    mouse.targetY = (e.clientY / window.innerHeight - 0.5) * 2;
  });

  /* ── Clock ── */
  const clock = new THREE.Clock();

  /* ── Animation loop ── */
  function animate() {
    requestAnimationFrame(animate);

    const t = clock.getElapsedTime();

    /* Smooth mouse lerp */
    mouse.x += (mouse.targetX - mouse.x) * 0.04;
    mouse.y += (mouse.targetY - mouse.y) * 0.04;

    /* Camera gentle drift */
    camera.position.x = mouse.x * 0.4;
    camera.position.y = -mouse.y * 0.25;
    camera.lookAt(0, 0, 0);

    /* Animate books */
    books.forEach(b => {
      b.mesh.position.y = b.originY + Math.sin(t * b.speed + b.phase) * b.amp;
      b.mesh.position.x = b.originX + Math.cos(t * b.speed * 0.6 + b.phase) * (b.amp * 0.3);
      b.mesh.rotation.y += 0.003 * b.speed;
      b.mesh.rotation.x  = b.rx + Math.sin(t * 0.3 + b.phase) * 0.08;
    });

    /* Rotate star field slowly */
    stars.rotation.y = t * 0.01;
    stars.rotation.x = t * 0.006;

    /* Pulse point lights */
    pointLight1.intensity = 1.5 + Math.sin(t * 0.8) * 0.5;
    pointLight2.intensity = 1.0 + Math.cos(t * 0.6) * 0.4;

    renderer.render(scene, camera);
  }

  /* ── Resize ── */
  function onResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  }
  window.addEventListener('resize', onResize);

  /* ── Reduce quality on low-end (check performance.memory if available) ── */
  const isLowEnd = navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2;
  if (isLowEnd) {
    renderer.setPixelRatio(1);
    starMat.size = 0.06;
  }

  animate();
})();
