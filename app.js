const surprises = [
  { title: "Una carta para ti", paragraphs: [
    "Carolina, mi amor hermoso:",
    "Quise regalarte este calendario de Adviento. Me dolía no poder regalarte todos los que quieres, pero tampoco quería dejarte sin una sorpresita de mi corazón cada día.",
    "La verdad, me tomó más tiempo del que quería. Sin Claude no habría sabido cómo hacerlo, pero ya está listo: preparé cada día con todo mi amor, en cajitas virtuales con la forma de este corazón que late por ti.",
    "Y tranquila: no todo será virtual; varias sorpresas serán en persona. Esta es la introducción al calendario. Espero que ames estas sorpresas tanto como yo te amo a ti, mi cielo."
  ], signoff: "Con amor,\nSergio" },
  { title: "Nuestro álbum de fotos", paragraphs: [
    "Hoy toca volver a esos momentos que guardamos en fotos. Cada imagen tiene una historia y me encanta que tantas de mis favoritas sean contigo.",
    "Ponle nombre a cada foto y a cada recuerdito que tenemos los dos."
  ], album: true },
  { title: "Tu chocolate favorito", message: "Quiero invitarte a algo rico, pero esta vez tú eliges: ¿se te antoja más un chocolate Dubai o un Jet?", choices: ["Dubai", "Jet"] },
  { title: "Una canción para ti", message: "Te dedico esta canción, me recuerda a ti.", videoId: "jOL3mQWrOYs", videoUrl: "https://www.youtube.com/watch?v=jOL3mQWrOYs" },
  { title: "Cupón para una noche de pelis", message: "Puedes escoger cuándo quieres nuestra noche de pelis, la película que quieras y el lugar: el cine o la casa. Y, si los dos queremos, con final feliz y en la pose que tú quieras.", coupon: { title: "Noche de pelis", validity: "Canjeable cuando tú quieras" } },
  { title: "Bono para escoger tu perfume", message: "Este bono es para ir a escoger el perfume que quieras. Quiero acompañarte a probar opciones y que elijas el que más te guste. Te lo regalo con todo mi amor.", coupon: { title: "Escoger tu perfume", validity: "Canjeable para elegirlo juntos" } },
  { title: "Un audio para ti", message: "Te grabé este mensaje con todo mi amor.", audio: "./audio/dia-7.ogg", audioType: "audio/ogg" },
  { title: "Una salida a ver las lucecitas", message: "Hoy quiero invitarte a salir a caminar juntos y disfrutar las lucecitas de Navidad. ♥" },
  { title: "Una carta escrita a mano", message: "Tu carta ya está lista. Canjea este bono y te la llevo en persona, con todo mi cariño. ♥", coupon: { title: "Carta escrita a mano", validity: "Canjeable para recibirla en persona" } },
  { title: "Bono para jugar bádminton o el deporte que tú elijas", message: "Canjea este bono para ir a jugar bádminton o cualquier otro deporte que te guste. Tú eliges cuál; yo feliz de acompañarte. ♥", coupon: { title: "Tu deporte favorito", validity: "Canjeable por una salida deportiva juntos" } },
  { title: "Bono para comprar un corrector nuevo", message: "Canjea este bono para que vayamos a comprar un corrector nuevo. Tú eliges el que más te guste. ♥", coupon: { title: "Un corrector nuevo", validity: "Canjeable para elegir el tuyo" } },
  { title: "Preparemos un pavé de leche Klim juntos", message: "Hoy quiero que preparemos juntos un pavé de leche Klim. Busquemos los ingredientes, armemos el postre y disfrutemos algo rico hecho por nosotros. ♥" },
  { title: "Bono para ir al Motel Venus", message: "Canjea este bono para ir juntos al Motel Venus. Elige cuándo te gustaría y coordinamos nuestro plan; quiero que sea una experiencia especial para los dos. ♥", coupon: { title: "Una salida al Motel Venus", validity: "Canjeable cuando quieras, coordinándolo juntos" } },
  { title: "Bono para ir a tomar granizado juntos", message: "Canjea este bono para ir a tomar un granizado, solo los dos. Tú eliges cuándo y de qué sabor; quiero compartir ese ratito contigo. ♥", coupon: { title: "Un granizado para los dos", validity: "Canjeable cuando quieras" } },
  { title: "Bono para un día de tu plan favorito", message: "Canjea este bono para pasar un día completo haciendo el plan que tú quieras, como tú quieras. Tú eliges qué hacemos y yo feliz de compartirlo contigo. ♥", coupon: { title: "Un día para ti", validity: "Canjeable cuando quieras, coordinándolo juntos" } },
  { title: "Bono para ir a un spa", message: "Canjea este bono para ir juntos a un spa y regalarnos un día de descanso y apapachos. Tú eliges cuándo; yo me encargo de acompañarte. ♥", coupon: { title: "Una salida al spa", validity: "Canjeable cuando quieras, coordinándolo juntos" } },
  { title: "Un plan sin complicaciones", message: "Invita a alguien a compartir algo sencillo contigo: una charla, un paseo o una merienda. No hace falta más para hacer un buen recuerdo." },
  { title: "Cena romántica", message: "Hoy la sorpresa es para compartir: nos espera una cena romántica, preparada con mucho cariño. Reserva esta noche para nosotros; quiero que sea un recuerdo muy especial." },
  { title: "Un deseo para alguien más", message: "Piensa en algo bonito que quieras para una persona que quieres. Si puedes, díselo hoy; los deseos también son regalos." },
  { title: "Descanso merecido", message: "Baja un poquito el ritmo. No necesitas tener todo listo para merecer descansar y disfrutar lo que ya está aquí." },
  { title: "Una tradición nueva", message: "Elige una tradición pequeñita para repetir cada año: una foto, una receta, un paseo o una canción. Esta puede ser la primera vez." },
  { title: "La mesa se llena de historias", message: "Cuando compartas algo rico, pregunta por un recuerdo feliz. Las mejores sobremesas siempre guardan una historia más." },
  { title: "Mañana ya es Nochebuena", message: "La espera casi termina. Deja preparado algo que te haga ilusión para mañana y acuérdate: no tiene que salir perfecto para ser especial." },
  { title: "Feliz Navidad", message: "Llegaste al día 24. Ojalá esta Navidad te encuentre rodeada de cariño, momentos tranquilos y motivos para sonreír. Lo mejor de estos días es compartirlos contigo." },
];

