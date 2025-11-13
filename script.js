const nameEl = document.getElementById("name");
const designationEl = document.getElementById("designation");
const deptEl = document.getElementById("department");
const idEl = document.getElementById("idNumber");
const expiryEl = document.getElementById("expiry");
const photoInput = document.getElementById("photo");
const logoInput = document.getElementById("logo");
const bgColorInput = document.getElementById("bgColor");

const generateBtn = document.getElementById("generateBtn");
const clearBtn = document.getElementById("clearBtn");
const downloadBtn = document.getElementById("downloadBtn");
const printBtn = document.getElementById("printBtn");

const idCard = document.getElementById("idCard");
const displayName = document.getElementById("displayName");
const displayRole = document.getElementById("displayRole");
const displayDept = document.getElementById("displayDept");
const displayId = document.getElementById("displayId");
const displayExpiry = document.getElementById("displayExpiry");
const photoWrap = document.getElementById("photoWrap");
const logoWrap = document.getElementById("logoWrap");
const qrContainer = document.getElementById("qrContainer");
const barcode = document.getElementById("barcode");

function hexToRgb(hex) {
  const h = hex.replace("#", "");
  return {
    r: parseInt(h.substring(0, 2), 16),
    g: parseInt(h.substring(2, 4), 16),
    b: parseInt(h.substring(4, 6), 16),
  };
}
function isBright(hex) {
  const { r, g, b } = hexToRgb(hex);
  return 0.299 * r + 0.587 * g + 0.114 * b > 150;
}
function shadeColor(hex, percent) {
  const h = hex.replace("#", "");
  const r = parseInt(h.substring(0, 2), 16);
  const g = parseInt(h.substring(2, 4), 16);
  const b = parseInt(h.substring(4, 6), 16);
  const calc = (c) => Math.round(Math.min(255, Math.max(0, c + (c * percent) / 100)));
  return `rgb(${calc(r)},${calc(g)},${calc(b)})`;
}

generateBtn.addEventListener("click", () => {
  if (!nameEl.value || !designationEl.value || !deptEl.value || !idEl.value || !expiryEl.value || !photoInput.files[0]) {
    alert("Please fill all required fields and upload a photo!");
    return;
  }

  const name = nameEl.value;
  const role = designationEl.value;
  const dept = deptEl.value;
  const id = idEl.value;
  const expiry = expiryEl.value;
  const bg = bgColorInput.value;

  displayName.textContent = name;
  displayRole.textContent = role;
  displayDept.textContent = dept;
  displayId.textContent = id;
  displayExpiry.textContent = expiry;

  const darker = shadeColor(bg, -30);
  idCard.style.background = `linear-gradient(120deg, ${bg}, ${darker})`;
  idCard.style.color = isBright(bg) ? "#07202a" : "#fff";

  if (photoInput.files[0]) {
    const reader = new FileReader();
    reader.onload = (e) => (photoWrap.innerHTML = `<img src="${e.target.result}" alt="photo">`);
    reader.readAsDataURL(photoInput.files[0]);
  }

  if (logoInput.files[0]) {
    const reader = new FileReader();
    reader.onload = (e) => (logoWrap.innerHTML = `<img src="${e.target.result}" alt="logo">`);
    reader.readAsDataURL(logoInput.files[0]);
  } else {
    logoWrap.innerHTML = "";
  }

  qrContainer.innerHTML = "";
  new QRCode(qrContainer, {
    text: `${name} | ${id} | ${dept} | ${role}`,
    width: 90,
    height: 90,
  });

  JsBarcode("#barcode", id, {
    format: "CODE128",
    lineColor: "#000",
    background: "#fff",
    width: 2,
    height: 60,
    displayValue: false,
  });
});

clearBtn.addEventListener("click", () => {
  document.querySelectorAll("input").forEach((i) => (i.value = ""));
  displayName.textContent = "Full Name";
  displayRole.textContent = "Designation";
  displayDept.textContent = "Department";
  displayId.textContent = "EMP-00000";
  displayExpiry.textContent = "--/--/----";
  qrContainer.innerHTML = "";
  barcode.innerHTML = "";
  photoWrap.innerHTML = "";
  logoWrap.innerHTML = "";
  idCard.style.background = `linear-gradient(120deg,#0f3a5a,#2c5364)`;
  idCard.style.color = "#fff";
});

downloadBtn.addEventListener("click", async () => {
  html2canvas(idCard, { scale: 3, backgroundColor: null }).then((canvas) => {
    const link = document.createElement("a");
    link.download = "id-card.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
  });
});

printBtn.addEventListener("click", () => window.print());
