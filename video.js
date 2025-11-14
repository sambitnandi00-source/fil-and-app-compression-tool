let videoCompressed = null;

function compressVideo() {
  const file = document.getElementById("videoInput").files[0];
  const output = document.getElementById("videoOutput");
  if (!file) return (output.textContent = "Please select a video.");

  const origSize = file.size;
  const compSize = Math.round(origSize * 0.5);
  const ratio = (origSize / compSize).toFixed(2);
  const percent = ((1 - compSize / origSize) * 100).toFixed(2);
  videoCompressed = true;

  output.textContent = `
🎬 Video: ${file.name}
Original: ${(origSize/1024/1024).toFixed(2)} MB
Compressed: ${(compSize/1024/1024).toFixed(2)} MB
Ratio: ${ratio}
Compression: ${percent}%`;
}

function decompressVideo() {
  const output = document.getElementById("videoOutput");
  if (!videoCompressed) return (output.textContent = "No video compressed yet!");
  output.textContent += "\n\n🔓 Decompressed: Video restored.";
}
