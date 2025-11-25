
import "./style.css";

const messages = [
  "4 personer tittar på denna produkten just nu!",
  "Flera har har denna produkten tillagd i sin kundkorg just nu",
  "Denna produkten är mycket populär idag!",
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


let widgetEl = null;

function findPlacementElement() {
  const candidates = [
    ".product-about__left-wrapper",   
    "rz-gallery-main-content-image",  
  ];

  for (const selector of candidates) {
    const el = document.querySelector(selector);
    if (el) return el;
  }

  return null;
}


function mountWidget() {
  const placement = findPlacementElement();
  if (!placement) return false;

  
  if (!widgetEl) {
    widgetEl = createCustomerMessage();
  }

  
  if (!placement.contains(widgetEl)) {
    placement.appendChild(widgetEl);
  }

  return true;
}

export function initSocialWidget() {
  if (window.__bubbiSocialWidgetInitialized) return;
  window.__bubbiSocialWidgetInitialized = true;

  function start() {
    let textEl = null;

    
    mountWidget();

    
    function ensureTextEl() {
      if (widgetEl && !textEl) {
        textEl = widgetEl.querySelector(".bubbi-customer-message-text");
        if (textEl) {
          textEl.classList.add("bubbi-fade-in");
        }
      }
    }

    ensureTextEl();

   
    const maxAttemptsWithoutPlacement = 60;
    let attemptsWithoutPlacement = 0;

    const mountInterval = setInterval(() => {
      const mountedNow = mountWidget();
      ensureTextEl();

      if (!mountedNow) {
        attemptsWithoutPlacement++;
        if (attemptsWithoutPlacement >= maxAttemptsWithoutPlacement) {
          clearInterval(mountInterval);
          console.log(
            "[Bubbi] Hittade inget placements-element efter flera försök."
          );
        }
      } else {
        attemptsWithoutPlacement = 0;
      }
    }, 1000); 

    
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



 

