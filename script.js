/* ==========================================================
   1. CONFIGURACIÓN
   MODIFICAR AQUÍ solo si cambias tu correo.
   ========================================================== */
const CORREO_DESTINO = "almavcalvoa@gmail.com";

/* ==========================================================
   2. MENÚ HAMBURGUESA (NO TOCAR)
   Abre y cierra el menú en celular, y lo cierra al elegir una sección.
   ========================================================== */
const botonMenu = document.getElementById("menuToggle");
const menu = document.getElementById("menu");

botonMenu.addEventListener("click", () => {
  const abierto = menu.classList.toggle("open");
  botonMenu.setAttribute("aria-expanded", abierto);
});

menu.querySelectorAll("a").forEach((enlace) => {
  enlace.addEventListener("click", () => {
    menu.classList.remove("open");
    botonMenu.setAttribute("aria-expanded", "false");
  });
});

/* ==========================================================
   3. RESALTAR LA SECCIÓN ACTUAL EN EL MENÚ (NO TOCAR)
   ========================================================== */
const enlacesMenu = menu.querySelectorAll("a");
const secciones = [...enlacesMenu]
  .map((a) => document.querySelector(a.getAttribute("href")))
  .filter(Boolean);

function marcarSeccionActiva() {
  const posicion = window.scrollY + 120;
  let actual = null;
  secciones.forEach((s) => { if (s.offsetTop <= posicion) actual = s.id; });
  enlacesMenu.forEach((a) =>
    a.classList.toggle("active", a.getAttribute("href") === "#" + actual)
  );
}
window.addEventListener("scroll", marcarSeccionActiva, { passive: true });
marcarSeccionActiva();

/* ==========================================================
   4. AÑO AUTOMÁTICO DEL PIE DE PÁGINA (NO TOCAR)
   ========================================================== */
document.getElementById("year").textContent = new Date().getFullYear();

/* ==========================================================
   5. ENVÍO DEL FORMULARIO AL CORREO (NO TOCAR)
   Usa el servicio gratuito FormSubmit, que reenvía el mensaje a tu mail.
   ========================================================== */
const formulario = document.getElementById("contactForm");
const estado = document.getElementById("formStatus");

formulario.addEventListener("submit", async (evento) => {
  evento.preventDefault();

  // Validación básica antes de enviar
  if (!formulario.checkValidity()) {
    estado.className = "form__status error";
    estado.textContent = "Completa todos los campos con un correo válido.";
    return;
  }

  const boton = formulario.querySelector("button[type='submit']");
  boton.disabled = true;
  estado.className = "form__status";
  estado.textContent = "Enviando...";

  try {
    const datos = new FormData(formulario);
    datos.append("_subject", "Nuevo mensaje desde tu portafolio");
    datos.append("_template", "table");

    const respuesta = await fetch(`https://formsubmit.co/ajax/${CORREO_DESTINO}`, {
      method: "POST",
      headers: { Accept: "application/json" },
      body: datos,
    });
    const resultado = await respuesta.json();

    if (respuesta.ok && resultado.success !== "false") {
      estado.className = "form__status ok";
      estado.textContent = "Mensaje enviado. Gracias por escribirme.";
      formulario.reset();
    } else {
      throw new Error(resultado.message || "Error de envío");
    }
  } catch (error) {
    estado.className = "form__status error";
    estado.textContent = "No se pudo enviar. Inténtalo de nuevo o escríbeme directamente por correo.";
  } finally {
    boton.disabled = false;
  }
});
