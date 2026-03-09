const redeemBtn = document.getElementById("redeemBtn");
const closeQrBtn = document.getElementById("closeQrBtn");
const qrSection = document.getElementById("qrSection");
const startBtn = document.getElementById("startBtn");
const simulateScanBtn = document.getElementById("simulateScanBtn");
const processBtn = document.getElementById("processBtn");
const statusText = document.getElementById("statusText");
const dateNow = document.getElementById("dateNow");

if (redeemBtn && qrSection) {
  redeemBtn.addEventListener("click", () => {
    qrSection.classList.add("active");
    qrSection.setAttribute("aria-hidden", "false");
  });
}

if (closeQrBtn && qrSection) {
  closeQrBtn.addEventListener("click", () => {
    qrSection.classList.remove("active");
    qrSection.setAttribute("aria-hidden", "true");
  });
}

if (qrSection) {
  qrSection.addEventListener("click", (e) => {
    if (e.target === qrSection) {
      qrSection.classList.remove("active");
      qrSection.setAttribute("aria-hidden", "true");
    }
  });
}

if (startBtn) {
  startBtn.addEventListener("click", () => {
    window.location.href = "scan.html";
  });
}

if (simulateScanBtn) {
  simulateScanBtn.addEventListener("click", () => {
    window.location.href = "deposit.html";
  });
}

if (processBtn) {
  processBtn.addEventListener("click", () => {
    window.location.href = "processing.html";
  });
}

if (window.location.pathname.includes("processing.html")) {
  const messages = [
    "Shredding material...",
    "Detecting weight and recyclable type...",
    "Computing equivalent coin reward...",
    "Saving transaction..."
  ];

  let i = 0;

  const textInterval = setInterval(() => {
    if (statusText && i < messages.length) {
      statusText.textContent = messages[i];
      i++;
    }
  }, 1200);

  setTimeout(() => {
    clearInterval(textInterval);
    window.location.href = "success.html";
  }, 5200);
}

if (dateNow) {
  const now = new Date();
  dateNow.textContent = now.toLocaleString();
}