const grid = document.querySelector("#calendar-grid");
const yearLabel = document.querySelector("#calendar-year");
const calendarNote = document.querySelector("#calendar-note");
const params = new URLSearchParams(window.location.search);
const requestedDay = Number(params.get("dia"));
const validRequestedDay = Number.isInteger(requestedDay) && requestedDay >= 1 && requestedDay <= 24;
const now = new Date();
const isDecember = now.getMonth() === 11;
const unlockedThrough = now.getMonth() < 11 ? 0 : now.getMonth() > 11 ? 24 : Math.min(now.getDate(), 24);

yearLabel.textContent = String(now.getFullYear());

function dayUrl(day) {
  return `?dia=${day}`;
}

function createDoor(day) {
  const isOpen = day <= unlockedThrough;
  const door = document.createElement(isOpen ? "a" : "div");
  const tone = ((day - 1) % 6) + 1;
  door.className = `door door-tone-${tone}${isOpen ? "" : " door-locked"}`;
  if (isOpen) {
    door.href = dayUrl(day);
    door.setAttribute("aria-label", `Abrir sorpresa del ${day} de diciembre`);
    door.innerHTML = `<span class="door-bow" aria-hidden="true"><i></i></span><span class="door-number">${String(day).padStart(2, "0")}</span><span class="door-label">DESCUBRIR</span>`;
  } else {
    door.setAttribute("aria-label", `Día ${day}, se abre el ${day} de diciembre`);
    door.setAttribute("aria-disabled", "true");
    door.innerHTML = `<span class="door-bow" aria-hidden="true"><i></i></span><span class="door-number">${String(day).padStart(2, "0")}</span><span class="door-label">PRONTO</span>`;
  }
  return door;
}

for (let day = 1; day <= 24; day += 1) grid.append(createDoor(day));

if (!isDecember) {
  calendarNote.textContent = "Las puertas de diciembre se abrirán cuando empiece el mes.";
} else if (unlockedThrough === 24) {
  calendarNote.textContent = "¡Todas las puertas están abiertas! Feliz Navidad.";
} else {
  calendarNote.textContent = `Hoy puedes abrir hasta el día ${unlockedThrough}. Mañana habrá una nueva sorpresa.`;
}

