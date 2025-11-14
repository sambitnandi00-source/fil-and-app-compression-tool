let appCompressed = null;

function compressApp() {
  const file = document.getElementById("appInput").files[0];
  const output = document.getElementById("appOutput");
  if (!file) return (output.textContent = "Please select an app file (.apk, .exe, etc.)");

  // Basic size-based compression simulation
  const origSize = file.size;
  // Simulate 65% compression
  const compSize = Math.round(origSize * 0.65);
  const ratio = (origSize / compSize).toFixed(2);
  const percent = ((1 - compSize / origSize) * 100).toFixed(2);

  // Simulated compressed blob
  const dummyData = new Blob(["AppCompressedData"], { type: "application/octet-stream" });
  appCompressed = dummyData;

  output.textContent = `
📱 App File: ${file.name}
Original Size: ${(origSize / 1024 / 1024).toFixed(2)} MB
Compressed Size: ${(compSize / 1024 / 1024).toFixed(2)} MB
Compression Ratio: ${ratio}
Compression Percentage: ${percent}%
`;

  // Optional download link for compressed file
  const a = document.createElement("a");
  a.href = URL.createObjectURL(dummyData);
  a.download = "compressed_" + file.name;
  a.textContent = "⬇️ Download Compressed File";
  output.appendChild(document.createElement("br"));
  output.appendChild(a);
}

function decompressApp() {
  const output = document.getElementById("appOutput");
  if (!appCompressed) return (output.textContent = "No app file compressed yet!");

  // Simulate restoring the app
  output.textContent += "\n\n🔓 Decompressed: App restored to original state (simulation).";
}
