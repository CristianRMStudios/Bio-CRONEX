/*
 * CONFIGURACIÓN
 * Cambia solo estos valores para personalizar enlaces y vídeos.
 * Si un valor queda vacío, se conserva el enlace o vídeo actual del HTML.
 */
const CONFIG = {
  profilePhotoUrl: "assets/Photos/photo.jpeg",
  // Vídeo de ejemplo: se reproduce en bucle dentro de Presentación.
  // Vídeo de referencia local. Se ajusta dentro del cuadro de Presentación.
  bannerVideoUrl: "assets/Videos/Banner-Video.mp4",
  // Referencia H264 compatible si el navegador no puede leer el MP4 local.
  bannerFallbackUrl: "",

  // Imagen alternativa: solo aparece si bannerVideoUrl queda vacío.
  presentationImageUrl: "assets/Photos/photo.jpeg",
  spotifyBackgroundUrl: "assets/Photos/photo.jpeg",
  youtubeVideoUrl: "https://youtu.be/Cek2Sn6zJZ0?si=bloT3EGhqYrc9PXU",
  spotifyArtistUrl: "",

  /*
   * Lanzamientos:
   * coverUrl = URL de la portada
   * link = enlace Spotify/YouTube/album
   * title/subtitle = texto de la tarjeta
   */
  releases: [
    { title: "Próximo lanzamiento", subtitle: "Álbum por confirmar", coverUrl: "", link: "", platform: "spotify" },
    {
      title: "Suerte Con Él",
      subtitle: "2026 · Single · CRONEX",
      coverUrl: "assets/cover/Cover-1.png",
      link: "https://open.spotify.com/album/2tyIkOSvIFiDKXH8pfPHnC?si=N9L3w3jWSHS8HIwb1SzKsw",
      platform: "spotify"
    },
    {
      title: "No Vuelvas Jamás",
      subtitle: "2026 · Single · CRONEX",
      coverUrl: "assets/cover/Cover-2.png",
      link: "https://open.spotify.com/album/2fF5rvdE73EOcw2e2Dl0Wv?si=p7rSvmoHQ4-IPvQcPnX2qA",
      platform: "spotify"
    },
    {
      title: "Mi Realidad",
      subtitle: "2027 · EP · CRONEX",
      coverUrl: "assets/cover/Cover-3.png",
      link: "",
      platform: "youtube"
    },
    {
      title: "Mientras Dormía (Deluxe)",
      subtitle: "2027 · Album · CRONEX",
      coverUrl: "assets/cover/Cover-4.png",
      link: "",
      platform: "youtube"
    },
    {
      title: "Una Corona (Deluxe)",
      subtitle: "2027 · Album · CRONEX",
      coverUrl: "assets/cover/Cover-5.png",
      link: "",
      platform: "spotify"
    },
    {
      title: "El Legado de Ayer (Deluxe)",
      subtitle: "2027 · Album · CRONEX",
      coverUrl: "assets/cover/Cover-6.png",
      link: "",
      platform: "spotify"
    },
     {
      title: "Mi Único Ahnelo (Deluxe)",
      subtitle: "2027 · Album · CRONEX",
      coverUrl: "assets/cover/Cover-7.png",
      link: "",
      platform: "spotify"
    },
    {
      title: "Frecuencia Viva",
      subtitle: "2027 · EP · CRONEX",
      coverUrl: "assets/cover/Cover-8.jpeg",
      link: "",
      platform: "spotify"
    },
    {
      title: "Kilometros y Madrugadas",
      subtitle: "2027 · Album · CRONEX",
      coverUrl: "assets/cover/Cover-9.jpeg",
      link: "",
      platform: "spotify"
    },
    {
      title: "Sombras En El Barrio",
      subtitle: "2026 · EP · MX IDAVEX",
      coverUrl: "assets/cover/Cover-10.png",
      link: "https://open.spotify.com/intl-es/album/2kYwCtUL4mGvEWG6gPAMaT?si=4HsJQdw-Rveui-OTyr5AMw",
      platform: "spotify"
    },
    {
      title: "Frecuencia Viva",
      subtitle: "2027 · Album · CONEXIÓN MUSIC",
      coverUrl: "assets/cover/Cover-11.jpeg",
      link: "",
      platform: "spotify"
    },
    {
      title: "Music Mexíco",
      subtitle: "2027 · EP · Conexión Studio",
      coverUrl: "assets/cover/Cover-EP1.jpeg",
      link: "https://youtube.com/playlist?list=PLZyiGRxOAfNU&si=UGhHpMUYo0RyyiAj",
      platform: "youtube"
    },
    {
      title: "Music Latam",
      subtitle: "2027 · EP · Conexión Studio",
      coverUrl: "assets/cover/Cover-EP2.jpeg",
      link: "https://youtube.com/playlist?list=PLNI4HE-Jompg&si=OrsxfExUDoEP4jJo",
      platform: "youtube"
    },
    {
      title: "",
      subtitle: "",
      coverUrl: "",
      link: "",
      platform: ""
    },
    {
      title: "",
      subtitle: "",
      coverUrl: "",
      link: "",
      platform: ""
    },
    {
      title: "",
      subtitle: "",
      coverUrl: "",
      link: "",
      platform: ""
    },
    {
      title: "",
      subtitle: "",
      coverUrl: "",
      link: "",
      platform: ""
    },
    {
      title: "",
      subtitle: "",
      coverUrl: "",
      link: "",
      platform: ""
    }
  ],

  social: {
    youtube: "https://www.youtube.com/@CRONEXRM",
    instagram: "https://www.instagram.com/cronexrm",
    facebook: "https://www.facebook.com/CRONEXRM",
    tiktok: "https://www.tiktok.com/@cronexmusic",
    x: "https://x.com/SoyCristianRMx"
  }
};

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* =========================
   LETRAS EN BURBUJA
   ========================= */
