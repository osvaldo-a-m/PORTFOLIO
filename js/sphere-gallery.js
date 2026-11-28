/**
 * ============================================================================
 * GALERÍA FOTOGRÁFICA EN ESFERA 3D INTERACTIVA
 * ============================================================================
 * Proyecta las fotografías de cada carpeta de multimedia/ sobre una esfera 3D
 * animada con rotación libre por mouse/touch, zoom, inercia, malla 3D orbital
 * y visor Lightbox para seleccionar y ampliar cualquier foto.
 */

(function () {
  document.addEventListener("DOMContentLoaded", () => {
    const viewport = document.getElementById("sphere-viewport");
    const nodesLayer = document.getElementById("sphere-nodes-layer");
    const wireCanvas = document.getElementById("sphere-wireframe-canvas");
    if (!viewport || !nodesLayer || !wireCanvas || typeof PORTFOLIO_DATA === "undefined") return;

    const categories = PORTFOLIO_DATA.photoGallery || [];
    if (!categories.length) return;

    const params = new URLSearchParams(window.location.search);
    const requestedId = params.get("categoria");
    let activeCategory = categories.find((c) => c.id === requestedId) || categories[0];

    const titleEl = document.getElementById("sphere-gallery-title");
    const descEl = document.getElementById("sphere-gallery-desc");
    const pillsEl = document.getElementById("sphere-category-pills");
    const quickThumbsEl = document.getElementById("sphere-quick-thumbs");
    const autoRotateBtn = document.getElementById("sphere-autorotate-btn");
    const zoomInBtn = document.getElementById("sphere-zoom-in");
    const zoomOutBtn = document.getElementById("sphere-zoom-out");
    const resetBtn = document.getElementById("sphere-reset-btn");

    // Lightbox elements
    const lightbox = document.getElementById("sphere-photo-lightbox");
    const lbImg = document.getElementById("sphere-lightbox-img");
    const lbTitle = document.getElementById("sphere-lightbox-title");
    const lbSub = document.getElementById("sphere-lightbox-subtitle");
    const lbFile = document.getElementById("sphere-lightbox-filename");
    const lbCounter = document.getElementById("sphere-lightbox-counter");
    const lbPrev = document.getElementById("sphere-photo-prev");
    const lbNext = document.getElementById("sphere-photo-next");

    // Estado 3D de la esfera
    let rotX = -0.18;
    let rotY = 0;
    let velX = 0;
    let velY = 0;
    let gyroX = 0;
    let gyroY = 0;
    let targetGyroX = 0;
    let targetGyroY = 0;
    let baseBeta = null;
    let baseGamma = null;
    let gyroListening = false;
    let zoom = 1;
    let autoRotate = true;
    let isDragging = false;
    let dragMoved = false;
    let lastX = 0;
    let lastY = 0;
    let hoverPaused = false;
    let activePhotoIdx = 0;
    let sphereItems = [];

    const handleDeviceOrientation = (e) => {
      if (e.beta == null || e.gamma == null) return;
      if (baseBeta === null) {
        baseBeta = e.beta;
        baseGamma = e.gamma;
      }
      const dGamma = e.gamma - baseGamma;
      const dBeta = e.beta - baseBeta;
      targetGyroY = Math.max(-0.36, Math.min(0.36, dGamma * 0.008));
      targetGyroX = Math.max(-0.26, Math.min(0.26, dBeta * 0.006));
    };

    const enableGyroscope = () => {
      if (gyroListening || typeof window === "undefined" || !("DeviceOrientationEvent" in window)) return;
      if (typeof DeviceOrientationEvent.requestPermission === "function") {
        DeviceOrientationEvent.requestPermission()
          .then((state) => {
            if (state === "granted") {
              gyroListening = true;
              window.addEventListener("deviceorientation", handleDeviceOrientation, { passive: true });
            }
          })
          .catch(() => {});
      } else {
        gyroListening = true;
        window.addEventListener("deviceorientation", handleDeviceOrientation, { passive: true });
      }
    };

    if (typeof DeviceOrientationEvent !== "undefined" && typeof DeviceOrientationEvent.requestPermission !== "function") {
      enableGyroscope();
    }

    const ctx = wireCanvas.getContext("2d");

    // Partículas orbitales decorativas sobre la esfera
    const starPoints = Array.from({ length: 70 }, (_, i) => {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / 70);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      return {
        x: Math.sin(phi) * Math.cos(theta),
        y: Math.cos(phi),
        z: Math.sin(phi) * Math.sin(theta),
        size: (i % 3) + 1.2
      };
    });

    function buildFibonacciPoints(count) {
      const pts = [];
      const goldenAngle = Math.PI * (3 - Math.sqrt(5));
      for (let i = 0; i < count; i++) {
        const y = count === 1 ? 0 : 1 - (i / (count - 1)) * 1.55 - 0.22;
        const clampedY = Math.max(-0.85, Math.min(0.85, count <= 4 ? (i % 2 === 0 ? 0.36 : -0.36) : y));
        const r = Math.sqrt(Math.max(0.05, 1 - clampedY * clampedY));
        const theta = count <= 4 ? (i * Math.PI) / 2 + 0.4 : goldenAngle * i;
        pts.push({
          x: Math.cos(theta) * r,
          y: clampedY,
          z: Math.sin(theta) * r
        });
      }
      return pts;
    }

    function rotatePoint(p, rx, ry) {
      // Rotación en Y (horizontal)
      const cosY = Math.cos(ry);
      const sinY = Math.sin(ry);
      const x1 = p.x * cosY - p.z * sinY;
      const z1 = p.x * sinY + p.z * cosY;

      // Rotación en X (vertical)
      const cosX = Math.cos(rx);
      const sinX = Math.sin(rx);
      const y2 = p.y * cosX - z1 * sinX;
      const z2 = p.y * sinX + z1 * cosX;

      return { x: x1, y: y2, z: z2 };
    }

    function renderCategoryPills() {
      if (!pillsEl) return;
      pillsEl.innerHTML = categories
        .map(
          (cat) => `
          <button type="button" class="filter-pill ${cat.id === activeCategory.id ? "is-active" : ""}" data-cat-id="${cat.id}">
            ${cat.title}
          </button>
        `
        )
        .join("");

      pillsEl.querySelectorAll("[data-cat-id]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const id = btn.getAttribute("data-cat-id");
          const next = categories.find((c) => c.id === id);
          if (!next || next.id === activeCategory.id) return;
          activeCategory = next;
          const url = new URL(window.location.href);
          url.searchParams.set("categoria", next.id);
          window.history.replaceState({}, "", url);
          loadCategory(next);
        });
      });
    }

    function loadCategory(category) {
      activeCategory = category;
      if (titleEl) titleEl.textContent = category.title;
      if (descEl) descEl.textContent = category.description;
      document.title = `${category.title} — Galería 3D`;

      renderCategoryPills();

      const photos = Array.isArray(category.photos) ? category.photos : [];
      const coords = buildFibonacciPoints(photos.length);

      nodesLayer.innerHTML = "";
      sphereItems = photos.map((src, idx) => {
        const card = document.createElement("button");
        card.type = "button";
        card.className = "sphere-photo-node";
        card.setAttribute("aria-label", `Ver fotografía ${idx + 1} de ${category.title}`);
        card.innerHTML = `
          <img src="${src}" alt="${category.title} — Foto ${idx + 1}" loading="eager" draggable="false" />
          <span class="sphere-node-badge">${idx + 1}</span>
        `;

        card.addEventListener("mouseenter", () => {
          hoverPaused = true;
        });
        card.addEventListener("mouseleave", () => {
          hoverPaused = false;
        });
        card.addEventListener("click", (e) => {
          if (dragMoved) {
            e.preventDefault();
            return;
          }
          openLightbox(idx);
        });

        nodesLayer.appendChild(card);
        return {
          el: card,
          src,
          coord: coords[idx],
          idx
        };
      });

      if (quickThumbsEl) {
        quickThumbsEl.innerHTML = photos
          .map(
            (src, idx) => `
            <button type="button" class="sphere-quick-thumb-btn" data-quick-idx="${idx}" aria-label="Seleccionar foto ${idx + 1}">
              <img src="${src}" alt="Miniatura ${idx + 1}" loading="lazy" />
            </button>
          `
          )
          .join("");

        quickThumbsEl.querySelectorAll("[data-quick-idx]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const idx = Number(btn.getAttribute("data-quick-idx"));
            openLightbox(idx);
          });
        });
      }
    }

    function drawWireframeSphere(w, h, radius, effectiveRotX, effectiveRotY) {
      ctx.clearRect(0, 0, w, h);
      const cx = w / 2;
      const cy = h / 2;
      const fov = radius * 3.1;

      // Halo central sutil
      const glow = ctx.createRadialGradient(cx, cy, radius * 0.1, cx, cy, radius * 1.25);
      glow.addColorStop(0, "rgba(139, 44, 245, 0.22)");
      glow.addColorStop(0.55, "rgba(168, 85, 247, 0.08)");
      glow.addColorStop(1, "rgba(8, 1, 18, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);

      // Anillos de latitud y longitud para marcar claramente el volumen esférico 3D
      const latSteps = 7;
      const lonSteps = 12;

      ctx.lineWidth = 1;

      // Paralelos (latitudes)
      for (let i = 1; i < latSteps; i++) {
        const phi = (i / latSteps) * Math.PI;
        const y = Math.cos(phi);
        const r = Math.sin(phi);
        ctx.beginPath();
        for (let s = 0; s <= 48; s++) {
          const theta = (s / 48) * Math.PI * 2;
          const p = rotatePoint({ x: Math.cos(theta) * r, y, z: Math.sin(theta) * r }, effectiveRotX, effectiveRotY);
          const scale = fov / (fov - p.z * radius);
          const sx = cx + p.x * radius * scale;
          const sy = cy + p.y * radius * scale;
          if (s === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        }
        ctx.strokeStyle = "rgba(192, 132, 252, 0.14)";
        ctx.stroke();
      }

      // Meridianos (longitudes)
      for (let j = 0; j < lonSteps; j++) {
        const theta = (j / lonSteps) * Math.PI * 2;
        ctx.beginPath();
        for (let s = 0; s <= 40; s++) {
          const phi = (s / 40) * Math.PI;
          const p = rotatePoint(
            {
              x: Math.sin(phi) * Math.cos(theta),
              y: Math.cos(phi),
              z: Math.sin(phi) * Math.sin(theta)
            },
            effectiveRotX,
            effectiveRotY
          );
          const scale = fov / (fov - p.z * radius);
          const sx = cx + p.x * radius * scale;
          const sy = cy + p.y * radius * scale;
          if (s === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        }
        ctx.strokeStyle = "rgba(168, 85, 247, 0.14)";
        ctx.stroke();
      }

      // Partículas orbitales 3D
      starPoints.forEach((sp) => {
        const p = rotatePoint(sp, effectiveRotX, effectiveRotY);
        const scale = fov / (fov - p.z * radius * 1.06);
        const sx = cx + p.x * radius * 1.06 * scale;
        const sy = cy + p.y * radius * 1.06 * scale;
        const alpha = Math.max(0.12, ((p.z + 1) / 2) * 0.65);
        ctx.fillStyle = `rgba(216, 180, 254, ${alpha.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(sx, sy, sp.size * scale * 0.75, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    function updateSphereFrame() {
      const rect = viewport.getBoundingClientRect();
      const w = Math.max(280, rect.width);
      const h = Math.max(340, rect.height);

      if (wireCanvas.width !== Math.round(w) || wireCanvas.height !== Math.round(h)) {
        wireCanvas.width = Math.round(w);
        wireCanvas.height = Math.round(h);
      }

      if (!isDragging) {
        rotX += velX;
        rotY += velY;
        velX *= 0.94;
        velY *= 0.94;
        if (autoRotate && !hoverPaused && Math.abs(velY) < 0.002) {
          rotY += 0.0032;
        }
      }

      gyroX += (targetGyroX - gyroX) * 0.08;
      gyroY += (targetGyroY - gyroY) * 0.08;

      // Limitar inclinación vertical para mantener orientación cómoda
      rotX = Math.max(-1.15, Math.min(1.15, rotX));

      const effectiveRotX = Math.max(-1.25, Math.min(1.25, rotX + gyroX));
      const effectiveRotY = rotY + gyroY;

      const isCompact = w < 540;
      const baseRadius = Math.min(w, h) * (isCompact ? 0.3 : 0.34) * zoom;
      const fov = baseRadius * 3.1;
      const cx = w / 2;
      const cy = h / 2;

      drawWireframeSphere(w, h, baseRadius, effectiveRotX, effectiveRotY);

      sphereItems.forEach((item) => {
        const p = rotatePoint(item.coord, effectiveRotX, effectiveRotY);
        const depthScale = fov / (fov - p.z * baseRadius);
        const sx = cx + p.x * baseRadius * depthScale;
        const sy = cy + p.y * baseRadius * depthScale;
        const depthNorm = (p.z + 1) / 2; // 0 atrás, 1 al frente
        const cardScale = (0.56 + depthNorm * 0.56) * Math.min(1.18, Math.max(0.76, zoom * 0.92));
        const opacity = 0.32 + depthNorm * 0.68;

        item.el.style.transform = `translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, 0) translate(-50%, -50%) scale(${cardScale.toFixed(3)})`;
        item.el.style.zIndex = String(Math.round(depthNorm * 100));
        item.el.style.opacity = opacity.toFixed(3);
        item.el.classList.toggle("is-front", depthNorm > 0.62);
      });

      requestAnimationFrame(updateSphereFrame);
    }

    // Interacción con mouse y touch
    const startDrag = (clientX, clientY) => {
      isDragging = true;
      dragMoved = false;
      lastX = clientX;
      lastY = clientY;
      velX = 0;
      velY = 0;
      viewport.classList.add("is-dragging");
    };

    const moveDrag = (clientX, clientY) => {
      if (!isDragging) return;
      const dx = clientX - lastX;
      const dy = clientY - lastY;
      if (Math.abs(dx) > 3 || Math.abs(dy) > 3) dragMoved = true;
      velY = dx * 0.0055;
      velX = -dy * 0.0055;
      rotY += velY;
      rotX += velX;
      lastX = clientX;
      lastY = clientY;
    };

    const endDrag = () => {
      if (!isDragging) return;
      isDragging = false;
      viewport.classList.remove("is-dragging");
      setTimeout(() => {
        dragMoved = false;
      }, 60);
    };

    viewport.addEventListener("mousedown", (e) => {
      if (e.button !== 0) return;
      startDrag(e.clientX, e.clientY);
    });
    window.addEventListener("mousemove", (e) => moveDrag(e.clientX, e.clientY));
    window.addEventListener("mouseup", endDrag);

    viewport.addEventListener(
      "touchstart",
      (e) => {
        enableGyroscope();
        if (e.touches.length === 1) {
          startDrag(e.touches[0].clientX, e.touches[0].clientY);
        }
      },
      { passive: true }
    );
    viewport.addEventListener(
      "touchmove",
      (e) => {
        if (e.touches.length === 1) {
          moveDrag(e.touches[0].clientX, e.touches[0].clientY);
        }
      },
      { passive: true }
    );
    viewport.addEventListener("touchend", endDrag, { passive: true });

    viewport.addEventListener(
      "wheel",
      (e) => {
        e.preventDefault();
        const delta = e.deltaY > 0 ? -0.08 : 0.08;
        zoom = Math.max(0.7, Math.min(1.45, zoom + delta));
      },
      { passive: false }
    );

    if (autoRotateBtn) {
      autoRotateBtn.addEventListener("click", () => {
        autoRotate = !autoRotate;
        autoRotateBtn.classList.toggle("is-active", autoRotate);
        autoRotateBtn.setAttribute("aria-pressed", String(autoRotate));
        autoRotateBtn.textContent = autoRotate ? "Auto-rotar" : "Reanudar";
      });
    }

    zoomInBtn?.addEventListener("click", () => {
      zoom = Math.min(1.45, zoom + 0.12);
    });
    zoomOutBtn?.addEventListener("click", () => {
      zoom = Math.max(0.7, zoom - 0.12);
    });
    resetBtn?.addEventListener("click", () => {
      rotX = -0.18;
      rotY = 0;
      velX = 0;
      velY = 0;
      zoom = 1;
    });

    // Lightbox de foto seleccionada
    function openLightbox(idx) {
      const photos = activeCategory.photos || [];
      if (!photos.length || !lightbox) return;
      activePhotoIdx = (idx + photos.length) % photos.length;
      const src = photos[activePhotoIdx];
      const fileName = src.split("/").pop();

      lbImg.src = src;
      lbImg.alt = `${activeCategory.title} — ${fileName}`;
      lbTitle.textContent = activeCategory.title;
      lbSub.textContent = activeCategory.category;
      lbFile.textContent = fileName;
      lbCounter.textContent = `${activePhotoIdx + 1} / ${photos.length}`;

      lightbox.hidden = false;
      document.body.classList.add("modal-open");
    }

    function closeLightbox() {
      if (!lightbox) return;
      lightbox.hidden = true;
      document.body.classList.remove("modal-open");
    }

    lightbox?.querySelectorAll("[data-close-sphere-lightbox]").forEach((el) => {
      el.addEventListener("click", closeLightbox);
    });
    lbPrev?.addEventListener("click", () => openLightbox(activePhotoIdx - 1));
    lbNext?.addEventListener("click", () => openLightbox(activePhotoIdx + 1));

    window.addEventListener("keydown", (e) => {
      if (!lightbox || lightbox.hidden) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") openLightbox(activePhotoIdx - 1);
      if (e.key === "ArrowRight") openLightbox(activePhotoIdx + 1);
    });

    loadCategory(activeCategory);
    requestAnimationFrame(updateSphereFrame);
  });
})();
