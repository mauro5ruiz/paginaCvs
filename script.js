// ===== Configuración =====
// Número de WhatsApp en formato internacional (Argentina: 54 + 9 + código de área + número, sin 0 ni 15)
const WHATSAPP_NUMBER = "5492227480396";

const waLink = (msg) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;

// ===== Links de WhatsApp =====
document.querySelectorAll(".js-wa").forEach((el) => {
  const msg = el.dataset.msg || "¡Hola! Quiero hacer mi CV profesional.";
  el.href = waLink(msg);
  el.target = "_blank";
  el.rel = "noopener";
});

// ===== Formulario -> WhatsApp con mensaje armado =====
const form = document.getElementById("waForm");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const data = new FormData(form);
  const nombre = data.get("nombre").trim();
  const puesto = data.get("puesto").trim();
  const plan = data.get("plan");
  const tieneCV = data.get("tieneCV") ? "Sí, ya tengo uno para rediseñar" : "No, lo hacemos desde cero";

  let msg = `¡Hola! Soy ${nombre} y quiero hacer mi CV profesional.\n`;
  if (puesto) msg += `• Busco trabajo de: ${puesto}\n`;
  msg += `• Plan: ${plan}\n`;
  msg += `• ¿Tengo CV?: ${tieneCV}`;

  window.open(waLink(msg), "_blank", "noopener");
});

// ===== Menú móvil =====
const toggle = document.getElementById("navToggle");
const links = document.getElementById("navLinks");
toggle.addEventListener("click", () => {
  toggle.classList.toggle("open");
  links.classList.toggle("open");
});
links.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    toggle.classList.remove("open");
    links.classList.remove("open");
  })
);

// ===== Nav con fondo al hacer scroll =====
const nav = document.getElementById("nav");
const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 20);
window.addEventListener("scroll", onScroll);
onScroll();

// ===== Preguntas frecuentes (acordeón) =====
document.querySelectorAll(".faq__item").forEach((item) => {
  const btn = item.querySelector(".faq__q");
  const answer = item.querySelector(".faq__a");
  btn.addEventListener("click", () => {
    const isOpen = item.classList.contains("open");
    document.querySelectorAll(".faq__item").forEach((i) => {
      i.classList.remove("open");
      i.querySelector(".faq__a").style.maxHeight = null;
    });
    if (!isOpen) {
      item.classList.add("open");
      answer.style.maxHeight = answer.scrollHeight + "px";
    }
  });
});

// ===== Animación de aparición al hacer scroll =====
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

// ===== Año del footer =====
document.getElementById("year").textContent = new Date().getFullYear();
