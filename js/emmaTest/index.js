
import "./style.css";


const messages = [
  "4 personer tittar på denna produkten just nu!",
  "Flera har har denna produkten tillagd i sin kundkorg just nu",
  "Denna produkten är mycket populär idag!"
];


function getRandomMessage() {
  const index = Math.floor(Math.random() * messages.length);
  return messages[index];
}


function createCustomerMessage() {
  const container = document.createElement("div");
  container.className = "bubbi-customer-message";

  const textElement = document.createElement("div");
  textElement.className = "bubbi-customer-message-text";
  textElement.textContent = getRandomMessage();

  container.appendChild(textElement);
  return container;
}


function findPlacementElement() {
  const candidates = [
    // "rz-gallery-main-content-image",
    ".product-about__left-wrapper" 
  ];

  for (const selector of candidates) {
    const el = document.querySelector(selector);
    if (el) {
      return el;
    }
  }

  
  return null;
}


export function initSocialWidget() {
  
  if (window.__bubbiSocialWidgetInitialized) return;
  window.__bubbiSocialWidgetInitialized = true;

  function start() {
    const placement = findPlacementElement();

   
    if (!placement) {
      console.log("[Bubbi] Ingen produkt-container hittades, visar ingen widget.");
      return;
    }

    const widget = createCustomerMessage();
    placement.appendChild(widget);

  
    const textElement = widget.querySelector(".bubbi-customer-message-text");

   
    setInterval(() => {
  if (!textEl) return;

  textEl.classList.remove("bubbi-fade-in");
  textEl.textContent = getRandomMessage();
  void textEl.offsetWidth;
  textEl.classList.add("bubbi-fade-in");
}, 3000);
  }

  
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
}



 

