/**
 * Sincroniza automáticamente nuevos archivos subidos a las carpetas públicas de Google Drive
 * (VIDEOS, 3D y CERTIFICADOS) hacia js/data.js sin sobrescribir los títulos existentes.
 */
import fs from "node:fs";
import path from "node:path";

const DATA_FILE = path.resolve("js/data.js");

const DRIVE_FOLDERS = {
  videos: "1RlHH66o06PVPhM5xaztd6R2_lyCKoLz-",
  models3D: "1gNyvpWBiDECChPR92CRpicR_HydovGIe",
  certificates: "1nnKMs8OFqISlv7xiUMc-r77W0doiuP3v"
};

function cleanTitleFromFilename(filename) {
  return filename
    .replace(/\.[^/.]+$/, "")
    .replace(/[_-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

async function listPublicDriveFolder(folderId) {
  const res = await fetch(`https://drive.google.com/drive/folders/${folderId}`, {
    headers: { "User-Agent": "Mozilla/5.0" }
  });
  if (!res.ok) throw new Error(`HTTP ${res.status} al leer carpeta ${folderId}`);
  const html = await res.text();

  const items = [];
  const seen = new Set();
  const regex = /data-id="([a-zA-Z0-9_-]{25,45})"[^>]*>.*?aria-label="([^"]+)"/gs;
  let match;
  while ((match = regex.exec(html)) !== null) {
    const id = match[1];
    const label = match[2];
    if (seen.has(id) || label === "Compartido" || label === "Shared") continue;
    seen.add(id);

    const filename = label
      .replace(/\s+(PDF|Image|Video|Audio|Document|Spreadsheet|Presentation)\s+(Shared|Compartido)$/i, "")
      .replace(/\s+(Shared|Compartido)$/i, "")
      .trim();

    items.push({ id, filename });
  }
  return items;
}

function insertBeforeArrayEnd(source, arrayKey, newEntriesStr) {
  const keyIdx = source.indexOf(`${arrayKey}: [`);
  if (keyIdx === -1) return source;

  let depth = 0;
  let inStr = false;
  let strChar = "";
  let endIdx = -1;

  for (let i = source.indexOf("[", keyIdx); i < source.length; i++) {
    const ch = source[i];
    const prev = source[i - 1];
    if (inStr) {
      if (ch === strChar && prev !== "\\") inStr = false;
      continue;
    }
    if (ch === '"' || ch === "'" || ch === "`") {
      inStr = true;
      strChar = ch;
      continue;
    }
    if (ch === "[") depth++;
    else if (ch === "]") {
      depth--;
      if (depth === 0) {
        endIdx = i;
        break;
      }
    }
  }

  if (endIdx === -1) return source;
  const before = source.slice(0, endIdx).replace(/\s*$/, "");
  const after = source.slice(endIdx);
  return `${before},\n${newEntriesStr}\n  ${after}`;
}

async function main() {
  let content = fs.readFileSync(DATA_FILE, "utf8");
  let addedCount = 0;

  // 1. Videos
  const driveVideos = await listPublicDriveFolder(DRIVE_FOLDERS.videos);
  const newVideos = driveVideos.filter((f) => !content.includes(f.id));
  if (newVideos.length > 0) {
    const entries = newVideos
      .map((f) => {
        const title = cleanTitleFromFilename(f.filename);
        return `    {\n      id: "video-drive-${f.id.slice(0, 8)}",\n      title: ${JSON.stringify(title)},\n      category: "Producción Audiovisual",\n      description: "Video sincronizado automáticamente desde Google Drive.",\n      orientation: "horizontal",\n      videoUrl: "https://drive.google.com/file/d/${f.id}/preview"\n    }`;
      })
      .join(",\n");
    content = insertBeforeArrayEnd(content, "videoGallery", entries);
    addedCount += newVideos.length;
  }

  // 2. 3D
  const drive3D = await listPublicDriveFolder(DRIVE_FOLDERS.models3D);
  const new3D = drive3D.filter((f) => !content.includes(f.id));
  if (new3D.length > 0) {
    const entries = new3D
      .map((f) => {
        const title = cleanTitleFromFilename(f.filename);
        return `    {\n      id: "3d-drive-${f.id.slice(0, 8)}",\n      title: ${JSON.stringify(title)},\n      category: "Diseño y Modelado 3D",\n      description: "Proyecto 3D sincronizado automáticamente desde Google Drive.",\n      orientation: "horizontal",\n      imageUrl: "",\n      videoUrl: "https://drive.google.com/file/d/${f.id}/preview",\n      iframeUrl: ""\n    }`;
      })
      .join(",\n");
    content = insertBeforeArrayEnd(content, "projects3D", entries);
    addedCount += new3D.length;
  }

  // 3. Certificados
  const driveCerts = await listPublicDriveFolder(DRIVE_FOLDERS.certificates);
  const newCerts = driveCerts.filter((f) => !content.includes(f.id));
  if (newCerts.length > 0) {
    const entries = newCerts
      .map((f) => {
        const title = cleanTitleFromFilename(f.filename);
        return `    {\n      id: "cert-drive-${f.id.slice(0, 8)}",\n      title: ${JSON.stringify(title)},\n      issuer: "Certificado en Google Drive",\n      date: "${new Date().getFullYear()}",\n      category: "Certificación",\n      description: "Certificado sincronizado automáticamente desde Google Drive.",\n      skills: ["Formación Continua"],\n      thumbUrl: "https://drive.google.com/thumbnail?id=${f.id}&sz=w800",\n      driveUrl: "https://drive.google.com/file/d/${f.id}/preview",\n      imageUrl: ""\n    }`;
      })
      .join(",\n");
    content = insertBeforeArrayEnd(content, "certificates", entries);
    addedCount += newCerts.length;
  }

  if (addedCount > 0) {
    fs.writeFileSync(DATA_FILE, content, "utf8");
    console.log(`Se agregaron ${addedCount} archivo(s) nuevo(s) desde Google Drive.`);
  } else {
    console.log("Todo está sincronizado. No hay archivos nuevos en Google Drive.");
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
