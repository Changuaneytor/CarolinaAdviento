const DB_NAME = "carolina-teamo-album";
const DB_VERSION = 1;
const STORE_NAME = "recuerdos";
const DESCRIPTION_DB_NAME = "carolina-teamo-descripciones";
const DESCRIPTION_STORE_NAME = "descripciones";

const gallery = document.querySelector("#gallery");
const emptyState = document.querySelector("#empty-state");
const itemCount = document.querySelector("#item-count");
const status = document.querySelector("#status");
const filesInput = document.querySelector("#files-input");
const folderInput = document.querySelector("#folder-input");
const objectUrls = new Set();

function openDatabase() {
  return new Promise((resolve, reject) => {
    if (!("indexedDB" in window)) {
      reject(new Error("Este navegador no permite guardar el álbum localmente."));
      return;
    }
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const database = request.result;
      if (!database.objectStoreNames.contains(STORE_NAME)) database.createObjectStore(STORE_NAME, { keyPath: "id" });
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error || new Error("No se pudo abrir el álbum."));
  });
}

function listMemories(database) {
  return new Promise((resolve, reject) => {
    const request = database.transaction(STORE_NAME, "readonly").objectStore(STORE_NAME).getAll();
    request.onsuccess = () => {
      const originals = (window.initialAlbumMedia || []).map((memory, index) => ({ ...memory, id: `original-${memory.name}`, createdAt: index, removable: false }));
      const addedByVisitor = request.result.map((memory) => ({ ...memory, removable: true }));
      resolve([...originals, ...addedByVisitor].sort((a, b) => a.createdAt - b.createdAt));
    };
    request.onerror = () => reject(request.error || new Error("No se pudieron leer los recuerdos."));
  });
}

function openDescriptionDatabase() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DESCRIPTION_DB_NAME, 1);
    request.onupgradeneeded = () => request.result.createObjectStore(DESCRIPTION_STORE_NAME, { keyPath: "itemId" });
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error || new Error("No se pudo abrir el espacio para las descripciones."));
  });
}

function listDescriptions(database) {
  return new Promise((resolve, reject) => {
    const request = database.transaction(DESCRIPTION_STORE_NAME, "readonly").objectStore(DESCRIPTION_STORE_NAME).getAll();
    request.onsuccess = () => resolve(new Map(request.result.map((entry) => [entry.itemId, entry.text])));
    request.onerror = () => reject(request.error || new Error("No se pudieron cargar las descripciones."));
  });
}

function saveDescription(database, itemId, value) {
  return new Promise((resolve, reject) => {
    const transaction = database.transaction(DESCRIPTION_STORE_NAME, "readwrite");
    transaction.objectStore(DESCRIPTION_STORE_NAME).put({ itemId, text: value });
    transaction.oncomplete = resolve;
    transaction.onerror = () => reject(transaction.error || new Error("No se pudo guardar la descripción."));
  });
}

