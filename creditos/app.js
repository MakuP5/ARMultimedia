(() => {
  "use strict";

  const PHOTO_DIRECTORY = "./fotos/";
  const PHOTO_EXTENSIONS = ["webp", "png", "jpg", "jpeg"];
  const DEFAULT_SPECIALTY = "Diseño Multimedia";
  const DEFAULT_DESCRIPTION = "Un apasionado por la creación";

  const mentor = {
    id: "mak-calle",
    name: "Mak Calle",
    level: "docente",
    role: "Tutor XR",
    specialty: "Realidad Aumentada, Programación, videojuegos",
    description: "Me apasiona crear experiencias interactivas con elementos virtuales."
  };

  const students = [
    { id: "martin-juela", name: "Martín Juela", level: "7", role: "Joven aprendiz de Utrera", specialty: "Programación, videojuegos, modelado 3D", description: "Me apasiona diseñar y programar páginas web con experiencias inmersivas." },
    { id: "joao-jara", name: "Joao Jara", level: "7", role: "Joven estudiante de Utrera", specialty: "Programación, videojuegos, modelado 3D" },
    { id: "pedro-calle", name: "Pedro Calle", level: "7", role: "Artesano utrerano" },
    { id: "cristian-arevalo", name: "Cristian Arévalo", level: "7", role: "Burro" },
    { id: "samantha-pelaez", name: "Samantha Pelaez", level: "8", role: "Virgen María" },
    { id: "jonathan-arrobo", name: "Jonathan Arrobo", level: "8", role: "San José", specialty: "Me destaco en diseño y creación de personajes 3D en todas sus etapas (esculpido, modelado, rigging, textura, etc), y en creación de videojuegos en Unity." },
    { id: "josbelt-narvaez", name: "Josbelt Narvaez", level: "8", role: "Niño Jesús", specialty: "Diseño, animación y modelado 3D", description: "Me gusta crear objetos en 3D, complementarlos con animación e imprimirlos." },
    { id: "daniel-velecela", name: "Daniel Velecela", level: "8", role: "Ángel anunciador" , },
    { id: "juan-laverde", name: "Juan Laverde", level: "8", role: "Diseño de impresos", specialty: "No sé cómo llegué a 8ctavo", description: "Un man chévere" },
    { id: "angelica-coraisaca", name: "Angélica Coraisaca", level: "8", role: "Gaspar · Rey Mago", specialty: "Diseño gráfico, ilustración, animación", description: "Me gusta dar vida a ideas mediante la ilustración, el diseño y la animación." },
    { id: "pamela-campoverde", name: "Pamela Campoverde", level: "8", role: "Baltazar · Rey Mago", specialty: "Diseño gráfico, ilustración, animación", description: "Me gusta el manejo de redes sociales" },
    { id: "nahim-pauta", name: "Nahim Pauta", level: "8", role: "Don Bosco", specialty: "Diseño gráfico, programación y producción", description: "Me gusta el arte en general y también la creación de este, desde películas hasta ilustraciones." },
    { id: "emily-gutierrez", name: "Emily Gutiérrez", level: "8", role: "Juan Cagliero", specialty: "Diseño y modelado 3D", description: "Me apasiona crear proyectos artísticos." },
    { id: "kevin-machado", name: "Kevin Machado", level: "8", role: "María Auxiliadora", specialty: "Diseño Multimedial, experiencias interactivas", description: "Creativo, curioso, apasionado por la tecnología y realidad aumentada" },
    { id: "tomas-salazar", name: "Tomás Salazar", level: "8", role: "Rediseño y optimización de personajes", specialty: "Diseño y animación 3D, motion graphics, producción audiovisual y realidad extendida (XR)", description: "Hago animación 3D, motion graphics, experiencias inmersivas con distintas tecnologías y producción audiovisual." }
  ];

  const $ = selector => document.querySelector(selector);
  const initialsFor = name => name.split(" ").map(word => word[0]).slice(0, 2).join("").toUpperCase();
  const levelLabel = level => level === "7"
    ? "7.º nivel"
    : level === "8"
      ? "8.º nivel"
      : "Docente";

  function loadPhoto(image, id, placeholder) {
    let index = 0;
    const tryNext = () => {
      if (index >= PHOTO_EXTENSIONS.length) {
        image.hidden = true;
        placeholder.hidden = false;
        return;
      }
      image.src = `${PHOTO_DIRECTORY}${id}.${PHOTO_EXTENSIONS[index++]}`;
    };
    image.onload = () => { image.hidden = false; placeholder.hidden = true; };
    image.onerror = tryNext;
    tryNext();
  }

  function createStudentCard(student, index) {
    const article = document.createElement("article");
    article.className = "member-card reveal";
    article.dataset.level = student.level;
    article.style.transitionDelay = `${Math.min(index % 4, 3) * 70}ms`;
    article.innerHTML = `
      <div class="member-photo">
        <img alt="${student.name}" loading="lazy">
        <div class="member-placeholder" hidden><strong>${initialsFor(student.name)}</strong><small>Fotografía próximamente</small></div>
      </div>
      <div class="member-copy">
        <span class="member-level">${levelLabel(student.level)}</span>
        <h3>${student.name}</h3>
        <div class="member-details">
          <div class="member-detail member-character"><span>Personaje modelado</span><p>${student.role}</p></div>
          <div class="member-detail"><span>Especialidad</span><p>${student.specialty || DEFAULT_SPECIALTY}</p></div>
          <div class="member-detail"><span>Autodescripción</span><p>${student.description || DEFAULT_DESCRIPTION}</p></div>
        </div>
      </div>`;
    loadPhoto(article.querySelector("img"), student.id, article.querySelector(".member-placeholder"));
    return article;
  }

  const grid = $("#creditsGrid");
  grid.append(...[...students, mentor].map(createStudentCard));
  $("#peopleCount").textContent = students.length + 1;

  const revealObserver = new IntersectionObserver(entries => {
    for (const entry of entries) if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach(element => revealObserver.observe(element));

  document.querySelectorAll(".filter").forEach(button => button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    document.querySelectorAll(".filter").forEach(item => {
      const active = item === button;
      item.classList.toggle("active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    let visible = 0;
    document.querySelectorAll(".member-card").forEach(card => {
      const show = filter === "all" || card.dataset.level === filter;
      card.classList.toggle("filtered-out", !show);
      if (show) visible++;
    });
    $("#emptyState").hidden = visible !== 0;
  }));

  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const canvas = $("#celebrationCanvas");
  const context = canvas.getContext("2d");
  const stars = [];
  const sparks = [];
  let width = 0;
  let height = 0;
  let pointerX = innerWidth * 0.5;
  let pointerY = innerHeight * 0.35;
  let lastBurst = 0;
  let lastFrame = performance.now();
  const colors = ["#e7bd78", "#ffe6ae", "#70c4d3", "#d88177", "#f8efde"];

  function resizeCanvas() {
    const ratio = Math.min(devicePixelRatio || 1, 2);
    width = innerWidth;
    height = innerHeight;
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    stars.length = 0;
    const amount = Math.min(150, Math.max(55, Math.round(width * height / 12000)));
    for (let i = 0; i < amount; i++) stars.push({ x: Math.random() * width, y: Math.random() * height, radius: Math.random() * 1.5 + 0.25, speed: Math.random() * 0.13 + 0.025, alpha: Math.random() * 0.65 + 0.2, phase: Math.random() * Math.PI * 2 });
  }

  function burst(x, y, intensity = 1) {
    if (reducedMotion) return;
    const count = Math.round(15 * intensity);
    const color = colors[Math.floor(Math.random() * colors.length)];
    for (let i = 0; i < count; i++) {
      const angle = Math.PI * 2 * i / count + Math.random() * 0.18;
      const velocity = (Math.random() * 1.8 + 1.25) * intensity;
      sparks.push({ x, y, vx: Math.cos(angle) * velocity, vy: Math.sin(angle) * velocity, life: 1, decay: Math.random() * 0.012 + 0.013, size: Math.random() * 1.8 + 0.8, color, trail: [] });
    }
  }

  function trackPointer(x, y, force = false) {
    pointerX = x;
    pointerY = y;
    const now = performance.now();
    if (force || now - lastBurst > 90) {
      burst(x, y, force ? 1.65 : 0.72);
      lastBurst = now;
    }
  }

  addEventListener("pointermove", event => trackPointer(event.clientX, event.clientY), { passive: true });
  addEventListener("pointerdown", event => trackPointer(event.clientX, event.clientY, true), { passive: true });
  addEventListener("touchmove", event => {
    const touch = event.touches[0];
    if (touch) trackPointer(touch.clientX, touch.clientY);
  }, { passive: true });
  addEventListener("resize", resizeCanvas);
  resizeCanvas();

  function animate(time) {
    const delta = Math.min((time - lastFrame) / 16.67, 2);
    lastFrame = time;
    context.clearRect(0, 0, width, height);
    const parallaxX = (pointerX / Math.max(width, 1) - 0.5) * 10;
    const parallaxY = (pointerY / Math.max(height, 1) - 0.5) * 8;
    for (const star of stars) {
      if (!reducedMotion) star.y += star.speed * delta;
      if (star.y > height + 4) { star.y = -4; star.x = Math.random() * width; }
      const twinkle = reducedMotion ? star.alpha : star.alpha * (0.68 + Math.sin(time * 0.0015 + star.phase) * 0.32);
      context.beginPath();
      context.arc(star.x + parallaxX * star.radius * 0.18, star.y + parallaxY * star.radius * 0.18, star.radius, 0, Math.PI * 2);
      context.fillStyle = `rgba(248,239,222,${twinkle})`;
      context.fill();
    }
    context.globalCompositeOperation = "lighter";
    for (let i = sparks.length - 1; i >= 0; i--) {
      const spark = sparks[i];
      spark.trail.push({ x: spark.x, y: spark.y });
      if (spark.trail.length > 5) spark.trail.shift();
      spark.x += spark.vx * delta;
      spark.y += spark.vy * delta;
      spark.vx *= Math.pow(0.985, delta);
      spark.vy = spark.vy * Math.pow(0.985, delta) + 0.025 * delta;
      spark.life -= spark.decay * delta;
      if (spark.life <= 0) { sparks.splice(i, 1); continue; }
      context.beginPath();
      const start = spark.trail[0] || spark;
      context.moveTo(start.x, start.y);
      context.lineTo(spark.x, spark.y);
      context.strokeStyle = `${spark.color}${Math.round(spark.life * 190).toString(16).padStart(2, "0")}`;
      context.lineWidth = spark.size * spark.life;
      context.stroke();
      context.beginPath();
      context.arc(spark.x, spark.y, spark.size * spark.life, 0, Math.PI * 2);
      context.fillStyle = spark.color;
      context.fill();
    }
    context.globalCompositeOperation = "source-over";
    requestAnimationFrame(animate);
  }
  requestAnimationFrame(animate);
})();
