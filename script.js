// ================= 1. CINEMATIC 3D BMW ENTRANCE ANIMATION =================
(function initBmwEntrance() {
  const preloader = document.getElementById('sitePreloader');
  const canvas = document.getElementById('bmw3dCanvas');
  const headingWrap = document.getElementById('preloaderHeading');
  const logoPortal = document.getElementById('bmwLogoPortal');
  const skipBtn = document.getElementById('skipIntroBtn');
  const heroItems = document.querySelectorAll('.entrance-item');

  let introFinished = false;

  function finishIntro() {
    if (introFinished) return;
    introFinished = true;
    if (preloader) preloader.classList.add('hidden');
    heroItems.forEach((item) => item.classList.add('entered'));
  }

  if (skipBtn) {
    skipBtn.addEventListener('click', finishIntro);
  }

  // Fallback if Three.js fails to load
  if (typeof THREE === 'undefined' || !canvas) {
    setTimeout(() => {
      if (logoPortal) logoPortal.classList.add('zoom-open');
      setTimeout(finishIntro, 950);
    }, 1500);
    return;
  }

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, window.innerWidth / window.innerHeight, 0.1, 100);
  camera.position.set(0, 1.55, 7.2);
  camera.lookAt(0, 0.55, 0);

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;

  // Studio & Headlight Lighting
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.75);
  scene.add(ambientLight);

  const keyLight = new THREE.DirectionalLight(0xffffff, 1.6);
  keyLight.position.set(5, 8, 7);
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0x38bdf8, 1.2);
  rimLight.position.set(-6, 4, -5);
  scene.add(rimLight);

  // Build Detailed 3D BMW Sports Coupe
  const carGroup = new THREE.Group();

  // Materials
  const bmwBluePaint = new THREE.MeshStandardMaterial({
    color: 0x0a3d62,
    metalness: 0.85,
    roughness: 0.18
  });
  const blackTrim = new THREE.MeshStandardMaterial({
    color: 0x0b0f17,
    metalness: 0.5,
    roughness: 0.4
  });
  const chromeMat = new THREE.MeshStandardMaterial({
    color: 0xf8fafc,
    metalness: 0.95,
    roughness: 0.1
  });
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0x091522,
    metalness: 0.9,
    roughness: 0.08,
    transparent: true,
    opacity: 0.88
  });
  const angelEyeMat = new THREE.MeshBasicMaterial({ color: 0xe0f2fe });

  // Lower Chassis Body
  const lowerBody = new THREE.Mesh(new THREE.BoxGeometry(2.05, 0.56, 4.45), bmwBluePaint);
  lowerBody.position.y = 0.54;
  carGroup.add(lowerBody);

  // Sculpted Hood Slope
  const hood = new THREE.Mesh(new THREE.BoxGeometry(1.94, 0.22, 1.55), bmwBluePaint);
  hood.position.set(0, 0.78, 1.32);
  hood.rotation.x = 0.08;
  carGroup.add(hood);

  // Cabin / Roofline
  const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.68, 0.52, 2.05), bmwBluePaint);
  cabin.position.set(0, 1.04, -0.22);
  carGroup.add(cabin);

  // Front Windshield & Side Windows
  const windshield = new THREE.Mesh(new THREE.BoxGeometry(1.58, 0.46, 0.75), glassMat);
  windshield.position.set(0, 1.02, 0.78);
  windshield.rotation.x = -0.58;
  carGroup.add(windshield);

  const sideGlass = new THREE.Mesh(new THREE.BoxGeometry(1.72, 0.38, 1.75), glassMat);
  sideGlass.position.set(0, 1.03, -0.22);
  carGroup.add(sideGlass);

  // Front Bumper & Splitter
  const frontBumper = new THREE.Mesh(new THREE.BoxGeometry(2.08, 0.42, 0.35), bmwBluePaint);
  frontBumper.position.set(0, 0.46, 2.22);
  carGroup.add(frontBumper);

  const frontLip = new THREE.Mesh(new THREE.BoxGeometry(2.12, 0.09, 0.42), blackTrim);
  frontLip.position.set(0, 0.26, 2.26);
  carGroup.add(frontLip);

  // Iconic BMW Twin Kidney Grille
  [-0.24, 0.24].forEach((gx) => {
    const grilleFrame = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.24, 0.08), chromeMat);
    grilleFrame.position.set(gx, 0.56, 2.38);
    carGroup.add(grilleFrame);

    const grilleCore = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.19, 0.09), blackTrim);
    grilleCore.position.set(gx, 0.56, 2.385);
    carGroup.add(grilleCore);
  });

  // Glowing BMW Angel-Eye Headlights
  [-0.72, 0.72].forEach((hx) => {
    const housing = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.16, 0.12), blackTrim);
    housing.position.set(hx, 0.6, 2.36);
    carGroup.add(housing);

    [-0.09, 0.09].forEach((ringOffset) => {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.055, 0.013, 12, 24), angelEyeMat);
      ring.position.set(hx + ringOffset, 0.6, 2.425);
      carGroup.add(ring);
    });
  });

  // Hood BMW Roundel Badge
  const badgeBase = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.02, 24), chromeMat);
  badgeBase.position.set(0, 0.76, 2.15);
  badgeBase.rotation.x = 0.28;
  carGroup.add(badgeBase);

  const badgeInner = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.025, 24), new THREE.MeshBasicMaterial({ color: 0x0284c7 }));
  badgeInner.position.set(0, 0.763, 2.152);
  badgeInner.rotation.x = 0.28;
  carGroup.add(badgeInner);

  // Side Mirrors & Rear Spoiler
  [-1.08, 1.08].forEach((mx) => {
    const mirror = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.11, 0.16), bmwBluePaint);
    mirror.position.set(mx, 0.88, 0.55);
    carGroup.add(mirror);
  });

  const spoiler = new THREE.Mesh(new THREE.BoxGeometry(1.86, 0.06, 0.24), blackTrim);
  spoiler.position.set(0, 0.88, -2.12);
  carGroup.add(spoiler);

  // 4 Wheels with Alloy Rims
  const wheels = [];
  const wheelPositions = [
    [-1.02, 0.36, 1.38],
    [1.02, 0.36, 1.38],
    [-1.02, 0.36, -1.38],
    [1.02, 0.36, -1.38]
  ];

  wheelPositions.forEach(([wx, wy, wz]) => {
    const wheelGroup = new THREE.Group();
    const tire = new THREE.Mesh(
      new THREE.CylinderGeometry(0.36, 0.36, 0.26, 28),
      new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.75 })
    );
    tire.rotation.z = Math.PI / 2;
    wheelGroup.add(tire);

    const rim = new THREE.Mesh(
      new THREE.CylinderGeometry(0.24, 0.24, 0.27, 16),
      chromeMat
    );
    rim.rotation.z = Math.PI / 2;
    wheelGroup.add(rim);

    wheelGroup.position.set(wx, wy, wz);
    carGroup.add(wheelGroup);
    wheels.push(wheelGroup);
  });

  // Start BMW off-screen left, angled side-on
  carGroup.position.set(-7.5, 0, 0.4);
  carGroup.rotation.y = Math.PI / 2; // Facing right as it drives in
  scene.add(carGroup);

  window.addEventListener('resize', () => {
    if (introFinished) return;
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  const startTime = performance.now();
  let portalTriggered = false;

  function animateBmwIntro(now) {
    if (introFinished) return;
    const elapsed = (now - startTime) / 1000;

    // Phase 1 (0s - 1.35s): BMW drives in from left to center
    if (elapsed < 1.35) {
      const t = elapsed / 1.35;
      const easeOut = 1 - Math.pow(1 - t, 3);
      carGroup.position.x = -7.5 + 7.5 * easeOut;
      wheels.forEach((w) => (w.rotation.x += 0.28));
    }
    // Phase 2 (1.35s - 2.45s): BMW smoothly rotates to face the front (camera)
    else if (elapsed < 2.45) {
      const t = (elapsed - 1.35) / 1.1;
      const easeInOut = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      carGroup.position.x = 0;
      carGroup.rotation.y = (Math.PI / 2) * (1 - easeInOut);
      // Slight camera push toward front bumper/logo
      camera.position.z = 7.2 - easeInOut * 2.3;
      camera.position.y = 1.55 - easeInOut * 0.35;
      wheels.forEach((w) => (w.rotation.x += 0.08 * (1 - t)));
    }
    // Phase 3 (2.45s+): BMW Logo Zooms Open to Reveal Portfolio
    else {
      carGroup.rotation.y = 0;
      if (!portalTriggered) {
        portalTriggered = true;
        if (headingWrap) headingWrap.classList.add('fade-out');
        if (preloader) preloader.classList.add('portal-opening');
        if (logoPortal) logoPortal.classList.add('zoom-open');

        setTimeout(() => {
          finishIntro();
        }, 1050);
      }
    }

    renderer.render(scene, camera);
    requestAnimationFrame(animateBmwIntro);
  }

  requestAnimationFrame(animateBmwIntro);
})();

