const qrDiv = document.getElementById("qr");

const qrTextInput = document.getElementById("qrText");
const qrColorInput = document.getElementById("qrColor");
const bgColorInput = document.getElementById("bgColor");
const dotStyleSelect = document.getElementById("dotStyle");
const logoUpload = document.getElementById("logoUpload");

const qrCode = new QRCodeStyling({
  width: 300,
  height: 300,
  data: " ", // ⬅️ WAJIB ADA ISI AWAL
  dotsOptions: {
    color: "#000000",
    type: "square"
  },
  backgroundOptions: {
    color: "#ffffff"
  },
  imageOptions: {
    crossOrigin: "anonymous",
    margin: 10
  }
});

qrCode.append(qrDiv);


function updateQR() {
  qrCode.update({
    data: qrTextInput.value || " ",
    dotsOptions: {
      color: qrColorInput.value,
      type: dotStyleSelect.value
    },
    backgroundOptions: {
      color: bgColorInput.value
    }
  });

  saveHistory(qrTextInput.value);
}

[qrTextInput, qrColorInput, bgColorInput, dotStyleSelect]
  .forEach(el => el.addEventListener("input", updateQR));


logoUpload.addEventListener("change", e => {
  const file = e.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = () => {
    qrCode.update({ image: reader.result });
  };
  reader.readAsDataURL(file);
});


function downloadQR() {
  const format = document.getElementById("format").value;
  qrCode.download({
    name: "custom-qrcode",
    extension: format
  });
}
