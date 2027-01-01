const imageInput = document.getElementById("imageInput");
const enhanceBtn = document.getElementById("enhanceBtn");
const cropSquareBtn = document.getElementById("cropSquareBtn");
const resetBtn = document.getElementById("resetBtn");
const downloadBtn = document.getElementById("downloadBtn");
const placeholderText = document.getElementById("placeholderText");
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
const statusText = document.getElementById("statusText");

let originalImage = null;
let workingImage = null;
let isEnhanced = false;

// 1. رفع الصورة ورسمها على Canvas
imageInput.addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = (event) => {
    const img = new Image();
    img.onload = () => {
      originalImage = img;
      workingImage = img;
      isEnhanced = false;

      drawToCanvas(workingImage, false);
      toggleControls(true);
      statusText.textContent = `تم التحميل: ${img.width} × ${img.height} px`;
    };
    img.src = event.target.result;
  };
  reader.readAsDataURL(file);
});

// دالة الرسم مع خيار التحسين الدقيق (+8%)
function drawToCanvas(img, applyEnhance) {
  canvas.width = img.width;
  canvas.height = img.height;

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  if (applyEnhance) {
    // تحسين متوازن بمقدار 8% (سطوع + تباين + تشبع)
    ctx.filter = "brightness(1.08) contrast(1.08) saturate(1.08)";
  } else {
    ctx.filter = "none";
  }

  ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
  ctx.filter = "none";

  placeholderText.style.display = "none";
  canvas.style.display = "block";
}

// 2. زر التحسين (+8%)
enhanceBtn.addEventListener("click", () => {
  if (!workingImage) return;
  isEnhanced = !isEnhanced;
  drawToCanvas(workingImage, isEnhanced);
  statusText.textContent = isEnhanced
    ? "تم تطبيق التحسين (+8%) على السطوع والتباين والتشبع"
    : "تم إيقاف التحسين";
});

// 3. قص مربع 1:1 من المنتصف
cropSquareBtn.addEventListener("click", () => {
  if (!workingImage) return;

  const size = Math.min(workingImage.width, workingImage.height);
  const sx = (workingImage.width - size) / 2;
  const sy = (workingImage.height - size) / 2;

  const tempCanvas = document.createElement("canvas");
  tempCanvas.width = size;
  tempCanvas.height = size;
  const tempCtx = tempCanvas.getContext("2d");

  tempCtx.drawImage(workingImage, sx, sy, size, size, 0, 0, size, size);

  const croppedImg = new Image();
  croppedImg.onload = () => {
    workingImage = croppedImg;
    drawToCanvas(workingImage, isEnhanced);
    statusText.textContent = `تم القص إلى مربع ${size} × ${size} px`;
  };
  croppedImg.src = tempCanvas.toDataURL("image/png");
});

// 4. إعادة الأصل
resetBtn.addEventListener("click", () => {
  if (!originalImage) return;
  workingImage = originalImage;
  isEnhanced = false;
  drawToCanvas(workingImage, false);
  statusText.textContent = "تمت إعادة الصورة الأصلية";
});

// 5. تحميل النتيجة PNG
downloadBtn.addEventListener("click", () => {
  const link = document.createElement("a");
  link.download = "enhanced-asset.png";
  link.href = canvas.toDataURL("image/png");
  link.click();
  statusText.textContent = "تم تجهيز التحميل بصيغة PNG";
});

function toggleControls(enabled) {
  enhanceBtn.disabled = !enabled;
  cropSquareBtn.disabled = !enabled;
  resetBtn.disabled = !enabled;
  downloadBtn.disabled = !enabled;
}
