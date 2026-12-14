
const recipient = document.getElementById("recipient");
const relationship = document.getElementById("relationship");
const message = document.getElementById("message");
const sender = document.getElementById("sender");

const card = document.getElementById("greetingCard");
const previewMessage = document.getElementById("previewMessage");
const previewSender = document.getElementById("previewSender");
const previewRecipient = document.querySelector(".card-recipient");

let selectedTheme = "emerald";

const defaultMessages = {
  general: "May your Christmas be filled with happiness, peace, love and beautiful memories. Wishing you a wonderful festive season!",
  boss: "Wishing you a Merry Christmas and a prosperous New Year. Thank you for your leadership, guidance and support. May the coming year bring greater success and happiness.",
  worker: "Season's greetings! Thank you for your dedication and hard work. Wishing you and your family a peaceful Christmas and a successful New Year.",
  friend: "Merry Christmas! Thank you for being a wonderful friend. May joy, peace and new opportunities follow you throughout the festive season and beyond.",
  family: "Merry Christmas to my wonderful family! May our home always be filled with love, laughter, good health and endless blessings.",
  love: "Merry Christmas to someone truly special. May your days be filled with happiness, beautiful surprises and all the wonderful things you deserve."
};

function updateCard() {
  const name = recipient.value.trim();
  const text = message.value.trim();
  const from = sender.value.trim();

  previewRecipient.textContent = name ? `To ${name}` : "To Everyone";
  previewMessage.textContent = text || defaultMessages.general;
  previewSender.textContent = from ? `With love, ${from}` : "With warm wishes";
}

function getWishText() {
  const name = recipient.value.trim();
  const text = message.value.trim() || defaultMessages.general;
  const from = sender.value.trim();

  return `${name ? `Dear ${name},\n\n` : ""}${text}\n\n${from ? `With warm wishes, ${from}` : "Merry Christmas!"}\n\n— Evergreen Christmas Studio`;
}

document.getElementById("updateCard").addEventListener("click", updateCard);

[recipient, message, sender].forEach(input => {
  input.addEventListener("input", updateCard);
});

relationship.addEventListener("change", () => {
  message.value = defaultMessages[relationship.value];
  updateCard();
});

document.querySelectorAll(".theme").forEach(button => {
  button.addEventListener("click", () => {
    selectedTheme = button.dataset.theme;
    card.className = `greeting-card ${selectedTheme}`;

    document.querySelectorAll(".theme").forEach(item => {
      item.classList.remove("active");
    });

    button.classList.add("active");
  });
});

document.querySelectorAll(".occasion-card").forEach(button => {
  button.addEventListener("click", () => {
    message.value = button.dataset.message;
    updateCard();

    document.getElementById("create").scrollIntoView({
      behavior: "smooth"
    });
  });
});

document.getElementById("whatsapp").addEventListener("click", () => {
  const url = "https://wa.me/?text=" + encodeURIComponent(getWishText());
  window.open(url, "_blank");
});

document.getElementById("email").addEventListener("click", () => {
  const subject = "A Special Christmas Wish for You";
  const body = getWishText();

  window.location.href =
    `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});

document.getElementById("copy").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(getWishText());
    alert("Your Christmas wish has been copied!");
  } catch {
    alert("Copy was unavailable. Please select and copy the message manually.");
  }
});

document.getElementById("download").addEventListener("click", () => {
  const canvas = document.createElement("canvas");
  canvas.width = 1080;
  canvas.height = 1350;

  const ctx = canvas.getContext("2d");

  const backgrounds = {
    emerald: ["#073d2b", "#021c14"],
    berry: ["#8e1829", "#430b17"],
    snow: ["#e7f0f0", "#b7d1d8"]
  };

  const colors = selectedTheme === "snow"
    ? { gold: "#315766", white: "#244b57" }
    : { gold: "#e0bf79", white: "#ffffff" };

  const gradient = ctx.createLinearGradient(0, 0, 1080, 1350);
  gradient.addColorStop(0, backgrounds[selectedTheme][0]);
  gradient.addColorStop(1, backgrounds[selectedTheme][1]);

  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 1080, 1350);

  ctx.strokeStyle = colors.gold;
  ctx.lineWidth = 4;
  ctx.strokeRect(45, 45, 990, 1260);
  ctx.lineWidth = 1;
  ctx.strokeRect(65, 65, 950, 1220);

  ctx.textAlign = "center";
  ctx.fillStyle = colors.gold;
  ctx.font = "65px Georgia";
  ctx.fillText("✦   ❄   ✦", 540, 190);

  ctx.font = "100px Georgia";
  ctx.fillText("❋", 540, 350);

  ctx.font = "bold 25px Arial";
  ctx.letterSpacing = "8px";
  ctx.fillText("A SEASON OF JOY", 540, 430);

  ctx.letterSpacing = "0px";
  ctx.font = "bold 115px Georgia";
  ctx.fillText("Merry", 540, 575);
  ctx.fillText("Christmas", 540, 690);

  ctx.fillStyle = colors.white;
  ctx.font = "42px Georgia";

  const name = recipient.value.trim();
  ctx.fillText(name ? `To ${name}` : "To Everyone", 540, 790);

  ctx.strokeStyle = colors.gold;
  ctx.beginPath();
  ctx.moveTo(390, 835);
  ctx.lineTo(690, 835);
  ctx.stroke();

  ctx.font = "34px Georgia";
  const text = message.value.trim() || defaultMessages.general;
  const words = text.split(/\s+/);
  const lines = [];
  let line = "";

  words.forEach(word => {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > 780 && line) {
      lines.push(line);
      line = word;
    } else {
      line = test;
    }
  });
  if (line) lines.push(line);

  lines.slice(0, 7).forEach((item, index) => {
    ctx.fillText(item, 540, 900 + index * 48);
  });

  ctx.fillStyle = colors.gold;
  ctx.font = "italic 34px Georgia";
  ctx.fillText(sender.value.trim() ? `With love, ${sender.value.trim()}` : "With warm wishes", 540, 1190);

  ctx.font = "bold 20px Arial";
  ctx.fillText("EVERGREEN CHRISTMAS STUDIO", 540, 1250);

  const link = document.createElement("a");
  link.download = "Evergreen-Christmas-Greeting.png";
  link.href = canvas.toDataURL("image/png");
  link.click();
});

document.getElementById("year").textContent = new Date().getFullYear();

updateCard();
