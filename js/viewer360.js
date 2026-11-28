/**
 * ============================================================================
 * GENERADOR DE PREVISUALIZACIÓN DE GALERÍA, MINIATURA 360° Y CERTIFICADOS HD
 * ============================================================================
 * Dibuja las láminas de vista previa mientras se agregan las fotos/videos
 * definitivos en js/data.js.
 */

const MediaCanvasRenderer = {
  /**
   * Dibuja una lámina visual de alta resolución para la galería de proyectos
   */
  renderProjectSlide(canvas, mediaItem, project) {
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const w = (canvas.width = 1280);
    const h = (canvas.height = 720);

    const bg = ctx.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, "#0b0217");
    bg.addColorStop(0.5, "#170532");
    bg.addColorStop(1, "#090114");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    const radial = ctx.createRadialGradient(w * 0.72, h * 0.22, 20, w * 0.72, h * 0.22, 520);
    radial.addColorStop(0, "rgba(147, 51, 234, 0.36)");
    radial.addColorStop(0.6, "rgba(107, 33, 168, 0.14)");
    radial.addColorStop(1, "rgba(9, 1, 20, 0)");
    ctx.fillStyle = radial;
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = "rgba(168, 85, 247, 0.08)";
    ctx.lineWidth = 1;
    for (let x = 0; x <= w; x += 64) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = 0; y <= h; y += 64) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    ctx.strokeStyle = "rgba(192, 132, 252, 0.28)";
    ctx.lineWidth = 1.5;
    ctx.strokeRect(48, 48, w - 96, h - 96);

    ctx.fillStyle = "#8b2cf5";
    ctx.beginPath();
    ctx.roundRect(84, 84, 220, 38, 19);
    ctx.fill();

    ctx.fillStyle = "#ffffff";
    ctx.font = '600 14px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(mediaItem.badge || project.categoryLabel || "Proyecto", 106, 108);

    this.drawThemeDiagram(ctx, mediaItem.sceneTheme, w, h);

    const footerGrad = ctx.createLinearGradient(0, h - 220, 0, h - 48);
    footerGrad.addColorStop(0, "rgba(11, 2, 23, 0)");
    footerGrad.addColorStop(0.45, "rgba(11, 2, 23, 0.88)");
    footerGrad.addColorStop(1, "rgba(11, 2, 23, 0.96)");
    ctx.fillStyle = footerGrad;
    ctx.fillRect(49, h - 220, w - 98, 171);

    ctx.fillStyle = "#ffffff";
    ctx.font = '700 28px "Space Grotesk", sans-serif';
    ctx.fillText(mediaItem.title, 84, h - 118);

    ctx.fillStyle = "#c4b5fd";
    ctx.font = '400 18px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(mediaItem.caption, 84, h - 80);
  },

  drawThemeDiagram(ctx, theme, w, h) {
    ctx.save();
    if (theme === "workflow-nodes" || theme === "crm-pipeline") {
      const nodes = [
        { x: 210, y: 310, title: "Reseñas Google", sub: "Detección automática" },
        { x: 510, y: 250, title: "Make / n8n", sub: "Flujo automatizado" },
        { x: 790, y: 340, title: "Asistente IA", sub: "Propuesta de respuesta" },
        { x: 1060, y: 270, title: "Kommo CRM", sub: "Seguimiento a clientes" }
      ];
      ctx.strokeStyle = "#a855f7";
      ctx.lineWidth = 3;
      for (let i = 0; i < nodes.length - 1; i++) {
        ctx.beginPath();
        ctx.moveTo(nodes[i].x, nodes[i].y);
        ctx.bezierCurveTo(
          (nodes[i].x + nodes[i + 1].x) / 2,
          nodes[i].y,
          (nodes[i].x + nodes[i + 1].x) / 2,
          nodes[i + 1].y,
          nodes[i + 1].x,
          nodes[i + 1].y
        );
        ctx.stroke();
      }
      nodes.forEach((n) => {
        ctx.fillStyle = "#190636";
        ctx.strokeStyle = "#c084fc";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(n.x - 105, n.y - 50, 210, 100, 16);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = "#ffffff";
        ctx.font = '700 19px "Space Grotesk", sans-serif';
        ctx.fillText(n.title, n.x - 82, n.y - 4);

        ctx.fillStyle = "#c4b5fd";
        ctx.font = '400 14px "Plus Jakarta Sans", sans-serif';
        ctx.fillText(n.sub, n.x - 82, n.y + 22);
      });
    } else {
      const cards = [
        { x: 110, y: 175, cw: 330, ch: 280, label: "Diseño & Sitios Web", metric: "Popmenu · WordPress" },
        { x: 475, y: 155, cw: 330, ch: 300, label: "Posicionamiento Local", metric: "Google Business · SEO" },
        { x: 840, y: 175, cw: 330, ch: 280, label: "Producción Visual", metric: "Premiere · DaVinci · Foto" }
      ];
      cards.forEach((c) => {
        const g = ctx.createLinearGradient(c.x, c.y, c.x, c.y + c.ch);
        g.addColorStop(0, "rgba(46, 12, 92, 0.85)");
        g.addColorStop(1, "rgba(18, 4, 38, 0.92)");
        ctx.fillStyle = g;
        ctx.strokeStyle = "rgba(192, 132, 252, 0.35)";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.roundRect(c.x, c.y, c.cw, c.ch, 18);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = "#c084fc";
        ctx.font = '600 14px "Plus Jakarta Sans", sans-serif';
        ctx.fillText(c.label, c.x + 26, c.y + 44);

        ctx.fillStyle = "#ffffff";
        ctx.font = '700 22px "Space Grotesk", sans-serif';
        ctx.fillText(c.metric, c.x + 26, c.y + 84);

        [0.82, 0.65, 0.91].forEach((val, idx) => {
          const by = c.y + 130 + idx * 42;
          ctx.fillStyle = "rgba(168, 85, 247, 0.16)";
          ctx.beginPath();
          ctx.roundRect(c.x + 26, by, c.cw - 52, 14, 7);
          ctx.fill();

          ctx.fillStyle = "#9333ea";
          ctx.beginPath();
          ctx.roundRect(c.x + 26, by, (c.cw - 52) * val, 14, 7);
          ctx.fill();
        });
      });
    }
    ctx.restore();
  },

  /**
   * Dibuja la miniatura para el enlace al Recorrido Virtual 360° alojado externamente
   */
  render360Thumbnail(canvas, tourItem) {
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const w = (canvas.width = 1280);
    const h = (canvas.height = 680);

    const bg = ctx.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, "#0b0217");
    bg.addColorStop(0.5, "#1f0740");
    bg.addColorStop(1, "#090114");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    const glow = ctx.createRadialGradient(w * 0.5, h * 0.45, 20, w * 0.5, h * 0.45, 420);
    glow.addColorStop(0, "rgba(168, 85, 247, 0.38)");
    glow.addColorStop(1, "rgba(9, 1, 20, 0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, h);

    // Anillos esféricos representativos de vista 360°
    const cx = w * 0.5;
    const cy = h * 0.43;
    [210, 150, 95].forEach((r, idx) => {
      ctx.strokeStyle = idx === 0 ? "rgba(192, 132, 252, 0.5)" : "rgba(168, 85, 247, 0.28)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.stroke();
    });

    ctx.strokeStyle = "rgba(216, 180, 254, 0.45)";
    ctx.beginPath();
    ctx.ellipse(cx, cy, 210, 78, 0, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = "#8b2cf5";
    ctx.beginPath();
    ctx.arc(cx, cy, 48, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#ffffff";
    ctx.font = '700 26px "Space Grotesk", sans-serif';
    ctx.textAlign = "center";
    ctx.fillText("360°", cx, cy + 9);

    ctx.fillStyle = "#ffffff";
    ctx.font = '700 32px "Space Grotesk", sans-serif';
    ctx.fillText(tourItem.title || "Recorrido Virtual 360°", cx, h - 105);

    ctx.fillStyle = "#d8b4fe";
    ctx.font = '500 20px "Plus Jakarta Sans", sans-serif';
    ctx.fillText("Haz clic para abrir el recorrido virtual en una nueva pestaña ↗", cx, h - 64);
  },

  /**
   * Dibuja una vista previa elegante para las tarjetas de fotografía
   */
  renderPhotoSample(canvas, photoItem, index) {
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const w = (canvas.width = 960);
    const h = (canvas.height = 680);

    const bg = ctx.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, "#0c021a");
    bg.addColorStop(0.5, index % 2 === 0 ? "#1e073e" : "#25084c");
    bg.addColorStop(1, "#090112");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    const glow = ctx.createRadialGradient(w * 0.5, h * 0.4, 15, w * 0.5, h * 0.4, 340);
    glow.addColorStop(0, "rgba(168, 85, 247, 0.3)");
    glow.addColorStop(1, "rgba(9, 1, 18, 0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, h);

    // Marco de visor fotográfico
    ctx.strokeStyle = "rgba(192, 132, 252, 0.35)";
    ctx.lineWidth = 2;
    ctx.strokeRect(56, 56, w - 112, h - 112);

    // Icono de lente central
    const cx = w * 0.5;
    const cy = h * 0.44;
    ctx.strokeStyle = "#c084fc";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(cx, cy, 56, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = "rgba(147, 51, 234, 0.25)";
    ctx.beginPath();
    ctx.arc(cx, cy, 34, 0, Math.PI * 2);
    ctx.fill();

    ctx.textAlign = "center";
    ctx.fillStyle = "#ffffff";
    ctx.font = '700 26px "Space Grotesk", sans-serif';
    ctx.fillText(photoItem.title, cx, h - 115);

    ctx.fillStyle = "#c4b5fd";
    ctx.font = '500 17px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(photoItem.category, cx, h - 80);
  },

  /**
   * Renderiza un certificado en alta definición (1600x1120) para la vista previa y el visor en grande
   */
  renderCertificateCanvas(canvas, cert) {
    if (!canvas || !cert) return;
    const ctx = canvas.getContext("2d");
    const w = (canvas.width = 1600);
    const h = (canvas.height = 1120);

    const bg = ctx.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, "#0b0217");
    bg.addColorStop(0.5, "#190636");
    bg.addColorStop(1, "#090112");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    const glow = ctx.createRadialGradient(w * 0.5, h * 0.35, 30, w * 0.5, h * 0.35, 680);
    glow.addColorStop(0, "rgba(147, 51, 234, 0.28)");
    glow.addColorStop(1, "rgba(9, 1, 18, 0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = "rgba(192, 132, 252, 0.45)";
    ctx.lineWidth = 3;
    ctx.strokeRect(56, 56, w - 112, h - 112);

    ctx.strokeStyle = "rgba(168, 85, 247, 0.22)";
    ctx.lineWidth = 1.5;
    ctx.strokeRect(80, 80, w - 160, h - 160);

    ctx.fillStyle = "#ffffff";
    ctx.font = '700 32px "Space Grotesk", sans-serif';
    ctx.textAlign = "center";
    ctx.fillText("CERTIFICADO DE COMPETENCIA PROFESIONAL", w / 2, 210);

    ctx.strokeStyle = "#9333ea";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(w / 2 - 220, 248);
    ctx.lineTo(w / 2 + 220, 248);
    ctx.stroke();

    ctx.fillStyle = "#b8a9c9";
    ctx.font = '400 22px "Plus Jakarta Sans", sans-serif';
    ctx.fillText("OTORGADO A", w / 2, 315);

    ctx.fillStyle = "#ffffff";
    ctx.font = '700 58px "Space Grotesk", sans-serif';
    ctx.fillText(PORTFOLIO_DATA.profile.fullName, w / 2, 395);

    ctx.strokeStyle = "rgba(192, 132, 252, 0.35)";
    ctx.beginPath();
    ctx.moveTo(w / 2 - 360, 428);
    ctx.lineTo(w / 2 + 360, 428);
    ctx.stroke();

    ctx.fillStyle = "#c4b5fd";
    ctx.font = '400 22px "Plus Jakarta Sans", sans-serif';
    ctx.fillText("Por acreditar satisfactoriamente los conocimientos y práctica en:", w / 2, 490);

    ctx.fillStyle = "#d8b4fe";
    ctx.font = '700 40px "Space Grotesk", sans-serif';
    this.wrapCenteredText(ctx, cert.title, w / 2, 560, 1180, 50);

    ctx.fillStyle = "#e9d5ff";
    ctx.font = '400 22px "Plus Jakarta Sans", sans-serif';
    this.wrapCenteredText(ctx, cert.description, w / 2, 680, 1120, 34);

    const skillsText = (cert.skills || []).join("   ·   ");
    ctx.fillStyle = "#a855f7";
    ctx.font = '600 18px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(skillsText, w / 2, 815);

    ctx.textAlign = "left";
    ctx.fillStyle = "#c084fc";
    ctx.font = '600 18px "Plus Jakarta Sans", sans-serif';
    ctx.fillText("Institución / Área", 160, 925);
    ctx.fillStyle = "#ffffff";
    ctx.font = '600 24px "Space Grotesk", sans-serif';
    ctx.fillText(cert.issuer, 160, 962);

    ctx.textAlign = "right";
    ctx.fillStyle = "#c084fc";
    ctx.font = '600 18px "Plus Jakarta Sans", sans-serif';
    ctx.fillText("Año de emisión", w - 160, 925);
    ctx.fillStyle = "#ffffff";
    ctx.font = '600 24px "Space Grotesk", sans-serif';
    ctx.fillText(cert.date, w - 160, 962);
  },

  wrapCenteredText(ctx, text, x, y, maxWidth, lineHeight) {
    const words = text.split(" ");
    let line = "";
    let currentY = y;
    for (let n = 0; n < words.length; n++) {
      const testLine = line + words[n] + " ";
      const metrics = ctx.measureText(testLine);
      if (metrics.width > maxWidth && n > 0) {
        ctx.fillText(line.trim(), x, currentY);
        line = words[n] + " ";
        currentY += lineHeight;
      } else {
        line = testLine;
      }
    }
    ctx.fillText(line.trim(), x, currentY);
  }
};
