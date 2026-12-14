// MENU MOBILE

const menuToggle = document.querySelector("#menu-toggle");
const nav = document.querySelector("#nav");

menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("active");

  menuToggle.classList.toggle("active", isOpen);
  menuToggle.setAttribute("aria-expanded", isOpen);
  menuToggle.setAttribute(
    "aria-label",
    isOpen ? "Fechar menu" : "Abrir menu"
  );
});

// FECHAR MENU AO CLICAR EM UM LINK

document.querySelectorAll(".nav a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("active");
    menuToggle.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// HEADER AO ROLAR A PÁGINA

const header = document.querySelector("#header");

window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 40);
}, { passive: true });

// ANIMAÇÕES AO ROLAR

const revealElements = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12
});

revealElements.forEach((element) => {
  observer.observe(element);
});

// ANO AUTOMÁTICO NO RODAPÉ

document.querySelector("#year").textContent = new Date().getFullYear();

// WHATSAPP

// Número ainda precisa ser confirmado com o proprietário.
// Formato: código do país + DDD + número, somente dígitos.

const whatsappNumber = "";

const whatsappButton = document.querySelector("#whatsapp-button");

whatsappButton.addEventListener("click", (event) => {
  event.preventDefault();

  if (!whatsappNumber) {
    alert("O contato será configurado após confirmação do WhatsApp da barbearia.");
    return;
  }

  const message = encodeURIComponent(
    "Olá! Gostaria de consultar os serviços e horários disponíveis."
  );

  window.open(
    `https://wa.me/${whatsappNumber}?text=${message}`,
    "_blank",
    "noopener,noreferrer"
  );
});