function makeBubbleLetters(element, startIndex = 0) {
  if (!element || element.dataset.bubbles === "true") return;
  element.dataset.bubbles = "true";

  let index = startIndex;
  const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
  const textNodes = [];

  while (walker.nextNode()) textNodes.push(walker.currentNode);

  textNodes.forEach(node => {
    const fragment = document.createDocumentFragment();
    [...node.nodeValue].forEach(char => {
      const span = document.createElement("span");
      span.className = char === " " ? "bubble-space" : "bubble-letter";
      span.style.setProperty("--i", index++);
      span.textContent = char === " " ? "\u00a0" : char;
      fragment.appendChild(span);
    });
    node.replaceWith(fragment);
  });
}

document.querySelectorAll(".hero h1,.section h2,.banner-content h3,.spotify-box h3")
  .forEach((element, group) => makeBubbleLetters(element, group * 12));

document.querySelectorAll(".reveal").forEach((section, index) => {
  section.style.setProperty("--section-delay", `${index * .12}s`);
});

document.querySelectorAll(".reveal-item").forEach((item, index) => {
  item.style.setProperty("--item-delay", `${(index % 6) * .08}s`);
});

/* =========================
   MENÚ MÓVIL
   ========================= */
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("navlinks");

menuBtn.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(open));
  menuBtn.textContent = open ? "✕" : "☰";
});

nav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
    menuBtn.textContent = "☰";
  });
});

/* =========================
   VÍDEOS
   ========================= */
const profilePhoto = document.getElementById("profilePhoto");
const bannerVideo = document.getElementById("bannerVideo");
const banner = document.getElementById("banner");
const bannerToggle = document.getElementById("bannerToggle");
const bannerImage = document.getElementById("bannerImage");

function playVideo(video) {
  if (!video || reduceMotion || document.hidden) return;
  video.play().catch(() => {});
}

function pauseVideo(video) {
  if (video) video.pause();
}

function setProfilePhoto(source) {
  profilePhoto.src = source;
}

if (CONFIG.profilePhotoUrl) setProfilePhoto(CONFIG.profilePhotoUrl);

function setBannerVideo(url) {
  if (!url || !bannerVideo || !banner) return;
  bannerVideo.src = url;
  bannerVideo.preload = "metadata";
  banner.classList.add("has-video");
  playVideo(bannerVideo);

  const useFallback = () => {
    if (
      CONFIG.bannerFallbackUrl &&
      bannerVideo.src !== CONFIG.bannerFallbackUrl
    ) {
      bannerVideo.src = CONFIG.bannerFallbackUrl;
      bannerVideo.load();
      playVideo(bannerVideo);
    }
  };

  bannerVideo.onerror = useFallback;

  // Algunos navegadores cancelan MP4 local sin emitir error.
  // Después de 2 segundos, usa la referencia H264 compatible.
  const fallbackTimer = window.setTimeout(() => {
    if (!bannerVideo.currentSrc || bannerVideo.readyState < 1) useFallback();
  }, 2000);

  bannerVideo.addEventListener("loadedmetadata", () => {
    window.clearTimeout(fallbackTimer);
  }, { once: true });
}

if (CONFIG.bannerVideoUrl) setBannerVideo(CONFIG.bannerVideoUrl);