// ================= 2. FAST & SMOOTH CURSOR + WHITE-SILVER SHINY TRAIL =================
const cursorRing = document.getElementById('cursorRing');
const trailCanvas = document.getElementById('cursorTrailCanvas');
const trailCtx = trailCanvas.getContext('2d');

let mouseX = window.innerWidth / 2;
let mouseY = window.innerHeight / 2;
let ringX = mouseX;
let ringY = mouseY;
let silverParticles = [];

function resizeTrailCanvas() {
  trailCanvas.width = window.innerWidth;
  trailCanvas.height = window.innerHeight;
}
resizeTrailCanvas();
window.addEventListener('resize', resizeTrailCanvas);

class SilverSpark {
  constructor(x, y) {
    this.x = x + (Math.random() - 0.5) * 8;
    this.y = y + (Math.random() - 0.5) * 8;
    this.size = Math.random() * 3.2 + 1.2;
    this.speedX = (Math.random() - 0.5) * 0.8;
    this.speedY = (Math.random() - 0.5) * 0.8;
    this.alpha = 1;
    const shades = ['255, 255, 255', '226, 232, 240', '203, 213, 225'];
    this.color = shades[Math.floor(Math.random() * shades.length)];
  }

  update() {
    this.x += this.speedX;
    this.y += this.speedY;
    this.alpha -= 0.032;
    this.size *= 0.96;
  }

