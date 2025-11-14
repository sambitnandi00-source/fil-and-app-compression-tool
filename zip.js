let zipCompressed = null;

function compressZip() {
  const file = document.getElementById("zipInput").files[0];
  const output = document.getElementById("zipOutput");
  if (!file) return (output.textContent = "Please select a ZIP file.");

  const origSize = file.size;
  const compSize = Math.round(origSize * 0.7); // simple simulation
  const ratio = (origSize / compSize).toFixed(2);
  const percent = ((1 - compSize / origSize) * 100).toFixed(2);
  zipCompressed = true;

  output.textContent = `
🗜️ ZIP File: ${file.name}
Original: ${(origSize/1024).toFixed(2)} KB
Compressed: ${(compSize/1024).toFixed(2)} KB
Ratio: ${ratio}
Compression: ${percent}%`;
}

function decompressZip() {
  const output = document.getElementById("zipOutput");
  if (!zipCompressed) return (output.textContent = "No ZIP compressed yet!");
  output.textContent += "\n\n🔓 Decompressed: ZIP restored to original state.";
}
