// Interacciones sencillas de Lovebook: búsqueda, filtro y favoritos.
const searchInput = document.querySelector("#searchInput");
const categoryFilter = document.querySelector("#categoryFilter");
const cards = [...document.querySelectorAll(".item-card")];
const emptyState = document.querySelector("#emptyState");

function filterCards() {
  const term = searchInput.value.trim().toLocaleLowerCase("es");
  const category = categoryFilter.value;
  let visible = 0;

  cards.forEach((card) => {
    const matchesText = card.dataset.search.toLocaleLowerCase("es").includes(term)
      || card.textContent.toLocaleLowerCase("es").includes(term);
    const matchesCategory = category === "Todas" || card.dataset.category === category;
    const show = matchesText && matchesCategory;
    card.hidden = !show;
    if (show) visible++;
  });

  emptyState.hidden = visible !== 0;
}

searchInput.addEventListener("input", filterCards);
categoryFilter.addEventListener("change", filterCards);

document.querySelectorAll(".save-button").forEach((button) => {
  button.addEventListener("click", () => {
    const saved = button.getAttribute("aria-pressed") === "true";
    button.setAttribute("aria-pressed", String(!saved));
    button.textContent = saved ? "♡" : "♥";
  });
});

document.querySelectorAll(".category-card").forEach((link) => {
  link.addEventListener("click", () => {
    categoryFilter.value = link.dataset.category;
    filterCards();
  });
});

document.querySelector("#newsletterForm").addEventListener("submit", (event) => {
  event.preventDefault();
  document.querySelector("#formMessage").textContent =
    "¡Gracias por tu interés! Este formulario es una demostración; aún no envía ni guarda correos.";
  event.currentTarget.reset();
});

// REGISTRO DE USUARIOS DE LOVEBOOK

const registerForm = document.querySelector("#registerForm");

registerForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const nombre = document.querySelector("#nombreRegistro").value;
  const correo = document.querySelector("#correoRegistro").value;
  const password = document.querySelector("#passwordRegistro").value;

  const registerMessage = document.querySelector("#registerMessage");
  const submitButton = registerForm.querySelector('button[type="submit"]');

  registerMessage.textContent = "Creando tu cuenta...";
  submitButton.disabled = true;

  try {
    const response = await fetch("/api/usuarios/registro", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        nombre,
        correo,
        password
      })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.mensaje || "No se pudo crear la cuenta.");
    }

    registerMessage.textContent = data.mensaje + " ¡Bienvenido a LOVEBOOK!";
    registerForm.reset();

  } catch (error) {
    registerMessage.textContent = error.message;
  } finally {
    submitButton.disabled = false;
  }
});