  draw() {
    trailCtx.save();
    trailCtx.shadowBlur = 10;
    trailCtx.shadowColor = 'rgba(255, 255, 255, 0.9)';
    trailCtx.fillStyle = `rgba(${this.color}, ${this.alpha})`;
    trailCtx.beginPath();
    trailCtx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    trailCtx.fill();
    trailCtx.restore();
  }
}

window.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  for (let i = 0; i < 2; i++) {
    silverParticles.push(new SilverSpark(mouseX, mouseY));
  }
});

function animateCursorAndTrail() {
  ringX += (mouseX - ringX) * 0.28;
  ringY += (mouseY - ringY) * 0.28;
  cursorRing.style.left = `${ringX}px`;
  cursorRing.style.top = `${ringY}px`;

  trailCtx.clearRect(0, 0, trailCanvas.width, trailCanvas.height);
  for (let i = silverParticles.length - 1; i >= 0; i--) {
    silverParticles[i].update();
    silverParticles[i].draw();
    if (silverParticles[i].alpha <= 0.02) {
      silverParticles.splice(i, 1);
    }
  }
  requestAnimationFrame(animateCursorAndTrail);
}
animateCursorAndTrail();

document.querySelectorAll('a, button, .logo-item, .service-card, .service-arrow-btn, .stat-item, .skill-card, .process-step-card, .portfolio-card, .blog-card, .slider-btn').forEach((el) => {
  el.addEventListener('mouseenter', () => cursorRing.classList.add('hover-active'));
  el.addEventListener('mouseleave', () => cursorRing.classList.remove('hover-active'));
});

// ================= 3. HERO INFINITE WHITE FOAM ("JHAAG") & CURSOR INTERACTION =================
const heroSection = document.getElementById('heroSection');
const foamCanvas = document.getElementById('heroFoamCanvas');
const foamCtx = foamCanvas.getContext('2d');

let foamBubbles = [];
let heroMouse = { x: null, y: null, radius: 140 };

function resizeFoamCanvas() {
  if (!foamCanvas || !heroSection) return;
  foamCanvas.width = heroSection.offsetWidth;
  foamCanvas.height = heroSection.offsetHeight;
}
resizeFoamCanvas();
window.addEventListener('resize', () => {
  resizeFoamCanvas();
  initFoamBubbles();
});

if (heroSection) {
  heroSection.addEventListener('mousemove', (e) => {
    const rect = foamCanvas.getBoundingClientRect();
    heroMouse.x = e.clientX - rect.left;
    heroMouse.y = e.clientY - rect.top;
  });

  heroSection.addEventListener('mouseleave', () => {
    heroMouse.x = null;
    heroMouse.y = null;
  });
}

class WhiteFoamBubble {
  constructor() {
    this.reset(true);
  }

  reset(randomY = false) {
    this.x = Math.random() * foamCanvas.width;
    this.y = randomY ? Math.random() * foamCanvas.height : foamCanvas.height + Math.random() * 40;
    this.radius = Math.random() * 6.5 + 2.2;
    this.speedY = -(Math.random() * 0.85 + 0.35);
    this.speedX = (Math.random() - 0.5) * 0.5;
    this.wobbleAngle = Math.random() * Math.PI * 2;
    this.alpha = Math.random() * 0.45 + 0.22;
  }

