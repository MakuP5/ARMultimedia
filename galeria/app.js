(() => {
  "use strict";

  const PHOTO_DIRECTORY = "../marcadores/";
  const PHOTO_EXTENSIONS = ["webp", "png", "jpg", "jpeg"];

  const characters = [
    { id: "bosco", name: "Don Bosco", role: "Tradición salesiana", description: "San Juan Bosco acompaña este nacimiento como símbolo de educación, cercanía y esperanza. Su misión puso a los jóvenes en el centro y dio origen a una obra que llegó desde Turín hasta España y el mundo." },
    { id: "juan", name: "Juan Cagliero", role: "Misionero salesiano", description: "Juan Cagliero fue uno de los primeros jóvenes del oratorio de Don Bosco y una figura decisiva en la expansión de la misión salesiana. Representa el espíritu viajero, generoso y evangelizador de la obra." },
    { id: "mariaauxiliadora", name: "María Auxiliadora", role: "Presencia salesiana", description: "María Auxiliadora ocupa un lugar central en la espiritualidad de Don Bosco. Su figura expresa protección, confianza y una presencia maternal que acompaña a toda la familia salesiana." },
    { id: "pastor", name: "Pastor de Belén", role: "Testigo del nacimiento", description: "El pastor representa a quienes recibieron primero el anuncio y acudieron con sencillez al pesebre. Su presencia recuerda que la Navidad se revela especialmente a los humildes y a quienes saben escuchar." },
    { id: "aprendiz", name: "Joven aprendiz", role: "Juventud y formación", description: "El joven aprendiz simboliza a quienes encontraron en la educación salesiana una oportunidad para descubrir un oficio, fortalecer sus talentos y construir un futuro lleno de dignidad y esperanza." },
    { id: "estudiante", name: "Estudiante utrerano", role: "Educación salesiana", description: "El estudiante utrerano representa a las generaciones de jóvenes que han crecido en la primera casa salesiana de España, uniendo estudio, convivencia, fe y servicio a la comunidad." },
    { id: "artesano", name: "Artesano utrerano", role: "Trabajo y comunidad", description: "El artesano evoca el valor del trabajo bien hecho y la formación práctica promovida por la tradición salesiana. Sus manos representan creatividad, esfuerzo y compromiso con la comunidad." },
    { id: "buey", name: "Buey", role: "Compañero del pesebre", description: "El buey aporta calma y abrigo a la escena del nacimiento. En la tradición del pesebre, su presencia silenciosa invita a contemplar el misterio con paciencia, nobleza y serenidad." },
    { id: "burro", name: "Burro", role: "Compañero de camino", description: "El burro recuerda los caminos recorridos por la Sagrada Familia y el valor de servir con constancia. Es una figura sencilla, cercana y entrañable dentro de la tradición navideña." },
    { id: "maria", name: "Virgen María", role: "Madre de Jesús", description: "María contempla y acoge al Niño con ternura. Su confianza, valentía y disponibilidad hacen de ella una figura esencial del nacimiento y un ejemplo de amor que acompaña y protege." },
    { id: "jose", name: "San José", role: "Custodio de la familia", description: "José protege a María y a Jesús con una presencia serena y firme. Representa el cuidado cotidiano, la responsabilidad y el trabajo puesto al servicio de quienes amamos." },
    { id: "jesus", name: "Niño Jesús", role: "Centro del nacimiento", description: "Jesús es el centro del pesebre y de la celebración de Navidad. Su nacimiento habla de cercanía, paz y esperanza: una luz pequeña capaz de transformar la historia." },
    { id: "angel", name: "Ángel anunciador", role: "Mensajero de alegría", description: "El ángel lleva la noticia del nacimiento de Jesús y proclama un mensaje de paz. Su figura une el cielo y la tierra e invita a compartir la alegría con todos." },
    { id: "baltasar", name: "Baltasar", role: "Rey mago", description: "Baltasar sigue la estrella hasta Belén y ofrece su regalo al Niño. Junto a los otros magos, representa a los pueblos que buscan con sabiduría y reconocen la esperanza en Jesús." },
    { id: "gaspar", name: "Gaspar", role: "Rey mago", description: "Gaspar emprende un largo viaje guiado por la estrella. Su presencia en el pesebre expresa búsqueda, confianza y la alegría de encontrarse con aquello que da sentido al camino." },
    { id: "melchor", name: "Melchor", role: "Rey mago", description: "Melchor llega a Belén para rendir homenaje al Niño. Su figura recuerda que la verdadera sabiduría sabe contemplar, reconocer lo esencial y ofrecer lo mejor de sí." }
  ];

  const $ = (selector) => document.querySelector(selector);
  const grid = $("#galleryGrid");
  const viewer = $("#viewer");
  const viewerImage = $("#viewerImage");
  const viewerPlaceholder = $("#viewerPlaceholder");
  let activeIndex = 0;
  let previouslyFocused = null;

  const initialsFor = (name) => name.split(" ").filter(word => !["de", "del"].includes(word.toLowerCase())).map(word => word[0]).slice(0, 2).join("").toUpperCase();

  function loadPhoto(image, id, onMissing) {
    let extensionIndex = 0;
    const tryNext = () => {
      if (extensionIndex >= PHOTO_EXTENSIONS.length) {
        image.hidden = true;
        onMissing();
        return;
      }
      image.src = `${PHOTO_DIRECTORY}${id}.${PHOTO_EXTENSIONS[extensionIndex++]}`;
    };
    image.hidden = false;
    image.onload = () => { image.hidden = false; };
    image.onerror = tryNext;
    tryNext();
  }

  function createCard(character, index) {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "character-card";
    card.dataset.index = index;
    card.setAttribute("aria-label", `Ver a ${character.name} en tamaño real`);
    card.innerHTML = `
      <span class="card-image">
        <img alt="${character.name}" loading="lazy">
        <span class="card-placeholder" hidden>
          <span class="star" aria-hidden="true">✦</span>
          <strong>${initialsFor(character.name)}</strong>
          <small>Fotografía próximamente</small>
        </span>
      </span>
      <span class="card-copy">
        <span class="card-number">Personaje ${String(index + 1).padStart(2, "0")}</span>
        <span class="card-name">${character.name}</span>
      </span>`;
    const image = card.querySelector("img");
    const placeholder = card.querySelector(".card-placeholder");
    loadPhoto(image, character.id, () => { placeholder.hidden = false; });
    card.addEventListener("click", () => openViewer(index));
    return card;
  }

  function updateViewer(index, updateHash = true) {
    activeIndex = (index + characters.length) % characters.length;
    const character = characters[activeIndex];
    $("#viewerCounter").textContent = `${String(activeIndex + 1).padStart(2, "0")} / ${String(characters.length).padStart(2, "0")}`;
    $("#viewerRole").textContent = character.role;
    $("#viewerName").textContent = character.name;
    $("#viewerDescription").textContent = character.description;
    $("#viewerARLink").href = `ar.html?personaje=${character.id}`;
    $("#viewerARLink").setAttribute("aria-label", `Ver a ${character.name} en realidad aumentada`);
    $("#viewerInitials").textContent = initialsFor(character.name);
    viewerPlaceholder.hidden = true;
    viewerImage.alt = `Fotografía de ${character.name}`;
    loadPhoto(viewerImage, character.id, () => { viewerPlaceholder.hidden = false; });
    if (updateHash) history.replaceState(null, "", `#${character.id}`);
  }

  function openViewer(index) {
    previouslyFocused = document.activeElement;
    updateViewer(index);
    if (!viewer.open) viewer.showModal();
    $("#closeViewer").focus();
  }

  function closeViewer() {
    if (viewer.open) viewer.close();
    history.replaceState(null, "", "#personajes");
    previouslyFocused?.focus();
  }

  grid.append(...characters.map(createCard));
  $("#characterCount").textContent = characters.length;
  $("#previousCharacter").addEventListener("click", () => updateViewer(activeIndex - 1));
  $("#nextCharacter").addEventListener("click", () => updateViewer(activeIndex + 1));
  $("#closeViewer").addEventListener("click", closeViewer);
  viewer.addEventListener("click", event => { if (event.target === viewer) closeViewer(); });
  viewer.addEventListener("cancel", event => { event.preventDefault(); closeViewer(); });
  document.addEventListener("keydown", event => {
    if (!viewer.open) return;
    if (event.key === "ArrowLeft") updateViewer(activeIndex - 1);
    if (event.key === "ArrowRight") updateViewer(activeIndex + 1);
  });

  let touchStartX = 0;
  $("#detailImageWrap").addEventListener("touchstart", event => { touchStartX = event.changedTouches[0].clientX; }, { passive: true });
  $("#detailImageWrap").addEventListener("touchend", event => {
    const distance = event.changedTouches[0].clientX - touchStartX;
    if (Math.abs(distance) > 55) updateViewer(activeIndex + (distance < 0 ? 1 : -1));
  }, { passive: true });

  const requestedCharacter = characters.findIndex(character => `#${character.id}` === location.hash);
  if (requestedCharacter >= 0) openViewer(requestedCharacter);
})();
