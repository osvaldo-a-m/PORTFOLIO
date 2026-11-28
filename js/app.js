/**
 * ============================================================================
 * CONTROLADOR PRINCIPAL DEL PORTAFOLIO — OSVALDO AGUILAR MORENO
 * ============================================================================
 * Gestiona:
 * - Menú móvil adaptable
 * - Proyectos divididos en Laborales y Escolares + Modal con galería de fotos/video
 * - Portafolio Fotográfico + Miniatura con enlace directo al Recorrido 360° alojado
 * - Certificados con visor Lightbox para ver en grande
 * - Formulario de contacto conectado con mailto
 */

(function () {
  let videoAnimId = null;

  // Estado del modal de proyecto
  let activeProject = null;
  let activeMediaIndex = 0;

  // Estado del visor de certificados en grande
  let activeCertIndex = 0;
  let certZoomLevel = 1;
  let customCertImages = {};

  document.addEventListener("DOMContentLoaded", () => {
    initAmbientBackground();
    initMobileNavigation();
    renderAllSections();
    initTourCollapseControls();
    initFilterControls();
    initProjectModal();
    initCertificateLightbox();
    initContactForm();
  });

  function initTourCollapseControls() {
    document.querySelectorAll("[data-toggle-tour]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const card = btn.closest(".tour-iframe-card");
        if (!card) return;
        const collapsed = card.classList.toggle("is-collapsed");
        btn.setAttribute("aria-expanded", String(!collapsed));
        if (!collapsed) {
          const iframe = card.querySelector("iframe[data-src]");
          if (iframe && !iframe.getAttribute("src")) {
            iframe.setAttribute("src", iframe.getAttribute("data-src"));
          }
        }
      });
    });
  }

  /**
   * ==========================================================================
   * 1. MENÚ DE NAVEGACIÓN MÓVIL
   * ==========================================================================
   */
  function initMobileNavigation() {
    const mobileMenuBtn = document.getElementById("mobile-menu-toggle");
    const mainNav = document.getElementById("main-nav-pills");
    if (!mobileMenuBtn || !mainNav) return;

    const closeMenu = () => {
      mobileMenuBtn.setAttribute("aria-expanded", "false");
      mobileMenuBtn.classList.remove("is-active");
      mainNav.classList.remove("is-open");
    };

    mobileMenuBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const expanded = mobileMenuBtn.getAttribute("aria-expanded") === "true";
      mobileMenuBtn.setAttribute("aria-expanded", String(!expanded));
      mobileMenuBtn.classList.toggle("is-active", !expanded);
      mainNav.classList.toggle("is-open", !expanded);
    });

    document.addEventListener("click", (e) => {
      if (
        mainNav.classList.contains("is-open") &&
        !mainNav.contains(e.target) &&
        !mobileMenuBtn.contains(e.target)
      ) {
        closeMenu();
      }
    });

    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && mainNav.classList.contains("is-open")) {
        closeMenu();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 1080 && mainNav.classList.contains("is-open")) {
        closeMenu();
      }
    });
  }

  /**
   * ==========================================================================
   * 2. RENDERIZADO DINÁMICO DE PROYECTOS, PORTAFOLIO FOTOGRÁFICO Y CERTIFICADOS
   * ==========================================================================
   */
  function renderAllSections() {
    renderDividedProjects();
    renderPhotoPortfolioPage();
    renderCertificatesGrid();
  }

  function createProjectCardHTML(project) {
    const photoCount = project.media.filter((m) => m.type === "image").length;
    const videoCount = project.media.filter((m) => m.type === "video").length;

    return `
      <article class="futuristic-card project-card is-interactive-btn" data-project-id="${project.id}" tabindex="0" role="button" aria-label="Abrir proyecto ${project.title}">
        <div class="project-preview-wrap">
          <canvas class="project-thumb-canvas" data-project-thumb="${project.id}"></canvas>
          <div class="project-media-badges">
            ${photoCount > 0 ? `<span class="media-chip">📷 ${photoCount} Fotos</span>` : ""}
            ${videoCount > 0 ? `<span class="media-chip media-chip--video">▶ ${videoCount} Video</span>` : ""}
          </div>
        </div>
        <div class="project-card-body">
          <div class="project-card-meta">
            <span class="project-category-pill">${project.categoryLabel}</span>
          </div>
          <h3 class="project-card-title">${project.title}</h3>
          <p class="project-card-desc">${project.shortDescription}</p>
          <div class="project-tools-row">
            ${project.tools.map((t) => `<span class="mini-tag">${t}</span>`).join("")}
          </div>
          <div class="project-card-footer">
            <span class="project-client-label">${project.client}</span>
            <span class="project-open-cta">Ver proyecto y galería →</span>
          </div>
        </div>
      </article>
    `;
  }

  function renderDividedProjects() {
    const gridWeb = document.getElementById("projects-grid-web");
    const gridAuto = document.getElementById("projects-grid-automatizaciones");
    if (!gridWeb && !gridAuto) return;

    const webProjects = PORTFOLIO_DATA.projects.filter((p) => p.group === "web");
    const autoProjects = PORTFOLIO_DATA.projects.filter((p) => p.group === "automatizaciones");

    if (gridWeb) {
      gridWeb.innerHTML = webProjects.map(createProjectCardHTML).join("");
    }
    if (gridAuto) {
      gridAuto.innerHTML = autoProjects.map(createProjectCardHTML).join("");
    }

    // Dibujar láminas en miniatura y activar clic para abrir modal
    PORTFOLIO_DATA.projects.forEach((project) => {
      const canvas = document.querySelector(`[data-project-thumb="${project.id}"]`);
      const firstVisual = project.media.find((m) => m.type === "image") || project.media[0];
      if (canvas && firstVisual) {
        MediaCanvasRenderer.renderProjectSlide(canvas, firstVisual, project);
      }
    });

    document.querySelectorAll("[data-project-id]").forEach((card) => {
      const openHandler = () => {
        const pid = card.getAttribute("data-project-id");
        openProjectModal(pid);
      };
      card.addEventListener("click", openHandler);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openHandler();
        }
      });
    });
  }

  /**
   * ==========================================================================
   * 3. PORTAFOLIO FOTOGRÁFICO Y MINIATURA CON LINK AL RECORRIDO 360°
   * ==========================================================================
   */
  function renderPhotoPortfolioPage() {
    const toursGrid = document.getElementById("tours-360-links-grid");
    const photoGrid = document.getElementById("photo-portfolio-grid");
    const videoGrid = document.getElementById("video-portfolio-grid");
    const threeDGrid = document.getElementById("three-d-portfolio-grid");

    if (toursGrid && PORTFOLIO_DATA.tours360Links) {
      toursGrid.innerHTML = PORTFOLIO_DATA.tours360Links
        .map(
          (tour) => `
        <a href="${tour.externalUrl}" target="_blank" rel="noopener noreferrer" class="futuristic-card tour-link-card is-interactive-btn" aria-label="Ir al recorrido 360 ${tour.title}">
          <div class="tour-thumb-wrap">
            ${
              tour.thumbImageUrl
                ? `<img src="${tour.thumbImageUrl}" alt="${tour.title}" class="tour-thumb-img" />`
                : `<canvas class="tour-thumb-canvas" data-tour-thumb="${tour.id}"></canvas>`
            }
            <div class="tour-thumb-badge">🌐 Ir al recorrido 360° ↗</div>
          </div>
          <div class="project-card-body">
            <h3 class="project-card-title">${tour.title}</h3>
            <p class="project-card-desc">${tour.description}</p>
            <div class="project-card-footer">
              <span class="project-client-label">${tour.subtitle}</span>
              <span class="project-open-cta">Abrir recorrido 360° ↗</span>
            </div>
          </div>
        </a>
      `
        )
        .join("");

      PORTFOLIO_DATA.tours360Links.forEach((tour) => {
        const canvas = toursGrid.querySelector(`[data-tour-thumb="${tour.id}"]`);
        if (canvas) {
          MediaCanvasRenderer.render360Thumbnail(canvas, tour);
        }
      });
    }

    if (photoGrid && PORTFOLIO_DATA.photoGallery) {
      photoGrid.innerHTML = PORTFOLIO_DATA.photoGallery
        .map((photo) => {
          const count = Array.isArray(photo.photos) ? photo.photos.length : 0;
          return `
        <a href="galeria-3d.html?categoria=${encodeURIComponent(photo.id)}" class="futuristic-card photo-portfolio-card is-interactive-btn" aria-label="Abrir galería 3D de ${photo.title}">
          <div class="project-preview-wrap">
            ${
              photo.imageUrl
                ? `<img src="${photo.imageUrl}" alt="${photo.title}" class="tour-thumb-img" loading="lazy" />`
                : `<canvas class="project-thumb-canvas" data-photo-canvas="${photo.id}"></canvas>`
            }
            ${
              count > 0
                ? `<div class="project-media-badges"><span class="media-chip">${count} Fotos · 3D</span></div>`
                : ""
            }
          </div>
          <div class="project-card-body">
            <div class="project-card-meta">
              <span class="project-category-pill">${photo.category}</span>
            </div>
            <h3 class="project-card-title">${photo.title}</h3>
            <p class="project-card-desc">${photo.description}</p>
            <div class="project-card-footer">
              <span class="project-client-label">Galería interactiva 3D</span>
              <span class="project-open-cta">Explorar en esfera 3D →</span>
            </div>
          </div>
        </a>
      `;
        })
        .join("");

      PORTFOLIO_DATA.photoGallery.forEach((photo, idx) => {
        const canvas = photoGrid.querySelector(`[data-photo-canvas="${photo.id}"]`);
        if (canvas) {
          MediaCanvasRenderer.renderPhotoSample(canvas, photo, idx);
        }
      });
    }

    const getDriveThumbUrl = (url) => {
      const m = url.match(/drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]+)/);
      return m ? `https://drive.google.com/thumbnail?id=${m[1]}&sz=w800` : "";
    };

    const renderVideoPreview = (item, triggerAttr) => {
      const url = item.iframeUrl || item.videoUrl || "";
      if (url.includes("drive.google.com")) {
        const thumb = getDriveThumbUrl(url);
        return `
          <button type="button" class="video-thumb-trigger" ${triggerAttr} aria-label="Reproducir ${item.title}">
            ${thumb ? `<img src="${thumb}" alt="${item.title}" class="tour-thumb-img" loading="lazy" />` : ""}
            <span class="video-play-circle" aria-hidden="true">▶</span>
          </button>
        `;
      }
      if (item.iframeUrl) {
        return `<iframe class="portfolio-video-iframe" src="${url}" title="${item.title}" frameborder="0" allow="autoplay; fullscreen" allowfullscreen="true" webkitallowfullscreen="true" mozallowfullscreen="true" loading="lazy"></iframe>`;
      }
      if (item.videoUrl) {
        return `<video class="portfolio-video-player" src="${item.videoUrl}" controls preload="metadata" playsinline></video>`;
      }
      if (item.imageUrl) {
        return `<img src="${item.imageUrl}" alt="${item.title}" class="tour-thumb-img" loading="lazy" />`;
      }
      return `<canvas class="project-thumb-canvas" data-3d-canvas="${item.id}"></canvas>`;
    };

    if (videoGrid && PORTFOLIO_DATA.videoGallery) {
      videoGrid.innerHTML = PORTFOLIO_DATA.videoGallery
        .map(
          (video, idx) => `
        <article class="futuristic-card photo-portfolio-card">
          <div class="project-preview-wrap video-preview-wrap">
            ${renderVideoPreview(video, `data-open-video-gallery="${idx}"`)}
          </div>
          <div class="project-card-body">
            <div class="project-card-meta">
              <span class="project-category-pill">${video.category}</span>
            </div>
            <h3 class="project-card-title">${video.title}</h3>
            <p class="project-card-desc">${video.description}</p>
            <div class="project-card-footer">
              <span class="project-client-label">${video.orientation === "vertical" ? "Formato vertical" : "Formato horizontal"}</span>
              <button type="button" class="video-expand-btn" data-open-video-gallery="${idx}">Ver en grande</button>
            </div>
          </div>
        </article>
      `
        )
        .join("");
    }

    if (threeDGrid && PORTFOLIO_DATA.projects3D) {
      threeDGrid.innerHTML = PORTFOLIO_DATA.projects3D
        .map(
          (item, idx) => `
        <article class="futuristic-card photo-portfolio-card">
          <div class="project-preview-wrap video-preview-wrap">
            ${renderVideoPreview(item, `data-open-3d-gallery="${idx}"`)}
          </div>
          <div class="project-card-body">
            <div class="project-card-meta">
              <span class="project-category-pill">${item.category}</span>
            </div>
            <h3 class="project-card-title">${item.title}</h3>
            <p class="project-card-desc">${item.description}</p>
            <div class="project-card-footer">
              <span class="project-client-label">Diseño 3D</span>
              <button type="button" class="video-expand-btn" data-open-3d-gallery="${idx}">Ver en grande</button>
            </div>
          </div>
        </article>
      `
        )
        .join("");

      PORTFOLIO_DATA.projects3D.forEach((item, idx) => {
        const canvas = threeDGrid.querySelector(`[data-3d-canvas="${item.id}"]`);
        if (canvas) {
          MediaCanvasRenderer.renderPhotoSample(canvas, item, idx + 1);
        }
      });
    }

    initVideoLightbox();
  }

  function initVideoLightbox() {
    const lightbox = document.getElementById("video-lightbox");
    const stage = document.getElementById("video-lightbox-stage");
    const titleEl = document.getElementById("video-lightbox-title");
    const catEl = document.getElementById("video-lightbox-cat");
    const descEl = document.getElementById("video-lightbox-desc");
    if (!lightbox || !stage) return;

    const openVideo = (item) => {
      if (!item) return;
      const isVertical = item.orientation === "vertical";
      const url = item.iframeUrl || item.videoUrl || "";

      if (titleEl) titleEl.textContent = item.title;
      if (catEl) catEl.textContent = item.category;
      if (descEl) descEl.textContent = item.description;

      stage.classList.toggle("video-lightbox-stage--vertical", isVertical);

      if (item.iframeUrl || url.includes("drive.google.com")) {
        stage.innerHTML = `<iframe src="${url}" title="${item.title}" frameborder="0" allow="autoplay; fullscreen" allowfullscreen="true" webkitallowfullscreen="true" mozallowfullscreen="true"></iframe>`;
      } else if (item.videoUrl) {
        stage.innerHTML = `<video src="${item.videoUrl}" controls autoplay playsinline></video>`;
      }

      lightbox.hidden = false;
      document.body.classList.add("modal-open");
    };

    const closeVideo = () => {
      lightbox.hidden = true;
      document.body.classList.remove("modal-open");
      stage.innerHTML = "";
    };

    document.querySelectorAll("[data-open-video-gallery]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-open-video-gallery"));
        openVideo((PORTFOLIO_DATA.videoGallery || [])[idx]);
      });
    });

    document.querySelectorAll("[data-open-3d-gallery]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-open-3d-gallery"));
        openVideo((PORTFOLIO_DATA.projects3D || [])[idx]);
      });
    });

    lightbox.querySelectorAll("[data-close-video-lightbox]").forEach((el) => {
      el.addEventListener("click", closeVideo);
    });

    window.addEventListener("keydown", (e) => {
      if (!lightbox.hidden && e.key === "Escape") {
        closeVideo();
      }
    });
  }

  /**
   * ==========================================================================
   * 4. RENDERIZADO DE CERTIFICADOS ("VER EN GRANDE")
   * ==========================================================================
   */
  function renderCertificatesGrid() {
    const grid = document.getElementById("certificates-grid");
    if (!grid) return;

    grid.innerHTML = PORTFOLIO_DATA.certificates
      .map(
        (cert, globalIndex) => `
        <article class="futuristic-card cert-card is-interactive-btn" data-cert-index="${globalIndex}" tabindex="0" role="button" aria-label="Ver en grande certificado ${cert.title}">
          <div class="cert-preview-frame">
            ${
              cert.thumbUrl
                ? `<img class="cert-thumb-canvas" src="${cert.thumbUrl}" alt="${cert.title}" loading="lazy" />`
                : `<canvas class="cert-thumb-canvas" data-cert-canvas="${cert.id}"></canvas>`
            }
            <div class="cert-zoom-overlay">
              <span class="cert-zoom-pill">🔍 Ver en grande</span>
            </div>
          </div>
          <div class="cert-card-body">
            <div class="cert-card-meta">
              <span class="project-category-pill">${cert.category}</span>
              <span class="cert-year-badge">${cert.date}</span>
            </div>
            <h3 class="cert-card-title">${cert.title}</h3>
            <p class="cert-card-issuer">${cert.issuer}</p>
            <div class="cert-skills-row">
              ${cert.skills.map((s) => `<span class="mini-tag">${s}</span>`).join("")}
            </div>
          </div>
        </article>
      `
      )
      .join("");

    PORTFOLIO_DATA.certificates.forEach((cert) => {
      const canvas = grid.querySelector(`[data-cert-canvas="${cert.id}"]`);
      if (canvas) {
        MediaCanvasRenderer.renderCertificateCanvas(canvas, cert);
      }
    });

    grid.querySelectorAll("[data-cert-index]").forEach((card) => {
      const openCert = () => {
        const idx = Number(card.getAttribute("data-cert-index"));
        openCertificateLightbox(idx);
      };
      card.addEventListener("click", openCert);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openCert();
        }
      });
    });
  }

  /**
   * ==========================================================================
   * 5. FILTROS DE PROYECTOS (LABORALES / ESCOLARES)
   * ==========================================================================
   */
  function initFilterControls() {
    const blockWeb = document.getElementById("block-proyectos-web");
    const blockAuto = document.getElementById("block-proyectos-automatizaciones");

    document.querySelectorAll("[data-proj-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-proj-filter]").forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
        const val = btn.getAttribute("data-proj-filter");

        if (blockWeb && blockAuto) {
          blockWeb.hidden = val === "automatizaciones";
          blockAuto.hidden = val === "web";
        }
      });
    });
  }

  /**
   * ==========================================================================
   * 6. MODAL DE PROYECTOS CON GALERÍA DE FOTOS Y VIDEO
   * ==========================================================================
   */
  function initProjectModal() {
    const modal = document.getElementById("project-detail-modal");
    if (!modal) return;

    modal.querySelectorAll("[data-close-project-modal]").forEach((btn) => {
      btn.addEventListener("click", closeProjectModal);
    });

    const prevSlideBtn = document.getElementById("proj-gallery-prev");
    const nextSlideBtn = document.getElementById("proj-gallery-next");

    const goPrev = () => {
      if (!activeProject) return;
      const total = activeProject.media.length;
      setProjectMediaSlide((activeMediaIndex - 1 + total) % total);
    };

    const goNext = () => {
      if (!activeProject) return;
      const total = activeProject.media.length;
      setProjectMediaSlide((activeMediaIndex + 1) % total);
    };

    if (prevSlideBtn) prevSlideBtn.addEventListener("click", goPrev);
    if (nextSlideBtn) nextSlideBtn.addEventListener("click", goNext);

    const stageFrame = modal.querySelector(".gallery-stage-frame");
    if (stageFrame) {
      let touchStartX = 0;
      stageFrame.addEventListener(
        "touchstart",
        (e) => {
          if (!activeProject) return;
          touchStartX = e.changedTouches[0].screenX;
        },
        { passive: true }
      );

      stageFrame.addEventListener(
        "touchend",
        (e) => {
          if (!activeProject) return;
          const diffX = e.changedTouches[0].screenX - touchStartX;
          if (Math.abs(diffX) > 48) {
            if (diffX < 0) goNext();
            else goPrev();
          }
        },
        { passive: true }
      );
    }

    window.addEventListener("keydown", (e) => {
      if (!modal.hidden) {
        if (e.key === "Escape") closeProjectModal();
        if (e.key === "ArrowRight") goNext();
        if (e.key === "ArrowLeft") goPrev();
      }
    });
  }

  function openProjectModal(projectId) {
    const project = PORTFOLIO_DATA.projects.find((p) => p.id === projectId);
    const modal = document.getElementById("project-detail-modal");
    if (!project || !modal) return;

    activeProject = project;
    activeMediaIndex = 0;

    document.getElementById("modal-proj-title").textContent = project.title;
    document.getElementById("modal-proj-client").textContent = `${project.client} · ${project.period}`;
    document.getElementById("modal-proj-desc").textContent = project.fullDescription;

    const highlightsList = document.getElementById("modal-proj-highlights");
    highlightsList.innerHTML = project.highlights.map((h) => `<li>${h}</li>`).join("");

    const toolsBox = document.getElementById("modal-proj-tools");
    toolsBox.innerHTML = project.tools.map((t) => `<span class="tool-badge-lg">${t}</span>`).join("");

    const thumbsBar = document.getElementById("modal-proj-thumbs");
    thumbsBar.innerHTML = project.media
      .map((item, idx) => {
        const icon = item.type === "video" ? "▶ Video" : `📷 Foto ${idx + 1}`;
        return `
        <button type="button" class="proj-thumb-btn ${idx === 0 ? "is-active" : ""}" data-slide-idx="${idx}">
          <span class="thumb-type-tag">${icon}</span>
          <span class="thumb-title-text">${item.title}</span>
        </button>
      `;
      })
      .join("");

    thumbsBar.querySelectorAll("[data-slide-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-slide-idx"));
        setProjectMediaSlide(idx);
      });
    });

    modal.hidden = false;
    document.body.classList.add("modal-open");
    setProjectMediaSlide(0);
  }

  function setProjectMediaSlide(index) {
    if (!activeProject) return;
    activeMediaIndex = index;
    const mediaItem = activeProject.media[index];
    const stage = document.getElementById("modal-proj-stage");
    const captionTitle = document.getElementById("modal-slide-title");
    const captionText = document.getElementById("modal-slide-caption");
    const counterEl = document.getElementById("modal-slide-counter");

    if (videoAnimId) {
      cancelAnimationFrame(videoAnimId);
      videoAnimId = null;
    }

    document.querySelectorAll("#modal-proj-thumbs [data-slide-idx]").forEach((btn, i) => {
      btn.classList.toggle("is-active", i === index);
    });

    if (counterEl) {
      counterEl.textContent = `${index + 1} / ${activeProject.media.length}`;
    }
    if (captionTitle) captionTitle.textContent = mediaItem.title;
    if (captionText) captionText.textContent = mediaItem.caption;

    stage.innerHTML = "";

    if (mediaItem.type === "video") {
      renderInteractiveVideoStage(stage, mediaItem, activeProject);
    } else {
      if (mediaItem.imageUrl) {
        const img = document.createElement("img");
        img.src = mediaItem.imageUrl;
        img.alt = mediaItem.title;
        img.className = "modal-stage-img";
        stage.appendChild(img);
      } else {
        const canvas = document.createElement("canvas");
        canvas.className = "modal-stage-canvas";
        stage.appendChild(canvas);
        MediaCanvasRenderer.renderProjectSlide(canvas, mediaItem, activeProject);
      }
    }
  }

  function renderInteractiveVideoStage(stage, mediaItem, project) {
    if (mediaItem.videoUrl) {
      stage.innerHTML = `
        <video class="modal-real-video" src="${mediaItem.videoUrl}" controls autoplay playsinline></video>
      `;
      return;
    }

    const wrapper = document.createElement("div");
    wrapper.className = "video-demo-player";
    wrapper.innerHTML = `
      <canvas class="video-demo-canvas" width="1280" height="720"></canvas>
      <div class="video-demo-controls">
        <button type="button" class="video-play-toggle" data-video-toggle>⏸ Pausar</button>
        <div class="video-progress-track">
          <div class="video-progress-fill" data-video-bar></div>
        </div>
        <span class="video-time-badge">${mediaItem.duration || "01:20"}</span>
        <label class="video-upload-btn" title="Probar con un archivo de video .mp4 propio">
          <span>Cargar .MP4</span>
          <input type="file" accept="video/*" data-local-video-input hidden />
        </label>
      </div>
    `;
    stage.appendChild(wrapper);

    const canvas = wrapper.querySelector(".video-demo-canvas");
    const toggleBtn = wrapper.querySelector("[data-video-toggle]");
    const barFill = wrapper.querySelector("[data-video-bar]");
    const fileInput = wrapper.querySelector("[data-local-video-input]");
    const ctx = canvas.getContext("2d");

    let isPlaying = true;
    let progress = 0;

    toggleBtn.addEventListener("click", () => {
      isPlaying = !isPlaying;
      toggleBtn.textContent = isPlaying ? "⏸ Pausar" : "▶ Reproducir";
    });

    fileInput.addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      if (videoAnimId) cancelAnimationFrame(videoAnimId);
      const url = URL.createObjectURL(file);
      stage.innerHTML = `<video class="modal-real-video" src="${url}" controls autoplay playsinline></video>`;
    });

    const animateVideo = () => {
      if (isPlaying) {
        progress = (progress + 0.0022) % 1;
        if (barFill) barFill.style.width = `${(progress * 100).toFixed(1)}%`;
      }

      MediaCanvasRenderer.renderProjectSlide(canvas, mediaItem, project);

      const w = canvas.width;
      const h = canvas.height;
      ctx.save();
      const scanY = 60 + progress * (h - 280);
      const scanGrad = ctx.createLinearGradient(0, scanY - 20, 0, scanY + 20);
      scanGrad.addColorStop(0, "rgba(168, 85, 247, 0)");
      scanGrad.addColorStop(0.5, "rgba(192, 132, 252, 0.35)");
      scanGrad.addColorStop(1, "rgba(168, 85, 247, 0)");
      ctx.fillStyle = scanGrad;
      ctx.fillRect(50, scanY - 20, w - 100, 40);

      ctx.fillStyle = "rgba(15, 3, 32, 0.85)";
      ctx.strokeStyle = "#a855f7";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(w - 265, 82, 180, 40, 20);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isPlaying ? "#c084fc" : "#9ca3af";
      ctx.beginPath();
      ctx.arc(w - 238, 102, 6, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#ffffff";
      ctx.font = '600 13px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(isPlaying ? "Vista en video" : "En pausa", w - 220, 107);
      ctx.restore();

      videoAnimId = requestAnimationFrame(animateVideo);
    };

    videoAnimId = requestAnimationFrame(animateVideo);
  }

  function closeProjectModal() {
    const modal = document.getElementById("project-detail-modal");
    if (!modal) return;
    modal.hidden = true;
    document.body.classList.remove("modal-open");
    if (videoAnimId) {
      cancelAnimationFrame(videoAnimId);
      videoAnimId = null;
    }
  }

  /**
   * ==========================================================================
   * 7. VISOR LIGHTBOX DE CERTIFICADOS EN GRANDE
   * ==========================================================================
   */
  function initCertificateLightbox() {
    const lightbox = document.getElementById("certificate-lightbox");
    if (!lightbox) return;

    lightbox.querySelectorAll("[data-close-cert-lightbox]").forEach((btn) => {
      btn.addEventListener("click", closeCertificateLightbox);
    });

    const goPrevCert = () => {
      const total = PORTFOLIO_DATA.certificates.length;
      openCertificateLightbox((activeCertIndex - 1 + total) % total);
    };

    const goNextCert = () => {
      const total = PORTFOLIO_DATA.certificates.length;
      openCertificateLightbox((activeCertIndex + 1) % total);
    };

    document.getElementById("cert-prev-btn")?.addEventListener("click", goPrevCert);
    document.getElementById("cert-next-btn")?.addEventListener("click", goNextCert);

    document.getElementById("cert-zoom-in")?.addEventListener("click", () => {
      setCertificateZoom(Math.min(2.4, certZoomLevel + 0.25));
    });

    document.getElementById("cert-zoom-out")?.addEventListener("click", () => {
      setCertificateZoom(Math.max(0.6, certZoomLevel - 0.25));
    });

    document.getElementById("cert-zoom-reset")?.addEventListener("click", () => {
      setCertificateZoom(1);
    });

    document.getElementById("cert-download-btn")?.addEventListener("click", () => {
      const canvas = document.getElementById("lightbox-cert-canvas");
      const cert = PORTFOLIO_DATA.certificates[activeCertIndex];
      if (!canvas || !cert) return;
      const link = document.createElement("a");
      link.download = `${cert.id}.png`;
      link.href = canvas.toDataURL("image/png");
      link.click();
    });

    const uploadInput = document.getElementById("cert-custom-file-input");
    if (uploadInput) {
      uploadInput.addEventListener("change", (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (ev) => {
          const cert = PORTFOLIO_DATA.certificates[activeCertIndex];
          if (cert) {
            customCertImages[cert.id] = ev.target.result;
            openCertificateLightbox(activeCertIndex);
          }
        };
        reader.readAsDataURL(file);
      });
    }

    const stageWrap = lightbox.querySelector(".cert-lightbox-stage-wrap");
    if (stageWrap) {
      let touchStartX = 0;
      stageWrap.addEventListener(
        "touchstart",
        (e) => {
          if (certZoomLevel > 1) return;
          touchStartX = e.changedTouches[0].screenX;
        },
        { passive: true }
      );

      stageWrap.addEventListener(
        "touchend",
        (e) => {
          if (certZoomLevel > 1) return;
          const diffX = e.changedTouches[0].screenX - touchStartX;
          if (Math.abs(diffX) > 50) {
            if (diffX < 0) goNextCert();
            else goPrevCert();
          }
        },
        { passive: true }
      );
    }

    window.addEventListener("keydown", (e) => {
      if (!lightbox.hidden) {
        if (e.key === "Escape") closeCertificateLightbox();
        if (e.key === "ArrowRight") goNextCert();
        if (e.key === "ArrowLeft") goPrevCert();
      }
    });
  }

  function openCertificateLightbox(index) {
    const cert = PORTFOLIO_DATA.certificates[index];
    const lightbox = document.getElementById("certificate-lightbox");
    if (!cert || !lightbox) return;

    activeCertIndex = index;
    certZoomLevel = 1;

    document.getElementById("lightbox-cert-title").textContent = cert.title;
    document.getElementById("lightbox-cert-issuer").textContent = `${cert.issuer} · ${cert.date}`;
    document.getElementById("lightbox-cert-desc").textContent = cert.description;
    document.getElementById("lightbox-cert-counter").textContent = `${index + 1} / ${PORTFOLIO_DATA.certificates.length}`;

    const canvas = document.getElementById("lightbox-cert-canvas");
    const customImgEl = document.getElementById("lightbox-cert-img");
    const iframeEl = document.getElementById("lightbox-cert-iframe");
    const customSrc = customCertImages[cert.id] || cert.imageUrl;

    if (customSrc && customImgEl) {
      customImgEl.src = customSrc;
      customImgEl.hidden = false;
      if (canvas) canvas.hidden = true;
      if (iframeEl) iframeEl.hidden = true;
    } else if (cert.driveUrl && iframeEl) {
      iframeEl.src = cert.driveUrl;
      iframeEl.hidden = false;
      if (canvas) canvas.hidden = true;
      if (customImgEl) customImgEl.hidden = true;
    } else {
      if (customImgEl) customImgEl.hidden = true;
      if (iframeEl) iframeEl.hidden = true;
      if (canvas) {
        canvas.hidden = false;
        MediaCanvasRenderer.renderCertificateCanvas(canvas, cert);
      }
    }

    setCertificateZoom(1);
    lightbox.hidden = false;
    document.body.classList.add("modal-open");
  }

  function setCertificateZoom(level) {
    certZoomLevel = level;
    const zoomTarget = document.getElementById("lightbox-zoom-target");
    const zoomLabel = document.getElementById("cert-zoom-reset");
    if (zoomTarget) {
      zoomTarget.style.transform = `scale(${certZoomLevel})`;
    }
    if (zoomLabel) {
      zoomLabel.textContent = `${Math.round(certZoomLevel * 100)}%`;
    }
  }

  function closeCertificateLightbox() {
    const lightbox = document.getElementById("certificate-lightbox");
    if (!lightbox) return;
    lightbox.hidden = true;
    document.body.classList.remove("modal-open");
  }

  /**
   * ==========================================================================
   * 8. FORMULARIO DE CONTACTO (WEBHOOK MAKE)
   * ==========================================================================
   */
  function initContactForm() {
    const form = document.getElementById("portfolio-contact-form");
    const feedback = document.getElementById("contact-form-feedback");
    if (!form) return;

    const WEBHOOK_URL = "https://hook.us2.make.com/vwbkerzpkqu45ke3ebm8ysxylw2ohcwx";
    const submitBtn = form.querySelector('button[type="submit"]');
    const submitTextEl = submitBtn ? submitBtn.querySelector("span") : null;

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const formData = new FormData(form);
      const payload = {
        name: String(formData.get("name") || "").trim(),
        contact: String(formData.get("contact") || "").trim(),
        service: String(formData.get("service") || "Consulta desde portafolio").trim(),
        message: String(formData.get("message") || "").trim(),
        submittedAt: new Date().toISOString(),
        source: window.location.href
      };

      if (submitBtn) submitBtn.disabled = true;
      if (submitTextEl) submitTextEl.textContent = "Enviando...";
      if (feedback) feedback.hidden = true;

      try {
        const res = await fetch(WEBHOOK_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });

        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`);
        }

        form.reset();
        if (feedback) {
          feedback.hidden = false;
          feedback.innerHTML = `
            <strong>Mensaje enviado correctamente</strong>
            <span>Gracias por contactarme, te responderé a la brevedad.</span>
          `;
        }
      } catch (err) {
        if (feedback) {
          feedback.hidden = false;
          feedback.innerHTML = `
            <strong>No se pudo enviar el mensaje</strong>
            <span>Intenta de nuevo o escribe directamente a <strong>osvaldoaguilar1251@gmail.com</strong>.</span>
          `;
        }
      } finally {
        if (submitBtn) submitBtn.disabled = false;
        if (submitTextEl) submitTextEl.textContent = "Enviar mensaje";
      }
    });
  }

  /**
   * ==========================================================================
   * 9. FONDO AMBIENTAL SUTIL
   * ==========================================================================
   */
  function initAmbientBackground() {
    const canvas = document.getElementById("ambient-bg-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    const isMobile = window.innerWidth < 768;
    const nodeCount = isMobile ? 14 : 24;

    const nodes = Array.from({ length: nodeCount }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.2,
      vy: (Math.random() - 0.5) * 0.2,
      r: Math.random() * 1.5 + 0.8
    }));

    window.addEventListener("resize", () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    });

    const renderBg = () => {
      ctx.clearRect(0, 0, w, h);

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > w) n.vx *= -1;
        if (n.y < 0 || n.y > h) n.vy *= -1;

        ctx.fillStyle = "rgba(192, 132, 252, 0.3)";
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fill();

        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const dx = n.x - m.x;
          const dy = n.y - m.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 150) {
            ctx.strokeStyle = `rgba(168, 85, 247, ${(1 - dist / 150) * 0.1})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.stroke();
          }
        }
      }

      requestAnimationFrame(renderBg);
    };

    requestAnimationFrame(renderBg);
  }
})();