  update() {
    this.wobbleAngle += 0.025;
    this.x += this.speedX + Math.sin(this.wobbleAngle) * 0.35;
    this.y += this.speedY;

    if (this.y < -20) this.reset(false);
    if (this.x < -20) this.x = foamCanvas.width + 10;
    if (this.x > foamCanvas.width + 20) this.x = -10;

    if (heroMouse.x !== null && heroMouse.y !== null) {
      let dx = this.x - heroMouse.x;
      let dy = this.y - heroMouse.y;
      let dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < heroMouse.radius && dist > 0) {
        let force = (heroMouse.radius - dist) / heroMouse.radius;
        this.x += (dx / dist) * force * 3.2;
        this.y += (dy / dist) * force * 3.2;
      }
    }
  }

  draw() {
    foamCtx.save();
    foamCtx.beginPath();
    foamCtx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    foamCtx.fillStyle = `rgba(255, 255, 255, ${this.alpha * 0.45})`;
    foamCtx.fill();

    foamCtx.lineWidth = 1.2;
    foamCtx.strokeStyle = `rgba(255, 255, 255, ${this.alpha + 0.25})`;
    foamCtx.stroke();

    foamCtx.beginPath();
    foamCtx.arc(this.x - this.radius * 0.32, this.y - this.radius * 0.32, this.radius * 0.26, 0, Math.PI * 2);
    foamCtx.fillStyle = `rgba(255, 255, 255, ${Math.min(1, this.alpha + 0.45)})`;
    foamCtx.fill();
    foamCtx.restore();
  }
}

function initFoamBubbles() {
  if (!foamCanvas) return;
  foamBubbles = [];
  const count = Math.floor((foamCanvas.width * foamCanvas.height) / 9500);
  for (let i = 0; i < count; i++) {
    foamBubbles.push(new WhiteFoamBubble());
  }
}

function animateHeroFoam() {
  if (!foamCanvas) return;
  foamCtx.clearRect(0, 0, foamCanvas.width, foamCanvas.height);

  for (let i = 0; i < foamBubbles.length; i++) {
    foamBubbles[i].update();
    foamBubbles[i].draw();

    if (heroMouse.x !== null && heroMouse.y !== null) {
      let dx = foamBubbles[i].x - heroMouse.x;
      let dy = foamBubbles[i].y - heroMouse.y;
      let dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < heroMouse.radius) {
        foamCtx.strokeStyle = `rgba(255, 255, 255, ${(1 - dist / heroMouse.radius) * 0.45})`;
        foamCtx.lineWidth = 1.1;
        foamCtx.beginPath();
        foamCtx.moveTo(foamBubbles[i].x, foamBubbles[i].y);
        foamCtx.lineTo(heroMouse.x, heroMouse.y);
        foamCtx.stroke();
      }
    }
  }
  requestAnimationFrame(animateHeroFoam);
}

initFoamBubbles();
animateHeroFoam();

// ================= 4. (GOLD COINS ANIMATION REMOVED FROM ABOUT SECTION) =================

// ================= 5. MOBILE MENU & STICKY HEADER =================
const menuToggle = document.getElementById('menuToggle');
const mobileMenu = document.getElementById('mobileMenu');

menuToggle.addEventListener('click', () => {
  mobileMenu.classList.toggle('active');
  menuToggle.textContent = mobileMenu.classList.contains('active') ? '✕' : '☰';
});

const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 40);
});

// ================= 6. HERO EXPERIENCE COUNTER (0 TO 10+ YEARS) =================
const expCounter = document.getElementById('expCounter');
let count = 0;
const counterInterval = setInterval(() => {
  count++;
  expCounter.textContent = count + '+ Years';
  if (count >= 10) clearInterval(counterInterval);
}, 85);

// ================= 7. SUBTLE MOUSE PARALLAX ON HERO RINGS & CARD =================
const expCard = document.querySelector('.experience-card');
const ringOuter = document.querySelector('.ring-outer');

if (heroSection && expCard && ringOuter) {
  heroSection.addEventListener('mousemove', (e) => {
    const x = (window.innerWidth / 2 - e.pageX) / 45;
    const y = (window.innerHeight / 2 - e.pageY) / 45;
    expCard.style.transform = `translate(${x}px, ${y}px)`;
    ringOuter.style.transform = `translate(${-x * 0.6}px, ${-y * 0.6}px)`;
  });
}