function createDayView(day) {
  const isOpen = day <= unlockedThrough;
  const overlay = document.createElement("div");
  overlay.className = "day-overlay";
  overlay.setAttribute("role", "presentation");
  const card = document.createElement("section");
  card.className = `day-card${isOpen ? "" : " locked-card"}`;
  card.setAttribute("role", "dialog");
  card.setAttribute("aria-modal", "true");
  card.setAttribute("aria-labelledby", "day-title");

  if (isOpen) {
    const surprise = surprises[day - 1];
    const previous = day > 1 ? `<a class="day-nav-link" href="${dayUrl(day - 1)}" aria-label="Día anterior">← Anterior</a>` : `<span class="day-nav-link" aria-disabled="true">← Anterior</span>`;
    const next = day < unlockedThrough ? `<a class="day-nav-link" href="${dayUrl(day + 1)}" aria-label="Día siguiente">Siguiente →</a>` : `<span class="day-nav-link" aria-disabled="true">Siguiente →</span>`;
    const messageMarkup = surprise.paragraphs ? surprise.paragraphs.map((paragraph) => `<p class="day-message">${paragraph}</p>`).join("") : `<p class="day-message">${surprise.message}</p>`;
    const signoffMarkup = surprise.signoff ? `<p class="day-signoff">${surprise.signoff.replace("\n", "<br>")}</p>` : "";
    const albumMarkup = surprise.album ? '<a class="video-link album-link" href="./album.html" target="_blank" rel="noopener noreferrer">Abrir nuestro álbum <span aria-hidden="true">↗</span></a>' : "";
    const couponMarkup = surprise.coupon ? `<div class="coupon-ticket" aria-label="Cupón canjeable: ${surprise.coupon.title}"><span class="coupon-kicker">UN CUPÓN ESPECIAL PARA TI</span><strong>${surprise.coupon.title}</strong><span class="coupon-validity">${surprise.coupon.validity} <span aria-hidden="true">♥</span></span></div>` : "";
    const choiceMarkup = surprise.choices ? `<div class="chocolate-choice"><p>Elige tu sorpresa:</p><div class="choice-buttons">${surprise.choices.map((choice) => `<button class="choice-button" type="button" data-choice="${choice}">${choice}</button>`).join("")}</div><p class="choice-feedback" aria-live="polite"></p></div>` : "";
    card.classList.toggle("day-special", day === 17);
    card.classList.toggle("day-coupon", Boolean(surprise.coupon));
    const videoMarkup = surprise.videoId ? `<div class="video-embed"><iframe src="https://www.youtube-nocookie.com/embed/${surprise.videoId}" title="Canción dedicada para ti" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe></div><a class="video-link" href="${surprise.videoUrl}" target="_blank" rel="noopener noreferrer">Abrir canción en YouTube <span aria-hidden="true">↗</span></a>` : "";
    const audioMarkup = surprise.audio ? `<div class="audio-player-wrap"><audio class="audio-player" controls preload="metadata"><source src="${surprise.audio}" type="${surprise.audioType}">Tu navegador no puede reproducir este audio.</audio><p class="audio-caption">Un mensajito solo para ti ♥</p></div>` : "";
    card.innerHTML = `<button class="day-close" type="button" aria-label="Cerrar sorpresa">×</button>${day === 17 ? '<p class="special-label">✳ UNA NOCHE SOLO PARA NOSOTROS ✳</p>' : ""}<p class="day-date">DICIEMBRE · DÍA ${String(day).padStart(2, "0")}</p><span class="day-number" aria-hidden="true">${String(day).padStart(2, "0")}</span><h2 class="day-title" id="day-title">${surprise.title}</h2>${couponMarkup}${messageMarkup}${signoffMarkup}${albumMarkup}${videoMarkup}${audioMarkup}${choiceMarkup}<div class="day-decoration" aria-hidden="true">✳</div><nav class="day-nav" aria-label="Navegación entre días">${previous}<a class="day-home" href="./index.html">Ver las 24 puertas</a>${next}</nav>`;
  } else {
    card.innerHTML = `<button class="day-close" type="button" aria-label="Cerrar">×</button><span class="locked-icon" aria-hidden="true">✳</span><p class="day-date">DICIEMBRE · DÍA ${String(day).padStart(2, "0")}</p><span class="day-number" aria-hidden="true">${String(day).padStart(2, "0")}</span><h2 class="day-title" id="day-title">Todavía falta un poquito</h2><p class="day-message">Esta puerta se abrirá el ${day} de diciembre. La sorpresa te espera; vuelve cuando llegue su día.</p><nav class="day-nav"><a class="day-home" href="./index.html">Volver al calendario</a></nav>`;
  }

  overlay.append(card);
  document.body.append(overlay);
  document.body.classList.add("has-overlay");
  card.querySelector(".day-close").focus();

  const close = () => {
    overlay.remove();
    document.body.classList.remove("has-overlay");
    window.history.replaceState({}, "", window.location.pathname);
    if (validRequestedDay) grid.querySelector(`a[href="${dayUrl(day)}"]`)?.focus();
  };
  card.querySelector(".day-close").addEventListener("click", close);
  const choiceFeedback = card.querySelector(".choice-feedback");
  if (choiceFeedback) {
    try {
      const savedChoice = window.localStorage.getItem("carolina-chocolate-choice");
      if (savedChoice) choiceFeedback.textContent = `¡Listo! Te guardé un chocolate ${savedChoice}.`;
    } catch { /* El calendario sigue funcionando si el navegador bloquea el almacenamiento local. */ }
    card.querySelectorAll(".choice-button").forEach((button) => {
      button.addEventListener("click", () => {
        const choice = button.dataset.choice;
        try { window.localStorage.setItem("carolina-chocolate-choice", choice); } catch { /* La elección se muestra igualmente durante esta visita. */ }
        choiceFeedback.textContent = `¡Listo! Te guardé un chocolate ${choice}.`;
        card.querySelectorAll(".choice-button").forEach((option) => option.setAttribute("aria-pressed", String(option === button)));
      });
    });
  }
  overlay.addEventListener("click", (event) => { if (event.target === overlay) close(); });
  document.addEventListener("keydown", function onEscape(event) {
    if (event.key === "Escape") {
      close();
      document.removeEventListener("keydown", onEscape);
    }
  });
}

if (validRequestedDay) createDayView(requestedDay);