function saveMemory(database, file) {
  return new Promise((resolve, reject) => {
    const transaction = database.transaction(STORE_NAME, "readwrite");
    transaction.objectStore(STORE_NAME).add({
      id: crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`,
      name: file.name,
      type: file.type,
      blob: file,
      createdAt: Date.now() + Math.random(),
      removable: true,
    });
    transaction.oncomplete = resolve;
    transaction.onerror = () => reject(transaction.error || new Error(`No se pudo guardar ${file.name}.`));
    transaction.onabort = () => reject(transaction.error || new Error(`No se pudo guardar ${file.name}.`));
  });
}

function deleteMemory(database, id) {
  return new Promise((resolve, reject) => {
    const transaction = database.transaction(STORE_NAME, "readwrite");
    transaction.objectStore(STORE_NAME).delete(id);
    transaction.oncomplete = resolve;
    transaction.onerror = () => reject(transaction.error || new Error("No se pudo quitar el recuerdo."));
  });
}

function openPhotoLightbox(photos, startIndex, descriptions, returnFocus) {
  let index = startIndex;
  let blobUrl = "";
  let touchStart = null;
  const overlay = document.createElement("div");
  overlay.className = "photo-lightbox";
  const dialog = document.createElement("section");
  dialog.className = "lightbox-dialog";
  dialog.setAttribute("role", "dialog");
  dialog.setAttribute("aria-modal", "true");
  dialog.setAttribute("aria-label", "Foto ampliada");
  dialog.tabIndex = -1;
  const close = document.createElement("button");
  close.className = "lightbox-close";
  close.type = "button";
  close.textContent = "×";
  close.setAttribute("aria-label", "Cerrar foto ampliada");
  const stage = document.createElement("div");
  stage.className = "lightbox-stage";
  const image = document.createElement("img");
  image.className = "lightbox-image";
  const previous = document.createElement("button");
  previous.className = "lightbox-nav lightbox-previous";
  previous.type = "button";
  previous.textContent = "←";
  previous.setAttribute("aria-label", "Foto anterior");
  const next = document.createElement("button");
  next.className = "lightbox-nav lightbox-next";
  next.type = "button";
  next.textContent = "→";
  next.setAttribute("aria-label", "Foto siguiente");
  const caption = document.createElement("p");
  caption.className = "lightbox-caption";

  function showPhoto(newIndex) {
    index = newIndex;
    const photo = photos[index];
    if (blobUrl) {
      URL.revokeObjectURL(blobUrl);
      objectUrls.delete(blobUrl);
    }
    blobUrl = photo.blob ? URL.createObjectURL(photo.blob) : "";
    if (blobUrl) objectUrls.add(blobUrl);
    image.src = blobUrl || photo.src;
    image.alt = descriptions.get(photo.id) || "Recuerdo sin título";
    caption.textContent = descriptions.get(photo.id) || "";
    caption.classList.toggle("hidden", !caption.textContent);
    previous.disabled = index === 0;
    next.disabled = index === photos.length - 1;
  }

  function closeLightbox() {
    if (blobUrl) {
      URL.revokeObjectURL(blobUrl);
      objectUrls.delete(blobUrl);
    }
    overlay.remove();
    document.body.classList.remove("lightbox-open");
    document.removeEventListener("keydown", onKeyDown);
    returnFocus.focus();
  }

  function onKeyDown(event) {
    if (event.key === "Escape") closeLightbox();
    else if (event.key === "ArrowLeft" && index > 0) showPhoto(index - 1);
    else if (event.key === "ArrowRight" && index < photos.length - 1) showPhoto(index + 1);
    else if (event.key === "Tab") {
      const buttons = [...dialog.querySelectorAll("button:not(:disabled)")];
      const first = buttons[0];
      const last = buttons[buttons.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  }

  close.addEventListener("click", closeLightbox);
  previous.addEventListener("click", () => { if (index > 0) showPhoto(index - 1); });
  next.addEventListener("click", () => { if (index < photos.length - 1) showPhoto(index + 1); });
  image.addEventListener("pointerdown", (event) => { touchStart = event.pointerType === "touch" ? event.clientX : null; });
  image.addEventListener("pointerup", (event) => {
    if (touchStart === null) return;
    const delta = event.clientX - touchStart;
    touchStart = null;
    if (Math.abs(delta) < 45) return;
    if (delta < 0 && index < photos.length - 1) showPhoto(index + 1);
    if (delta > 0 && index > 0) showPhoto(index - 1);
  });
  image.addEventListener("pointercancel", () => { touchStart = null; });
  overlay.addEventListener("click", (event) => { if (event.target === overlay) closeLightbox(); });
  stage.append(image, previous, next);
  dialog.append(close, stage, caption);
  overlay.append(dialog);
  document.body.append(overlay);
  document.body.classList.add("lightbox-open");
  showPhoto(index);
  document.addEventListener("keydown", onKeyDown);
  close.focus();
}

function renderMemories(memories, descriptions) {
  for (const url of objectUrls) URL.revokeObjectURL(url);
  objectUrls.clear();
  gallery.replaceChildren();
  emptyState.classList.toggle("hidden", memories.length > 0);
  itemCount.textContent = `${memories.length} ${memories.length === 1 ? "recuerdo" : "recuerdos"}`;
  const photos = memories.filter((memory) => memory.type.startsWith("image/"));

  for (const memory of memories) {
    const card = document.createElement("article");
    card.className = "memory-card";
    const media = document.createElement(memory.type.startsWith("video/") ? "video" : "img");
    const url = memory.blob ? URL.createObjectURL(memory.blob) : memory.src;
    if (memory.blob) objectUrls.add(url);
    media.className = "memory-media";
    media.src = url;
    if (media instanceof HTMLVideoElement) {
      media.controls = true;
      media.preload = "metadata";
      media.setAttribute("aria-label", descriptions.get(memory.id) || "Video sin título");
    } else {
      media.alt = descriptions.get(memory.id) || "Recuerdo sin título";
      media.loading = "lazy";
    }

    const meta = document.createElement("div");
    meta.className = "memory-meta";
    if (memory.removable) {
      const remove = document.createElement("button");
      remove.className = "remove-memory";
      remove.type = "button";
      remove.textContent = "Quitar";
      remove.setAttribute("aria-label", `Quitar ${memory.name} del álbum`);
      remove.addEventListener("click", async () => {
        try {
          await deleteMemory(database, memory.id);
          status.textContent = "Recuerdo quitado del álbum.";
          renderMemories(await listMemories(database), await listDescriptions(descriptionDatabase));
        } catch (error) {
          status.textContent = error.message;
        }
      });
      meta.append(remove);
    }
    const title = document.createElement("p");
    title.className = "memory-caption-title";
    title.textContent = descriptions.get(memory.id) || "";
    title.classList.toggle("hidden", !title.textContent);
    const caption = document.createElement("label");
    caption.className = "caption-field";
    const captionLabel = document.createElement("span");
    captionLabel.textContent = "Título o descripción";
    const captionInput = document.createElement("textarea");
    captionInput.rows = 2;
    captionInput.maxLength = 240;
    captionInput.placeholder = "Añádeme un nombre, soy un recuerdo.";
    captionInput.value = descriptions.get(memory.id) || "";
    captionInput.addEventListener("input", () => {
      title.textContent = captionInput.value.trim();
      title.classList.toggle("hidden", !title.textContent);
      if (media instanceof HTMLImageElement) media.alt = title.textContent || "Recuerdo sin título";
      else media.setAttribute("aria-label", title.textContent || "Video sin título");
      const photoTrigger = card.querySelector(".memory-photo-trigger");
      if (photoTrigger) photoTrigger.setAttribute("aria-label", `Ampliar foto${title.textContent ? `: ${title.textContent}` : " sin título"}`);
    });
    captionInput.addEventListener("change", async () => {
      try {
        await saveDescription(database, memory.id, captionInput.value.trim());
        status.textContent = "Descripción guardada.";
      } catch (error) {
        status.textContent = error.message;
      }
    });
    caption.append(captionLabel, captionInput);
    if (media instanceof HTMLImageElement) {
      const photoTrigger = document.createElement("button");
      photoTrigger.className = "memory-photo-trigger";
      photoTrigger.type = "button";
      photoTrigger.setAttribute("aria-label", `Ampliar foto${descriptions.get(memory.id) ? `: ${descriptions.get(memory.id)}` : " sin título"}`);
      photoTrigger.append(media);
      const photoIndex = photos.findIndex((photo) => photo.id === memory.id);
      photoTrigger.addEventListener("click", () => openPhotoLightbox(photos, photoIndex, descriptions, photoTrigger));
      if (meta.hasChildNodes()) card.append(photoTrigger, meta, title, caption);
      else card.append(photoTrigger, title, caption);
    } else if (meta.hasChildNodes()) card.append(media, meta, title, caption);
    else card.append(media, title, caption);
    gallery.append(card);
  }
}

async function importFiles(database, fileList) {
  const files = [...fileList].filter((file) => file.type.startsWith("image/") || file.type.startsWith("video/"));
  if (!files.length) {
    status.textContent = "No encontré fotos ni videos en esa selección.";
    return;
  }
  let added = 0;
  let skipped = 0;
  const existingNames = new Set((await listMemories(database)).map((memory) => memory.name));
  for (const file of files) {
    if (existingNames.has(file.name)) {
      skipped += 1;
      continue;
    }
    try {
      await saveMemory(database, file);
      added += 1;
      existingNames.add(file.name);
    } catch (error) {
      status.textContent = `No pude guardar ${file.name}. Puede que el navegador se haya quedado sin espacio.`;
    }
  }
  if (added || skipped) status.textContent = `${added ? `Añadí ${added} ${added === 1 ? "recuerdo" : "recuerdos"}.` : ""}${skipped ? ` Omití ${skipped} que ya estaban en el álbum.` : ""}`.trim();
  renderMemories(await listMemories(database), await listDescriptions(descriptionDatabase));
}

document.querySelector("#choose-files").addEventListener("click", () => filesInput.click());
document.querySelector("#choose-folder").addEventListener("click", () => folderInput.click());

let database;
let descriptionDatabase;
Promise.all([openDatabase(), openDescriptionDatabase()]).then(async ([openedDatabase, openedDescriptionDatabase]) => {
  database = openedDatabase;
  descriptionDatabase = openedDescriptionDatabase;
  renderMemories(await listMemories(database), await listDescriptions(descriptionDatabase));
}).catch((error) => {
  status.textContent = `${error.message} Ábrelo con una versión actualizada de Chrome o Edge.`;
  document.querySelector("#choose-files").disabled = true;
  document.querySelector("#choose-folder").disabled = true;
});

filesInput.addEventListener("change", async () => {
  if (database) await importFiles(database, filesInput.files);
  filesInput.value = "";
});
folderInput.addEventListener("change", async () => {
  if (database) await importFiles(database, folderInput.files);
  folderInput.value = "";
});

window.addEventListener("pagehide", () => {
  for (const url of objectUrls) URL.revokeObjectURL(url);
});