// ================= 8. SCROLL REVEAL & SKILL PROGRESS BAR ANIMATION =================
function animateSkillPercent(bar) {
  const target = parseInt(bar.dataset.width, 10) || 0;
  const duration = 1600;
  const startTs = performance.now();

  function tick(now) {
    const progress = Math.min(1, (now - startTs) / duration);
    const eased = 1 - Math.pow(1 - progress, 3);
    bar.textContent = Math.round(target * eased) + '%';
    if (progress < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

const revealElements = document.querySelectorAll('.reveal-left, .reveal-right, .reveal-up');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      const bar = entry.target.querySelector('.skill-bar-fill');
      if (bar && bar.dataset.width && !bar.dataset.animated) {
        bar.dataset.animated = 'true';
        // Small delay so the card pop-in finishes first
        setTimeout(() => {
          bar.style.width = bar.dataset.width;
          animateSkillPercent(bar);
        }, 350);
      }

      // Clear the stagger delay after entrance so hover effects react instantly
      if (entry.target.classList.contains('skill-card')) {
        setTimeout(() => {
          entry.target.style.transitionDelay = '0s';
        }, 1600);
      }
    }
  });
}, { threshold: 0.15 });

revealElements.forEach((el) => revealObserver.observe(el));

// ================= 8b. SKILL CARDS: 3D TILT + SPOTLIGHT ON HOVER =================
const skillCards = document.querySelectorAll('.skill-card');

skillCards.forEach((card) => {
  card.addEventListener('mousemove', (e) => {
    if (!card.classList.contains('visible')) return;
    const rect = card.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rotateY = (px - 0.5) * 14;
    const rotateX = (0.5 - py) * 14;
    card.style.transition = 'border-color 0.4s ease, box-shadow 0.4s ease, background-color 0.4s ease, opacity 0.8s ease';
    card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px) scale(1.03)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transition = '';
    card.style.transform = '';
  });
});

// ================= 9. WHY HIRE ME ANIMATED COUNTERS =================
const statCounters = document.querySelectorAll('.counter-val');
let statsAnimated = false;

const whyMeSection = document.getElementById('why-me');
const statsObserver = new IntersectionObserver((entries) => {
  if (entries[0].isIntersecting && !statsAnimated) {
    statsAnimated = true;
    statCounters.forEach((counter) => {
      const target = +counter.getAttribute('data-target');
      let current = 0;
      const stepTime = Math.max(40, Math.floor(1200 / target));
      const timer = setInterval(() => {
        current++;
        counter.textContent = current;
        if (current >= target) {
          counter.textContent = target;
          clearInterval(timer);
        }
      }, stepTime);
    });
  }
}, { threshold: 0.3 });

if (whyMeSection) statsObserver.observe(whyMeSection);

// ================= 10. BOLDER WHITE PARTICLE CONSTELLATION IN "WHY HIRE ME?" =================
const canvas = document.getElementById('whyNetworkCanvas');
const ctx = canvas.getContext('2d');

let particlesArray = [];
let sectionMouse = { x: null, y: null, radius: 185 };

function resizeCanvas() {
  if (!canvas || !whyMeSection) return;
  canvas.width = whyMeSection.offsetWidth;
  canvas.height = whyMeSection.offsetHeight;
}
resizeCanvas();
window.addEventListener('resize', () => {
  resizeCanvas();
  initParticles();
});

if (whyMeSection) {
  whyMeSection.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    sectionMouse.x = e.clientX - rect.left;
    sectionMouse.y = e.clientY - rect.top;
  });

  whyMeSection.addEventListener('mouseleave', () => {
    sectionMouse.x = null;
    sectionMouse.y = null;
  });
}

class BoldWhiteParticle {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.size = Math.random() * 2.8 + 1.8;
    this.speedX = (Math.random() - 0.5) * 1.15;
    this.speedY = (Math.random() - 0.5) * 1.15;
  }

  update() {
    this.x += this.speedX;
    this.y += this.speedY;
    if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
    if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;

    if (sectionMouse.x !== null && sectionMouse.y !== null) {
      let dx = sectionMouse.x - this.x;
      let dy = sectionMouse.y - this.y;
      let distance = Math.sqrt(dx * dx + dy * dy);
      if (distance < sectionMouse.radius) {
        this.x -= dx * 0.016;
        this.y -= dy * 0.016;
      }
    }
  }

  draw() {
    ctx.fillStyle = 'rgba(255, 255, 255, 0.88)';
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
  }
}

