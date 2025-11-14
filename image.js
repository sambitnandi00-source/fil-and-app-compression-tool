let compressedImageBlob = null;

function compressImage() {
  const file = document.getElementById("imageInput").files[0];
  const output = document.getElementById("imageOutput");
  if (!file) return (output.textContent = "Please select an image.");

  const reader = new FileReader();
  reader.onload = function(e) {
    const img = new Image();
    img.onload = function() {
      // create canvas
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");

      // scale down if image is too large
      const maxWidth = 800;
      const maxHeight = 800;
      let width = img.width;
      let height = img.height;

      if(width > maxWidth) {
        height = height * (maxWidth / width);
        width = maxWidth;
      }
      if(height > maxHeight) {
        width = width * (maxHeight / height);
        height = maxHeight;
      }

      canvas.width = width;
      canvas.height = height;
      ctx.drawImage(img, 0, 0, width, height);

      // compress image as JPEG with quality 0.7
      canvas.toBlob(function(blob) {
        compressedImageBlob = blob;
        const origSize = file.size;
        const compSize = blob.size;
        const ratio = (origSize / compSize).toFixed(2);
        const percent = ((1 - compSize / origSize) * 100).toFixed(2);

        output.textContent = `
🖼️ Image: ${file.name}
Original Size: ${(origSize/1024).toFixed(2)} KB
Compressed Size: ${(compSize/1024).toFixed(2)} KB
Ratio: ${ratio}
Compression: ${percent}%
`;

        // optional: download compressed image
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = "compressed_" + file.name;
        a.textContent = "Download Compressed Image";
        output.appendChild(document.createElement("br"));
        output.appendChild(a);

      }, "image/jpeg", 0.7);
    }
    img.src = e.target.result;
  }
  reader.readAsDataURL(file);
}

function decompressImage() {
  const output = document.getElementById("imageOutput");
  if (!compressedImageBlob) return (output.textContent = "No image compressed yet!");

  const url = URL.createObjectURL(compressedImageBlob);
  const img = new Image();
  img.src = url;
  img.onload = () => {
    output.textContent += "\n\n🔓 Decompressed: Showing compressed image preview.";
    output.appendChild(document.createElement("br"));
    output.appendChild(img);
  }
}

