const messages = [ 
   "Te amo muchísimo ❤️",
   "Gracias por estar en mi vida 🌟",
   "Eres mi persona favorita 💕",
   "Juntos por siempre 👫",
   "Tú y yo, para siempre 🥰",
   "Tu sonrisa me ilumina 💖",
   "Eres lo mejor que me ha pasado 💖🫶",
   "Cada momento contigo es mágico 😍",
   "Siempre pienso en ti 💘",
   "Mi corazón es tuyo 💓",
   "Feliz cumpleaños amor mío 🎂❤️‍🔥 "
];

function createTextBubble() {
    const bubble = document.createElement("div");
    bubble.className = "text-bubble";
    bubble.innerText = messages[Math.floor(Math.random() * messages.length)];

    const left = Math.random() * 80 + 10;
    const top = Math.random() * 80 + 10;

    bubble.style.position = "absolute";
    bubble.style.left = left + "vw";
    bubble.style.top = top + "vh";

    const container = document.getElementById("bubbles-text");
    container.appendChild(bubble);

    setTimeout(() => bubble.remove(), 8000);
}

// Ejecutar la función cada 500ms
setInterval(createTextBubble, 500);