function initParticles() {
  if (!canvas) return;
  particlesArray = [];
  const numberOfParticles = Math.floor((canvas.width * canvas.height) / 12000);
  for (let i = 0; i < numberOfParticles; i++) {
    particlesArray.push(new BoldWhiteParticle());
  }
}

function connectParticles() {
  for (let a = 0; a < particlesArray.length; a++) {
    for (let b = a; b < particlesArray.length; b++) {
      let dx = particlesArray[a].x - particlesArray[b].x;
      let dy = particlesArray[a].y - particlesArray[b].y;
      let distance = Math.sqrt(dx * dx + dy * dy);
      if (distance < 150) {
        let opacity = 1 - distance / 150;
        ctx.strokeStyle = `rgba(255, 255, 255, ${opacity * 0.42})`;
        ctx.lineWidth = 1.65;
        ctx.beginPath();
        ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
        ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
        ctx.stroke();
      }
    }

    if (sectionMouse.x !== null && sectionMouse.y !== null) {
      let dxMouse = particlesArray[a].x - sectionMouse.x;
      let dyMouse = particlesArray[a].y - sectionMouse.y;
      let distMouse = Math.sqrt(dxMouse * dxMouse + dyMouse * dyMouse);
      if (distMouse < sectionMouse.radius) {
        let opacity = 1 - distMouse / sectionMouse.radius;
        ctx.strokeStyle = `rgba(255, 255, 255, ${opacity * 0.8})`;
        ctx.lineWidth = 1.85;
        ctx.beginPath();
        ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
        ctx.lineTo(sectionMouse.x, sectionMouse.y);
        ctx.stroke();
      }
    }
  }
}

function animateNetwork() {
  if (!canvas) return;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (let i = 0; i < particlesArray.length; i++) {
    particlesArray[i].update();
    particlesArray[i].draw();
  }
  connectParticles();
  requestAnimationFrame(animateNetwork);
}

initParticles();
animateNetwork();

// ================= 11. PORTFOLIO CLOUDS, RAIN & FULL WATER FILL ANIMATION =================
const portfolioSection = document.getElementById('portfolio');
const rainCanvas = document.getElementById('rainWaterCanvas');
const rainCtx = rainCanvas ? rainCanvas.getContext('2d') : null;

let rainTriggered = false;
let clouds = [];
let raindrops = [];
let splashes = [];
let waterLevel = 0;
let rainPhase = 'idle';
let waveOffset = 0;

function resizeRainCanvas() {
  if (!rainCanvas || !portfolioSection) return;
  rainCanvas.width = portfolioSection.offsetWidth;
  rainCanvas.height = portfolioSection.offsetHeight;
}
resizeRainCanvas();
window.addEventListener('resize', resizeRainCanvas);

class RainCloud {
  constructor(startX, targetX, y, scale, speed) {
    this.x = startX;
    this.targetX = targetX;
    this.y = y;
    this.scale = scale;
    this.speed = speed;
    this.exitDir = targetX < rainCanvas.width / 2 ? -1 : 1;
  }

  update() {
    if (rainPhase === 'entering' || rainPhase === 'raining') {
      this.x += (this.targetX - this.x) * 0.035;
    } else if (rainPhase === 'leaving') {
      this.x += this.exitDir * this.speed * 2.4;
    }
  }

  draw() {
    if (!rainCtx) return;
    rainCtx.save();
    rainCtx.translate(this.x, this.y);
    rainCtx.scale(this.scale, this.scale);

    const grad = rainCtx.createLinearGradient(0, -40, 0, 45);
    grad.addColorStop(0, '#CBD5E1');
    grad.addColorStop(0.6, '#64748B');
    grad.addColorStop(1, '#334155');

    rainCtx.fillStyle = grad;
    rainCtx.shadowColor = 'rgba(6, 40, 61, 0.25)';
    rainCtx.shadowBlur = 18;
    rainCtx.shadowOffsetY = 8;

    rainCtx.beginPath();
    rainCtx.arc(-55, 10, 32, 0, Math.PI * 2);
    rainCtx.arc(-20, -10, 42, 0, Math.PI * 2);
    rainCtx.arc(25, -8, 38, 0, Math.PI * 2);
    rainCtx.arc(60, 12, 30, 0, Math.PI * 2);
    rainCtx.roundRect(-65, 5, 135, 32, 16);
    rainCtx.fill();

    rainCtx.restore();
  }
}

