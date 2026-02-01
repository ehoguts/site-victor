// Ano no footer (index + app)
document.querySelectorAll("#year").forEach(el => {
  el.textContent = new Date().getFullYear();
});

// Header “scrolled”
const header = document.querySelector(".site-header");
const onScroll = () => {
  if (!header) return;
  header.classList.toggle("scrolled", window.scrollY > 10);
};
window.addEventListener("scroll", onScroll);
onScroll();

// Menu mobile
const hamburger = document.querySelector(".hamburger");
const mobileNav = document.querySelector(".mobile-nav");

if (hamburger && mobileNav) {
  const setOpen = (open) => {
    mobileNav.classList.toggle("open", open);
    hamburger.setAttribute("aria-expanded", String(open));
  };

  hamburger.addEventListener("click", () => {
    const isOpen = mobileNav.classList.contains("open");
    setOpen(!isOpen);
  });

  // Fecha ao clicar em um link
  mobileNav.querySelectorAll("a").forEach(a => {
    a.addEventListener("click", () => setOpen(false));
  });

  // Fecha com ESC
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setOpen(false);
  });
}

// ===== Galeria / Modal (Resultados) =====
const modal = document.getElementById("galleryModal");
const modalImg = document.getElementById("modalImg");
const openGalleryBtn = document.getElementById("openGallery");
const shots = document.querySelectorAll(".shot");

const openModal = (src) => {
  if (!modal || !modalImg) return;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  modalImg.src = src || "";
  document.body.style.overflow = "hidden";
};

const closeModal = () => {
  if (!modal) return;
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  if (modalImg) modalImg.src = "";
  document.body.style.overflow = "";
};

// Abre ao clicar em uma das 3 imagens
shots.forEach(btn => {
  btn.addEventListener("click", () => openModal(btn.dataset.full));
});

// Botão "Ver todos" abre a primeira (por enquanto demo)
if (openGalleryBtn) {
  openGalleryBtn.addEventListener("click", () => {
    const first = document.querySelector(".shot");
    openModal(first ? first.dataset.full : "");
  });
}

// Fechar (backdrop, botão, ESC)
document.addEventListener("click", (e) => {
  if (!modal || !modal.classList.contains("open")) return;
  if (e.target && e.target.hasAttribute("data-close")) closeModal();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modal && modal.classList.contains("open")) closeModal();
});

const closeBtn = document.querySelector(".modal-close");
if (closeBtn) closeBtn.addEventListener("click", closeModal);


// ===== Contato (demo) =====
const contactForm = document.getElementById("contactForm");
const contactHint = document.getElementById("contactHint");

if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (contactHint) {
      contactHint.textContent = "Mensagem enviada (demo). Integração real será configurada após aprovação.";
    }
    contactForm.reset();
  });
}

// ===== Voltar inteligente (App page) =====
const backBtn = document.getElementById("backBtn");

if (backBtn) {
  backBtn.addEventListener("click", (e) => {
    e.preventDefault();
    if (window.history.length > 1) window.history.back();
    else window.location.href = "index.html";
  });
}

const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();
