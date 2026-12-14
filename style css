const $ = (id) => document.getElementById(id);
const recipient = $("recipient"), relationship = $("relationship"), message = $("message"), sender = $("sender");
let selectedTheme = "forest";

function getGreeting() {
  const name = recipient.value.trim() || relationship.value;
  return { name, message: message.value.trim(), sender: sender.value.trim() || "With warm wishes", theme: selectedTheme };
}
function updatePreview() {
  const data = getGreeting();
  $("previewRecipient").textContent = data.name;
  $("previewMessage").textContent = data.message || "Wishing you peace, joy and a beautiful Christmas.";
  $("previewSender").textContent = data.sender;
  $("wishCard").className = `wish-card ${selectedTheme}`;
  $("count").textContent = message.value.length;
}
function makeShareUrl() {
  const data = getGreeting();
  const url = new URL(window.location.href.split("?")[0]);
  url.searchParams.set("to", data.name);
  url.searchParams.set("message", data.message);
  url.searchParams.set("from", data.sender);
  url.searchParams.set("theme", data.theme);
  return url.toString();
}
function shareText() {
  const d = getGreeting();
  return `🎄 Merry Christmas, ${d.name}!\n\n${d.message}\n\n${d.sender}\n\nCreate your own Christmas wish card: ${makeShareUrl()}`;
}
function showHint(text) { $("shareHint").textContent = text; }

[recipient, relationship, message, sender].forEach(el => el.addEventListener("input", updatePreview));
document.querySelectorAll(".theme-choice").forEach(btn => btn.addEventListener("click", () => {
  selectedTheme = btn.dataset.theme;
  document.querySelectorAll(".theme-choice").forEach(b => b.classList.toggle("active", b === btn));
  updatePreview();
}));
$("wishForm").addEventListener("submit", e => { e.preventDefault(); updatePreview(); showHint("Your card is updated and ready to share."); });
$("resetBtn").addEventListener("click", () => {
  recipient.value = ""; relationship.selectedIndex = 0;
  message.value = "May this Christmas bring you peace, happiness and countless reasons to smile. Thank you for being part of my journey. Wishing you and your family a joyful festive season and a prosperous New Year!";
  sender.value = ""; selectedTheme = "forest";
  document.querySelectorAll(".theme-choice").forEach(b => b.classList.toggle("active", b.dataset.theme === "forest"));
  updatePreview(); showHint("Your card has been reset.");
});
$("whatsappBtn").addEventListener("click", () => {
  window.open(`https://wa.me/?text=${encodeURIComponent(shareText())}`, "_blank", "noopener");
  showHint("WhatsApp is opening with your greeting ready to send.");
});
$("emailBtn").addEventListener("click", () => {
  const subject = `A Christmas wish for ${getGreeting().name}`;
  window.location.href = `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(shareText())}`;
  showHint("Your email app should open with the greeting ready to send.");
});
$("copyBtn").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(makeShareUrl());
    showHint("Personal card link copied. Paste it into WhatsApp, email or a message.");
  } catch {
    showHint("Copy is unavailable in this browser. You can copy the page address from your browser and share it.");
  }
});
// Load a card from a shared URL.
const params = new URLSearchParams(window.location.search);
if (params.has("to")) recipient.value = params.get("to");
if (params.has("message")) message.value = params.get("message");
if (params.has("from")) sender.value = params.get("from");
if (["forest", "berry", "gold"].includes(params.get("theme"))) selectedTheme = params.get("theme");
document.querySelectorAll(".theme-choice").forEach(b => b.classList.toggle("active", b.dataset.theme === selectedTheme));
updatePreview();