class RainDrop {
  constructor(cloud) {
    this.x = cloud.x + (Math.random() - 0.5) * 140 * cloud.scale;
    this.y = cloud.y + 28 * cloud.scale;
    this.length = Math.random() * 14 + 10;
    this.speedY = Math.random() * 6 + 9;
    this.speedX = -1.2;
  }

  update() {
    this.x += this.speedX;
    this.y += this.speedY;
  }

  draw() {
    if (!rainCtx) return;
    rainCtx.strokeStyle = 'rgba(14, 165, 233, 0.72)';
    rainCtx.lineWidth = 1.8;
    rainCtx.lineCap = 'round';
    rainCtx.beginPath();
    rainCtx.moveTo(this.x, this.y);
    rainCtx.lineTo(this.x + this.speedX * 1.4, this.y + this.length);
    rainCtx.stroke();
  }
}

class WaterSplash {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.vx = (Math.random() - 0.5) * 3.5;
    this.vy = -(Math.random() * 2.5 + 1.2);
    this.alpha = 0.85;
    this.radius = Math.random() * 2.2 + 1;
  }

  update() {
    this.x += this.vx;
    this.y += this.vy;
    this.vy += 0.18;
    this.alpha -= 0.04;
  }

  draw() {
    if (!rainCtx) return;
    rainCtx.fillStyle = `rgba(125, 211, 252, ${this.alpha})`;
    rainCtx.beginPath();
    rainCtx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    rainCtx.fill();
  }
}

function initCloudsAndRain() {
  if (!rainCanvas) return;
  const w = rainCanvas.width;
  clouds = [
    new RainCloud(-180, w * 0.18, 52, 1.15, 2.2),
    new RainCloud(-240, w * 0.42, 42, 1.3, 2.0),
    new RainCloud(w + 200, w * 0.66, 50, 1.25, 2.1),
    new RainCloud(w + 260, w * 0.86, 44, 1.1, 2.3)
  ];
  rainPhase = 'entering';
  setTimeout(() => { rainPhase = 'raining'; }, 900);
}

function drawRisingWater() {
  if (!rainCtx || waterLevel <= 0) return;
  const w = rainCanvas.width;
  const h = rainCanvas.height;
  const surfaceY = h - h * waterLevel;

  waveOffset += 0.045;
  rainCtx.save();
  rainCtx.beginPath();
  rainCtx.moveTo(0, h);
  for (let x = 0; x <= w; x += 20) {
    const waveY = waterLevel >= 0.995 ? 0 : surfaceY + Math.sin(x * 0.015 + waveOffset) * 8;
    rainCtx.lineTo(x, waveY);
  }
  rainCtx.lineTo(w, h);
  rainCtx.closePath();

  const waterGrad = rainCtx.createLinearGradient(0, surfaceY, 0, h);
  waterGrad.addColorStop(0, '#0E5A75');
  waterGrad.addColorStop(0.5, '#0D4B63');
  waterGrad.addColorStop(1, '#06283D');
  rainCtx.fillStyle = waterGrad;
  rainCtx.fill();

  if (waterLevel < 0.995) {
    rainCtx.strokeStyle = 'rgba(186, 230, 253, 0.75)';
    rainCtx.lineWidth = 3;
    rainCtx.stroke();
  }
  rainCtx.restore();
}

function animatePortfolioRain() {
  if (!rainCtx || !rainCanvas) return;
  rainCtx.clearRect(0, 0, rainCanvas.width, rainCanvas.height);
  drawRisingWater();

  const surfaceY = rainCanvas.height - rainCanvas.height * waterLevel;

  if (rainPhase === 'raining') {
    clouds.forEach((cloud) => {
      for (let i = 0; i < 4; i++) raindrops.push(new RainDrop(cloud));
    });

    if (waterLevel < 1) {
      waterLevel = Math.min(1, waterLevel + 0.0042);
      if (waterLevel >= 0.62 && portfolioSection) {
        portfolioSection.classList.add('water-filled');
      }
    } else {
      rainPhase = 'leaving';
    }
  }

  for (let i = raindrops.length - 1; i >= 0; i--) {
    const drop = raindrops[i];
    drop.update();
    drop.draw();

    if (drop.y >= surfaceY) {
      if (waterLevel < 0.99) splashes.push(new WaterSplash(drop.x, surfaceY));
      raindrops.splice(i, 1);
    }
  }

  for (let i = splashes.length - 1; i >= 0; i--) {
    splashes[i].update();
    splashes[i].draw();
    if (splashes[i].alpha <= 0) splashes.splice(i, 1);
  }

  clouds.forEach((cloud) => {
    cloud.update();
    if (rainPhase !== 'filled') cloud.draw();
  });

  if (rainPhase === 'leaving') {
    const allGone = clouds.every((c) => c.x < -260 || c.x > rainCanvas.width + 260);
    if (allGone && raindrops.length === 0) rainPhase = 'filled';
  }

  requestAnimationFrame(animatePortfolioRain);
}

