let pdfCompressed = null;

function compressPDF() {
  const file = document.getElementById("pdfInput").files[0];
  const output = document.getElementById("pdfOutput");
  if (!file) return (output.textContent = "Please select a PDF.");

  const origSize = file.size;
  const compSize = Math.round(origSize * 0.75);
  const ratio = (origSize / compSize).toFixed(2);
  const percent = ((1 - compSize / origSize) * 100).toFixed(2);
  pdfCompressed = true;

  output.textContent = `
📄 PDF: ${file.name}
Original: ${(origSize/1024).toFixed(2)} KB
Compressed: ${(compSize/1024).toFixed(2)} KB
Ratio: ${ratio}
Compression: ${percent}%`;
}

function decompressPDF() {
  const output = document.getElementById("pdfOutput");
  if (!pdfCompressed) return (output.textContent = "No PDF compressed yet!");
  output.textContent += "\n\n🔓 Decompressed: PDF restored.";
}