bannerToggle.addEventListener("click", () => {
  if (bannerVideo.paused) {
    bannerVideo.play().then(() => {
      bannerToggle.textContent = "Ⅱ";
      bannerToggle.setAttribute("aria-label", "Pausar vídeo");
      bannerToggle.title = "Pausar vídeo";
    }).catch(() => {});
  } else {
    bannerVideo.pause();
    bannerToggle.textContent = "▶";
    bannerToggle.setAttribute("aria-label", "Reanudar vídeo");
    bannerToggle.title = "Reanudar vídeo";
  }
});

if (!CONFIG.bannerVideoUrl && CONFIG.presentationImageUrl && bannerImage) {
  bannerImage.style.backgroundImage = `url("${CONFIG.presentationImageUrl}")`;
  bannerImage.classList.add("has-image");
}

const spotifyBox = document.querySelector(".spotify-box");
if (CONFIG.spotifyBackgroundUrl && spotifyBox) {
  const spotifyBackground = new URL(
    CONFIG.spotifyBackgroundUrl,
    document.baseURI
  ).href;
  spotifyBox.style.setProperty(
    "--spotify-background",
    `url("${spotifyBackground}")`
  );
}

function watchVisibility(element, video) {
  if (!element || !video || !("IntersectionObserver" in window)) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) playVideo(video);
      else pauseVideo(video);
    });
  }, { threshold: 0.15 });

  observer.observe(element);
}

watchVisibility(banner, bannerVideo);

document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    pauseVideo(bannerVideo);
  } else {
    playVideo(bannerVideo);
  }
});

/* =========================
   YOUTUBE
   ========================= */
function getYouTubeId(value) {
  if (!value) return "";

  try {
    const url = new URL(value);

    if (url.hostname.includes("youtu.be")) {
      return url.pathname.split("/").filter(Boolean)[0] || "";
    }

    if (url.pathname === "/watch") {
      return url.searchParams.get("v") || "";
    }

    const parts = url.pathname.split("/").filter(Boolean);
    const marker = parts.findIndex(part =>
      ["embed", "shorts", "live"].includes(part)
    );

    return marker >= 0 ? (parts[marker + 1] || "") : "";
  } catch {
    return "";
  }
}

async function createYouTubePreview() {
  const frame = document.getElementById("youtubePreview");
  const id = getYouTubeId(CONFIG.youtubeVideoUrl);
  if (!frame || !id) return;

  const iframe = document.createElement("iframe");
  iframe.src =
    `https://www.youtube.com/embed/${encodeURIComponent(id)}` +
    `?autoplay=1&mute=1&playsinline=1&loop=1&playlist=${encodeURIComponent(id)}` +
    "&controls=1&rel=0&modestbranding=1";
  iframe.title = "Vista previa automática de YouTube";
  iframe.allow =
    "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; " +
    "picture-in-picture; web-share";
  iframe.allowFullscreen = true;
  iframe.loading = "lazy";
  iframe.referrerPolicy = "strict-origin-when-cross-origin";

  frame.replaceChildren(iframe);

  const title = document.getElementById("youtubeTitle");
  const subtitle = document.getElementById("youtubeSubtitle");

  try {
    const response = await fetch(
      `https://www.youtube.com/oembed?url=${encodeURIComponent(CONFIG.youtubeVideoUrl)}&format=json`
    );
    if (!response.ok) throw new Error("YouTube title unavailable");
    const data = await response.json();
    if (data.title && title) title.textContent = data.title;
    if (data.author_name && subtitle) {
      subtitle.textContent = `${data.author_name} · Vista previa automática`;
    }
  } catch {
    if (title) title.textContent = "Vídeo destacado";
    if (subtitle) subtitle.textContent = "Vista previa automática · YouTube";
  }
}

createYouTubePreview();

/* =========================
   LANZAMIENTOS
   ========================= */
document.querySelectorAll("[data-release]").forEach(card => {
  const index = Number(card.dataset.release);
  const release = CONFIG.releases[index];
  if (!release) return;

  const title = card.querySelector("h3");
  const subtitle = card.querySelector(".track-info p");
  const cover = card.querySelector(".cover");
  const button = card.querySelector("[data-link]");

  if (release.title && title) title.textContent = release.title;
  if (release.subtitle && subtitle) subtitle.textContent = release.subtitle;

  if (release.coverUrl && cover) {
    cover.querySelector(".cover-image")?.remove();
    const image = document.createElement("img");
    image.className = "cover-image";
    image.src = release.coverUrl;
    image.alt = release.title || "Portada del lanzamiento";
    image.loading = "lazy";
    cover.prepend(image);
    cover.style.backgroundImage = "none";
  }

  if (release.link && button) button.dataset.link = release.link;

  if (button) {
    button.classList.remove("spotify", "youtube", "disabled");
    button.disabled = !release.link;
    button.setAttribute("aria-label", release.link ? "Abrir enlace" : "Enlace no añadido");

    if (release.link) {
      button.classList.add(release.platform === "youtube" ? "youtube" : "spotify");
    } else {
      button.classList.add("disabled");
    }
  }
});