const portfolioObserver = new IntersectionObserver((entries) => {
  if (entries[0].isIntersecting && !rainTriggered) {
    rainTriggered = true;
    resizeRainCanvas();
    initCloudsAndRain();
    animatePortfolioRain();
  }
}, { threshold: 0.22 });

if (portfolioSection) portfolioObserver.observe(portfolioSection);

// ================= 12. PORTFOLIO VIDEO MODAL =================
const openVideoModal = document.getElementById('openVideoModal');
const closeVideoModal = document.getElementById('closeVideoModal');
const videoModal = document.getElementById('videoModal');

if (openVideoModal && videoModal && closeVideoModal) {
  openVideoModal.addEventListener('click', () => videoModal.classList.add('active'));
  closeVideoModal.addEventListener('click', () => videoModal.classList.remove('active'));
  videoModal.addEventListener('click', (e) => {
    if (e.target === videoModal) videoModal.classList.remove('active');
  });
}

// ================= 13. TESTIMONIALS CAROUSEL SLIDER =================
const testimonialsTrack = document.getElementById('testimonialsTrack');
const prevTestimonial = document.getElementById('prevTestimonial');
const nextTestimonial = document.getElementById('nextTestimonial');
const sliderDotsWrap = document.getElementById('sliderDots');

if (testimonialsTrack && prevTestimonial && nextTestimonial && sliderDotsWrap) {
  const cards = Array.from(testimonialsTrack.children);
  let currentIndex = 0;

  function getVisibleCount() {
    if (window.innerWidth <= 680) return 1;
    if (window.innerWidth <= 1024) return 2;
    return 3;
  }

  function buildDots() {
    sliderDotsWrap.innerHTML = '';
    const maxIndex = Math.max(0, cards.length - getVisibleCount());
    for (let i = 0; i <= maxIndex; i++) {
      const dot = document.createElement('button');
      dot.className = 'slider-dot' + (i === currentIndex ? ' active' : '');
      dot.setAttribute('aria-label', `Slide ${i + 1}`);
      dot.addEventListener('click', () => {
        currentIndex = i;
        updateSlider();
      });
      sliderDotsWrap.appendChild(dot);
    }
  }

  function updateSlider() {
    const visible = getVisibleCount();
    const maxIndex = Math.max(0, cards.length - visible);
    if (currentIndex > maxIndex) currentIndex = 0;
    if (currentIndex < 0) currentIndex = maxIndex;

    const cardWidth = cards[0].offsetWidth + 26;
    testimonialsTrack.style.transform = `translateX(-${currentIndex * cardWidth}px)`;

    Array.from(sliderDotsWrap.children).forEach((dot, idx) => {
      dot.classList.toggle('active', idx === currentIndex);
    });
  }

  prevTestimonial.addEventListener('click', () => {
    currentIndex--;
    updateSlider();
  });

  nextTestimonial.addEventListener('click', () => {
    currentIndex++;
    updateSlider();
  });

  window.addEventListener('resize', () => {
    buildDots();
    updateSlider();
  });

  buildDots();
  updateSlider();
}

// ================= 14. CONTACT FORM FILE UPLOAD & SUBMISSION =================
const projectFileInput = document.getElementById('projectFileInput');
const fileNameDisplay = document.getElementById('fileNameDisplay');
const quoteForm = document.getElementById('quoteForm');
const formFeedback = document.getElementById('formFeedback');
const newsletterForm = document.getElementById('newsletterForm');

if (projectFileInput && fileNameDisplay) {
  projectFileInput.addEventListener('change', () => {
    fileNameDisplay.textContent = projectFileInput.files.length > 0
      ? projectFileInput.files[0].name
      : 'No file chosen.';
  });
}

if (quoteForm && formFeedback) {
  quoteForm.addEventListener('submit', (e) => {
    e.preventDefault();
    formFeedback.textContent = '✓ Shukriya! Aapka message aur project details receive ho gayi hain.';
    quoteForm.reset();
    if (fileNameDisplay) fileNameDisplay.textContent = 'No file chosen.';
  });
}

if (newsletterForm) {
  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Subscribed! Aapko latest updates milte rahenge.');
    newsletterForm.reset();
  });
}
