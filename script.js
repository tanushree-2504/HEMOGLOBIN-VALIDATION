function generateQR() {
    const collectionDate = document.getElementById("collectionDate").value;
    const bloodBagId = document.getElementById("bloodBagId").value;
    const bloodGroup = document.getElementById("bloodGroup").value;
    const bloodBankId = document.getElementById("bloodBankId").value;

    const data = {
        collectionDate,
        bloodBagId,
        bloodGroup,
        bloodBankId
    };

    // Generate QR code
    QRCode.toCanvas(document.getElementById("qrcode"), JSON.stringify(data), function (error) {
        if (error) console.error(error);

        // Add download button
        const canvas = document.getElementById("qrcode");
        const link = document.createElement("a");
        link.download = `${bloodBagId}_QR.png`;
        link.href = canvas.toDataURL("image/png");
        link.innerHTML = "Download QR Code";
        link.className = "btn btn-success mt-3";

        const downloadDiv = document.getElementById("downloadQR");
        downloadDiv.innerHTML = "";
        downloadDiv.appendChild(link);
    });
}

// Helper function to format date as DD/MM/YYYY
function formatDate(dateObj) {
    const day = String(dateObj.getDate()).padStart(2, '0');
    const month = String(dateObj.getMonth() + 1).padStart(2, '0');
    const year = dateObj.getFullYear();
    return `${day}/${month}/${year}`;
}

function checkExpiry(data) {
    const collectionDate = new Date(data.collectionDate);
    const expiryDate = new Date(collectionDate);
    expiryDate.setDate(expiryDate.getDate() + 42);

    const today = new Date();
    const expired = today > expiryDate;

    const resultDiv = document.getElementById("result");
    resultDiv.innerHTML = `
    <div class="alert ${expired ? 'alert-danger' : 'alert-success'}">
      <strong>Blood Bag ID:</strong> ${data.bloodBagId}<br>
      <strong>Blood Group:</strong> ${data.bloodGroup}<br>
      <strong>Collection Date:</strong> ${formatDate(collectionDate)}<br>
      <strong>Expiry Date:</strong> ${formatDate(expiryDate)}<br>
      <strong>Status:</strong> ${expired ? 'Expired' : 'Valid'}<br>
      <strong>Storage Temp:</strong> 1–6 °C
    </div>
  `;
}