/* =========================
   ENLACES CONFIGURABLES
   ========================= */
if (CONFIG.spotifyArtistUrl) {
  document.querySelectorAll('a[href*="open.spotify.com"]').forEach(link => {
    link.href = CONFIG.spotifyArtistUrl;
  });
}

Object.entries(CONFIG.social).forEach(([name, url]) => {
  if (!url) return;
  const link = document.querySelector(`[data-social="${name}"]`);
  if (link) link.href = url;
});

document.querySelectorAll("[data-link]").forEach(button => {
  button.addEventListener("click", () => {
    const url = button.dataset.link;
    if (url.startsWith("#")) location.href = url;
    else window.open(url, "_blank", "noopener");
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

/* =========================
   NAVEGACIÓN ACTIVA
   ========================= */
const sections = [...document.querySelectorAll("main section[id]")];
const navItems = [...nav.querySelectorAll("a")];

if ("IntersectionObserver" in window) {
  const spy = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      navItems.forEach(link => {
        link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id);
      });
    });
  }, { rootMargin: "-35% 0px -55% 0px" });

  sections.forEach(section => spy.observe(section));
}

/* =========================
   APARICIÓN AL ENTRAR
   ========================= */
const revealTargets = document.querySelectorAll(".reveal,.reveal-item");

if ("IntersectionObserver" in window && !reduceMotion) {
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        entry.target.classList.remove("is-hidden");
      } else if (entry.target.classList.contains("is-visible")) {
        entry.target.classList.remove("is-visible");
        entry.target.classList.add("is-hidden");
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: "0px 0px -5% 0px"
  });

  revealTargets.forEach(element => revealObserver.observe(element));
} else {
  revealTargets.forEach(element => element.classList.add("is-visible"));
}

/* =========================
   INCLINACIÓN 3D CON RATÓN
   ========================= */
const finePointer = window.matchMedia("(hover:hover) and (pointer:fine)").matches;

if (finePointer && !reduceMotion) {
  document.querySelectorAll(".tilt-card").forEach(card => {
    card.addEventListener("pointermove", event => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - .5;
      const y = (event.clientY - rect.top) / rect.height - .5;

      card.style.transform =
        `perspective(900px) rotateX(${-y * 2.8}deg)` +
        ` rotateY(${x * 3.2}deg) translateY(-3px)`;
    });

    card.addEventListener("pointerleave", () => {
      card.style.transform = "";
    });
  });
}

/* =========================
   SONIDO DE CLIC
   ========================= */
let clickSoundEnabled = true;
let audioContext = null;
const soundBtn = document.getElementById("soundBtn");

function playClickSound() {
  if (!clickSoundEnabled) return;

  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    audioContext = audioContext || new AudioCtx();
    if (audioContext.state === "suspended") audioContext.resume();

    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();

    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(620, audioContext.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(
      410,
      audioContext.currentTime + 0.045
    );
    gain.gain.setValueAtTime(0.0001, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(
      0.035,
      audioContext.currentTime + 0.008
    );
    gain.gain.exponentialRampToValueAtTime(
      0.0001,
      audioContext.currentTime + 0.075
    );

    oscillator.connect(gain);
    gain.connect(audioContext.destination);
    oscillator.start();
    oscillator.stop(audioContext.currentTime + 0.08);
  } catch {
    // El sitio continúa aunque el navegador no permita audio.
  }
}

soundBtn.addEventListener("click", () => {
  clickSoundEnabled = !clickSoundEnabled;
  soundBtn.setAttribute("aria-pressed", String(clickSoundEnabled));
  soundBtn.textContent = clickSoundEnabled ? "♫" : "♪";
  soundBtn.title = clickSoundEnabled ? "Sonido activado" : "Sonido desactivado";
  if (clickSoundEnabled) playClickSound();
});

document.addEventListener("click", event => {
  if (
    event.target.closest("a,button") &&
    !event.target.closest("#soundBtn")
  ) {
    playClickSound();
  }
});
