function runHuffman() {
    const fileInput = document.getElementById("huffmanFileInput").files[0];
    const textInput = document.getElementById("huffmanTextInput").value.trim();
    const output = document.getElementById("huffmanOutput");

    if (fileInput) {
        const reader = new FileReader();
        reader.onload = () => {
            processHuffman(reader.result, fileInput.name, output);
        };
        reader.readAsText(fileInput);
    } else if (textInput) {
        processHuffman(textInput, "Text Input", output);
    } else {
        output.textContent = "Please provide a file or text input.";
    }
}

function processHuffman(text, name, output) {
    const freq = {};
    for (let ch of text) freq[ch] = (freq[ch] || 0) + 1;

    // Build Huffman Tree
    const nodes = Object.entries(freq).map(([ch, f]) => ({ ch, f }));
    while (nodes.length > 1) {
        nodes.sort((a, b) => a.f - b.f);
        const [a, b] = nodes.splice(0, 2);
        nodes.push({ f: a.f + b.f, left: a, right: b });
    }
    const tree = nodes[0];

    const codes = {};
    function build(node, code = "") {
        if (node.ch) codes[node.ch] = code;
        else {
            build(node.left, code + "0");
            build(node.right, code + "1");
        }
    }
    build(tree);

    // Encode
    let encoded = "";
    for (let ch of text) encoded += codes[ch];

    // Decode
    let decoded = "";
    let node = tree;
    for (let bit of encoded) {
        node = bit === "0" ? node.left : node.right;
        if (node.ch) {
            decoded += node.ch;
            node = tree;
        }
    }

    // Stats
    const origSize = text.length * 8;
    const compSize = encoded.length;
    const ratio = (origSize / compSize).toFixed(2);
    const percent = ((1 - compSize / origSize) * 100).toFixed(2);

    output.textContent = `
📄 Name: ${name}

🔢 Frequency Table:
${JSON.stringify(freq, null, 2)}

🧮 Huffman Codes:
${JSON.stringify(codes, null, 2)}

📦 Encoded Data:
${encoded.substring(0, 200)}${encoded.length > 200 ? "..." : ""}

📐 Original Size: ${origSize} bits
📉 Compressed Size: ${compSize} bits
📊 Compression Ratio: ${ratio}
📈 Compression Percentage: ${percent}%

🔓 Decoded Data:
${decoded}
    `;
}
