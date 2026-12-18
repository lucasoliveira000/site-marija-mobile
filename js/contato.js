/*
  CONFIGURE AQUI O WHATSAPP DA LOJA:
  Use apenas números, com código do país e DDD.
  Exemplo de formato: 55 + DDD + número.
*/
const WHATSAPP_NUMBER = "5585992194405";

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("[data-whatsapp]").forEach((link) => {
    const message = link.dataset.message || "Olá! Gostaria de consultar os produtos da Marija Variedades.";
    const number = WHATSAPP_NUMBER.replace(/\D/g, "");
    if (number && !number.includes("DDD") && !number.includes("NÚMERO")) {
      link.href = `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    } else {
      link.href = "#contato";
      link.title = "Configure o número do WhatsApp no arquivo js/contato.js";
    }
  });
});
